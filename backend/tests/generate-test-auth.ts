import jwt from "jsonwebtoken";

const TEST_BROADCASTER_ID = "12345678";
const TEST_USER_ID = "U87654321";

export function generateTestAuth(role: "viewer" | "broadcaster") {
  const secretStr = process.env.TWITCH_EXTENSION_SECRET;
  if (!secretStr)
    throw new Error(
      "❌ Error: TWITCH_EXTENSION_SECRET is missing from your .env file.",
    );
  const secret = Buffer.from(secretStr, "base64");

  const userId = role == "viewer" ? TEST_USER_ID : TEST_BROADCASTER_ID;

  const fakeTwitchPayload = {
    channel_id: TEST_BROADCASTER_ID,
    user_id: userId,
    role,
  };
  const token = jwt.sign(fakeTwitchPayload, secret, { expiresIn: "1h" });
  return {
    channelId: TEST_BROADCASTER_ID,
    clientId: "123",
    token,
    userId,
  };
}
