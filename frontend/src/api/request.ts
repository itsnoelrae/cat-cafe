import type { TwitchAuth } from "../../auth/types";

const API_URL = "https://localhost:8080/";

export async function request(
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
  const json = await res.json();
  if (!res.ok) throw new Error(`${res.status} ${path} failed: ${json.error}`);
  return json.data;
}
