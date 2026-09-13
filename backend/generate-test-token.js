// You must run this script while in the 'backend/' directory

import dotenv from "dotenv";
import jwt from "jsonwebtoken";

dotenv.config();

const secretStr = process.env.TWITCH_EXTENSION_SECRET;
if (!secretStr) {
  console.error(
    "❌ Error: TWITCH_EXTENSION_SECRET is missing from your .env file.",
  );
  process.exit(1);
}
const secret = Buffer.from(secretStr, "base64");
const TEST_BROADCASTER_ID = "12345678";

const fakeTwitchPayload = {
  channel_id: TEST_BROADCASTER_ID,
  user_id: "87654321",
  role: "viewer",
};

const token = jwt.sign(fakeTwitchPayload, secret, { expiresIn: "1h" });
console.log(token);
