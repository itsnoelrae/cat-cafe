import type {
  BroadcasterSettings,
  DatabaseSettings,
  TwitchAuth,
} from "../../auth/types";
import { writeConfig } from "../twitch-ext-config";
import type { Animal, BaseAnimal, CatData } from "../types";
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
  const animals = await request("api/get-cafe-animals", authData);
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

interface animalJson {
  id: string;
  broadcaster_id: string;
  user_id?: string;
  species: string;
  updated_at: Date;
}

interface catJson extends animalJson {
  name: string;
  fur_color: string;
  eye_color: string;
  inner_color: string;
  personality: string;
}

function isCatJson(animal: animalJson | catJson) {
  return "fur_color" in animal;
}

function animalFromJson(animal: animalJson | catJson): Animal {
  const convertedAnimal = {
    id: animal.id,
    broadcasterId: animal.broadcaster_id,
    userId: animal.user_id,
    species: animal.species,
    updatedAt: new Date(animal.updated_at),
    type: "adopt",
  };
  return isCatJson(animal)
    ? ({
        ...convertedAnimal,
        name: animal.name,
        furColor: animal.fur_color,
        eyeColor: animal.eye_color,
        innerColor: animal.inner_color,
        personality: animal.personality,
        price: 0,
      } as CatData)
    : (convertedAnimal as BaseAnimal);
}
