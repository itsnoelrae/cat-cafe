import cors from "cors";
import { config } from "dotenv";
import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { readFileSync } from "fs";
import { createServer } from "https";
import jwt from "jsonwebtoken";
import { dirname, resolve } from "path";
import { Server } from "socket.io";
import { fileURLToPath } from "url";

import { supabase } from "./utils/supabase.ts";
import { generateTestAuth } from "./tests/generate-test-auth.ts";
import type { BaseAnimal, CatData } from "../types.ts";

const __filename__ = fileURLToPath(import.meta.url);
const __dirname__ = dirname(__filename__);

config();

const corsOptions = {
  origin: "https://localhost:5173",
  methods: ["GET", "POST"],
};

const app = express();
app.use(cors(corsOptions));
app.use(express.json());

const sslOptions = {
  key: readFileSync(resolve(__dirname__, "localhost+1-key.pem")),
  cert: readFileSync(resolve(__dirname__, "localhost+1.pem")),
};

const server = createServer(sslOptions, app);
const io = new Server(server, { cors: corsOptions });

interface TwitchJWTPayload {
  channel_id: string;
  user_id: string;
  role: string;
  opaque_user_id?: string;
}

interface VerifiedRequest extends Request {
  twitchData: TwitchJWTPayload;
}

io.on("connection", (socket) => {
  console.log("A user connected:", socket.id);
  // OBS browser source connection, and log which streamer id it has
  socket.on("join-room", (broadcasterId) => {
    socket.join(broadcasterId);
    console.log(
      `Socket ${socket.id} joined room for broadcaster: ${broadcasterId}`,
    );
  });
});

const success = (res: Response, data: any[]) =>
  res.status(200).json({ success: true, data });
const fail = (res: Response, error: { message: string }) =>
  res.status(500).json({ error: error.message });
const throwServerError = (res: Response, err: unknown) => {
  const error = err as Error;
  console.error(err);
  fail(res, { message: `Internal server error: ${error.message}` });
};

// Twitch JWT Verification Middleware
// This function talks to Twitch
const verifyTwitchJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ error: "Missing Authorization header" });

  const token = authHeader.split(" ")[1]; // Format is "Bearer <token>"

  try {
    if (!process.env.TWITCH_EXTENSION_SECRET)
      throw new Error("no twitch extension secret set up in env");
    const secret = Buffer.from(process.env.TWITCH_EXTENSION_SECRET, "base64");
    (req as VerifiedRequest).twitchData = jwt.verify(
      token,
      secret,
    ) as TwitchJWTPayload; // Attach payload (broadcaster_id, etc.) to the request
    next();
  } catch (err) {
    const error = err as Error;
    console.error("Invalid Twitch Token:", error.message);
    return res.status(403).json({ error: "Invalid or Expired Token" });
  }
};

app.get("/api/health", (_, res) => {
  res.json({ status: "Backend is connected!" });
});

if (process.env.ENABLE_DEV_TOKEN === "true") {
  app.get("/dev/test-token", (req, res) => {
    const { role } = req.query;
    res.json(generateTestAuth(role as "viewer" | "broadcaster"));
  });
}

app.get("/api/get-config", verifyTwitchJWT, async (req, res) => {
  try {
    const { twitchData } = req as VerifiedRequest;
    const { data, error } = await supabase
      .from("broadcaster-settings")
      .select("base_drink_price, base_toy_price")
      .eq("id", twitchData.channel_id);

    if (error) return fail(res, error);
    return res.status(200).json({ success: true, data: data[0] ?? null });
  } catch (err) {
    throwServerError(res, err);
  }
});

app.post("/api/save-config", verifyTwitchJWT, async (req, res) => {
  try {
    const { twitchData } = req as VerifiedRequest;
    const { channel_id, role } = twitchData;
    if (role !== "broadcaster") {
      return res
        .status(403)
        .json({ error: "Only the broadcaster can save settings" });
    }

    const { baseDrinkPrice, baseToyPrice, disabledItemIds, animals } = req.body;

    const { data, error } = await supabase
      .from("broadcaster-settings")
      .upsert({
        id: channel_id,
        base_drink_price: baseDrinkPrice,
        base_toy_price: baseToyPrice,
        updated_at: new Date(),
      })
      .select();
    if (error) return fail(res, error);

    const current = await supabase
      .from("disabled-items")
      .select("item_id")
      .eq("broadcaster_id", channel_id);
    if (current.error) return fail(res, current.error);
    const currentIds = current.data.map((item) => item.item_id);

    const toAdd = disabledItemIds.filter(
      (id: string) => !currentIds.includes(id),
    );
    const toRemove = currentIds.filter((id) => !disabledItemIds.includes(id));
    if (toAdd.length > 0) {
      const added = await supabase.from("disabled-items").insert(
        toAdd.map((item_id: string) => ({
          broadcaster_id: channel_id,
          item_id,
        })),
      );
      if (added.error) return fail(res, added.error);
    }
    if (toRemove.length > 0) {
      const removed = await supabase
        .from("disabled-items")
        .delete()
        .eq("broadcaster_id", channel_id)
        .in("item_id", toRemove);
      if (removed.error) return fail(res, removed.error);
    }

    const animalsResponse = await supabase.from("placed-animals").upsert(
      animals.map((animal: BaseAnimal) => ({
        id: animal.id,
        name: animal.name,
        broadcaster_id: twitchData.channel_id,
        species: animal.species,
        updated_at: animal.updatedAt,
      })),
    );
    if (animalsResponse.error) return fail(res, animalsResponse.error);

    const cats = animals.filter(
      (animal: BaseAnimal) => animal.species == "cat",
    );
    const catsResponse = await supabase.from("cats").upsert(
      cats.map((cat: CatData) => ({
        id: cat.id,
        fur_color: cat.furColor,
        eye_color: cat.eyeColor,
        inner_color: cat.innerColor,
        personality: cat.personality,
      })),
    );
    if (catsResponse.error) return fail(res, catsResponse.error);

    return success(res, data);
  } catch (err) {
    throwServerError(res, err);
  }
});

