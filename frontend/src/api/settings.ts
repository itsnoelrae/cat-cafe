import { toast } from "sonner";
import type {
  BroadcasterSettings,
  DatabaseSettings,
  TwitchAuth,
} from "../../auth/types";
import { writeConfig } from "../twitch-ext-config";
import { animalFromJson, type animalJson, type catJson } from "./animal";
import { request } from "./request";

export async function saveSettings(
  authData: TwitchAuth,
  settings: BroadcasterSettings,
) {
  const id = toast.loading("Saving your cafe settings...");

  try {
    await request("api/save-config", authData, {
      method: "POST",
      body: JSON.stringify(settings),
    });
    writeConfig({
      cafeName: settings.cafeName,
      cafeTheme: settings.cafeTheme,
    });

    toast.success("Settings saved!", { id });
  } catch (err) {
    const error = err as Error;
    toast.error("Settings could not be saved", {
      id,
      description: error.message,
    });
  }
}

export async function getSettings(
  authData: TwitchAuth,
): Promise<DatabaseSettings | undefined> {
  const data = await request("api/get-config", authData);
  const disabledIds = await request("api/get-disabled-items", authData);
  const animals = await request("api/get-animals", authData);
  return data
    ? {
        baseDrinkPrice: data.base_drink_price,
        baseToyPrice: data.base_toy_price,
        disabledItemIds: disabledIds,
        animals: animals.map((animal: animalJson | catJson) =>
          animalFromJson(animal),
        ),
      }
    : undefined;
}
