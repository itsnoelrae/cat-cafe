import type { BroadcasterSettings, TwitchAuth } from "../../auth/types";
import { writeConfig } from "../twitch-ext-config";

const API_URL = "https://localhost:8080/";

async function request(
  path: string,
  authData: TwitchAuth,
  init: RequestInit = {},
) {
  const res = await fetch(`${API_URL}${path}`, {
    ...init,
    headers: {
      Authorization: `Bearer ${authData.token}`,
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  if (!res.ok) throw new Error(`${path} failed: ${res.status}`);
  const json = await res.json();
  return json.data;
}

export function getSettings(authData: TwitchAuth) {
  return request("api/get-config", authData);
}

export function saveSettings(
  authData: TwitchAuth,
  settings: BroadcasterSettings,
) {
  request("api/save-config", authData, {
    method: "POST",
    body: JSON.stringify(settings),
  });
  writeConfig({
    cafeName: settings.cafeName,
    cafeTheme: settings.cafeTheme,
  });
}

export function getItems(authData: TwitchAuth) {
  return request("api/get-items", authData);
}
