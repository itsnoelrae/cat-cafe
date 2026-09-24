import type {
  BroadcasterSettings,
  DatabaseSettings,
  TwitchAuth,
} from "../../auth/types";
import { writeConfig } from "../twitch-ext-config";
import { request } from "./request";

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

export async function getSettings(
  authData: TwitchAuth,
): Promise<DatabaseSettings | undefined> {
  const data = await request("api/get-config", authData);
  const disabledIds = await request("api/get-disabled-items", authData);
  return data & disabledIds
    ? {
        baseDrinkPrice: data.base_drink_price,
        baseToyPrice: data.base_toy_price,
        disabledItemIds: disabledIds,
        animalIds: [],
      }
    : undefined;
}
