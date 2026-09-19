import { useEffect, useState } from "react";
import type { TwitchAuth } from "./types";
import type { ThemeName } from "../src/themes";

export interface BroadcasterSettings {
  id: string;
  cafeName: string;
  cafeTheme: ThemeName;
  itemIds: number[];
  baseDrinkPrice: number;
  baseToyPrice: number;
  joinedAt?: Date;
  animalIds: number[];
}

async function fetchBroadcasterName(auth: TwitchAuth) {
  const res = await fetch(
    `https://api.twitch.tv/helix/users?id=${auth.channelId}`,
    {
      headers: {
        "client-id": auth.clientId,
        Authorization: `Extension ${auth.helixToken}`,
      },
    },
  );
  if (!res.ok) throw new Error(`Helix request failed: ${res.status}`);
  const { data } = await res.json();
  return data[0].display_name as string;
}

export function useBroadcastersName() {
  const [name, setName] = useState<string>("");
  const [fetched, setFetched] = useState(false);
  useEffect(() => {
    Twitch.ext.onAuthorized((auth: any) => {
      fetchBroadcasterName(auth)
        .then((bn) => setName(bn))
        .finally(() => setFetched(true));
    });
  }, []);
  return { name, fetched };
}