app.get("/api/get-items", verifyTwitchJWT, async (req, res) => {
  try {
    const { data, error } = await supabase.from("items").select("*");
    if (error) return fail(res, error);
    return success(res, data);
  } catch (err) {
    const error = err as Error;
    throwServerError(res, error);
  }
});

app.get("/api/get-disabled-items", verifyTwitchJWT, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("disabled-items")
      .select("item_id")
      .eq("broadcaster_id", (req as VerifiedRequest).twitchData.channel_id);
    if (error) return fail(res, error);

    const itemIds = data.map((row) => row.item_id);
    return success(res, itemIds);
  } catch (err) {
    throwServerError(res, err);
  }
});

app.get("/api/get-animals", verifyTwitchJWT, async (req, res) => {
  try {
    const { twitchData } = req as VerifiedRequest;
    const query = supabase
      .from("placed-animals")
      .select("*")
      .eq("broadcaster_id", twitchData.channel_id);
    if (req.query.userId !== undefined) {
      query.eq("user_id", req.query.userId);
    } else query.is("user_id", null);
    const { data, error } = await query;
    if (error) return fail(res, error);

    const specialAnimals = data.filter((animal) => animal.species != "cat");
    const catIds = data
      .filter((animal) => animal.species == "cat")
      .map((cat) => cat.id);

    const response = await supabase.from("cats").select("*").in("id", catIds);
    if (response.error) return fail(res, response.error);
    const cats = response.data.map((cat) => ({
      ...data.find((animal) => animal.id == cat.id),
      ...cat,
    }));

    const allAnimals = [...specialAnimals, ...cats];
    return success(res, allAnimals);
  } catch (err) {
    throwServerError(res, err);
  }
});

app.get("/api/get-animal", verifyTwitchJWT, async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("placed-animals")
      .select("*")
      .eq("id", req.query.id)
      .single();
    if (error) return fail(res, error);

    if (data.species == "cat") {
      const catResponse = await supabase
        .from("cats")
        .select("*")
        .eq("id", data.id)
        .single();
      if (catResponse.error) return fail(res, catResponse.error);

      const cat = { ...data, ...catResponse.data };
      return success(res, cat);
    }
    return success(res, data);
  } catch (err) {
    throwServerError(res, err);
  }
});

app.post("/api/add-animal", verifyTwitchJWT, async (req, res) => {
  try {
    const { twitchData } = req as VerifiedRequest;
    const { id, name, species, updatedAt } = req.body;
    const animalsResponse = await supabase.from("placed-animals").upsert({
      id,
      name,
      broadcaster_id: twitchData.channel_id,
      species,
      updated_at: updatedAt,
    });
    if (animalsResponse.error) return fail(res, animalsResponse.error);

    if (species == "cat") {
      const { furColor, eyeColor, innerColor, personality } = req.body;
      const catResponse = await supabase.from("cats").upsert({
        id: id,
        fur_color: furColor,
        eye_color: eyeColor,
        inner_color: innerColor,
        personality,
      });
      if (catResponse.error) return fail(res, catResponse.error);
    }
  } catch (err) {
    throwServerError(res, err);
  }
});

app.post("/api/adopt-animal", verifyTwitchJWT, async (req, res) => {
  try {
    const { twitchData } = req as VerifiedRequest;
    const { data, error } = await supabase
      .from("placed-animals")
      .update({
        user_id: twitchData.opaque_user_id ?? twitchData.user_id,
        name: req.body.name,
      })
      .eq("id", req.body.id)
      .select("*");
    if (error) return fail(res, error);
    return success(res, data);
  } catch (err) {
    throwServerError(res, err);
  }
});

// Bits Transaction Webhook
app.post("/api/bits-transaction", verifyTwitchJWT, async (req, res) => {
  const { twitchData } = req as VerifiedRequest;
  const { channel_id, user_id } = twitchData;
  const { sku, amount } = req.body;

  try {
    const { id, cat_id, item_id, amount, createdAt } = req.body;
    const { data, error } = await supabase
      .from("transactions")
      .insert({
        id,
        broadcaster_id: channel_id,
        user_id: twitchData.opaque_user_id ?? twitchData.user_id,
        cat_id,
        item_id,
        amount,
        created_at: createdAt,
      })
      .select("*");
    if (error) return fail(res, error);
    return success(res, data);
  } catch (err) {
    throwServerError(res, err);
  }

  console.log(
    `Verified Bits Transaction! Broadcaster: ${channel_id}, SKU: ${sku}, Amount: ${amount}, User: ${user_id}`,
  );

  io.to(channel_id).emit("fire-visual", {
    sku: sku,
    amount: amount,
    timestamp: Date.now(),
  });

  res.status(200).json({ success: true });
});

const PORT = process.env.PORT || 8080;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
