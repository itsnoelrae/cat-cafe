import dotenv from "dotenv";
import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";
import { symlink } from "fs";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();
const server = http.createServer(app);

const corsOptions = {
  origin: "http://localhost:5173", // Replace with your frontend URL
  methods: ["GET", "POST"],
};

app.use(cors(corsOptions));
app.use(express.json());

const io = new Server(server, { cors: corsOptions });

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

// Twitch JWT Verification Middleware
// This function talks to Twitch
// IMPLEMENT:
const verifyTwitchJWT = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ error: "Missing Authorization header" });
  }

  const token = authHeader.split(" ")[1]; //Format is "Bearer <token>"

  try {
    const secret = Buffer.from(process.env.TWITCH_EXTENSION_SECRET, "base64");
    const decoded = jwt.verify(token, secret);

    req.twitchData = decoded; //Attach payload (broadcaster_id, etc.) to the request
    next();
  } catch (error) {
    console.error("Invalid Twitch Token:", error.message);
    return res.status(403).json({ error: "Invalid or Expired Token" });
  }
};

app.get("/api/health", (req, res) => {
  res.json({ status: "Backend is connected!" });
});

// Bits Transaction Webhook
app.post("/api/bits-transaction", verifyTwitchJWT, (req, res) => {
  const { sku, amount } = req.body;
  const broadcasterId = req.twitchData.channel_id; // from verified token

  console.log(
    `Verified Bits Transaction! Broadcaster: ${broadcasterId}, SKU: ${sku}, Amount: ${amount}`,
  );

  // Broadcast to the streamer's OBS
  io.to(broadcasterId).emit("fire-visual", {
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
