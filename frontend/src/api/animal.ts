import { toast } from "sonner";
import type { TwitchAuth } from "../../auth/types";
import type { Animal, BaseAnimal, CatData } from "../../../types";
import { request } from "./request";

export interface animalJson {
  id: string;
  broadcaster_id: string;
  user_id?: string;
  species: string;
  updated_at: Date;
}

export interface catJson extends animalJson {
  name: string;
  fur_color: string;
  eye_color: string;
  inner_color: string;
  personality: string;
}

function isCatJson(animal: animalJson | catJson) {
  return "fur_color" in animal;
}

export function animalFromJson(animal: animalJson | catJson): Animal {
  const convertedAnimal = {
    id: animal.id,
    broadcasterId: animal.broadcaster_id,
    userId: animal.user_id,
    species: animal.species,
    updatedAt: new Date(animal.updated_at),
    type: "adopt",
    price: 0,
  };
  return isCatJson(animal)
    ? ({
        ...convertedAnimal,
        name: animal.name,
        furColor: animal.fur_color,
        eyeColor: animal.eye_color,
        innerColor: animal.inner_color,
        personality: animal.personality,
      } as CatData)
    : (convertedAnimal as BaseAnimal);
}

export async function adoptAnimal(authData: TwitchAuth, animal: Animal) {
  const id = toast.loading("Submitting adoption papers...");
  try {
    toast.loading("Processing your purchase...", { id });
    await request("api/bits-transaction", authData, {
      method: "POST",
      body: JSON.stringify({
        id: crypto.randomUUID(),
        animal_id: animal.id,
        item_id: animal.id,
        sku: "animal",
        amount: animal.price,
        createdAt: new Date(),
      }),
    });
    toast.loading("Bringing your new friend...", { id });
    await request("api/adopt-animal", authData, {
      method: "POST",
      body: JSON.stringify(animal),
    });
    toast.success("Approved!", { id, description: "Congratulations!" });
  } catch (err) {
    const error = err as Error;
    toast.error("Adoption denied", {
      id,
      description: error.message,
    });
  }
}

export function addAnimal(authData: TwitchAuth, animal: Animal) {
  request("api/add-animal", authData, {
    method: "POST",
    body: JSON.stringify(animal),
  });
}

export async function getAnimals(authData: TwitchAuth) {
  const animals = await request(
    `api/get-animals?userId=${authData.userId}`,
    authData,
  );
  return animals.map((animal: animalJson | catJson) => animalFromJson(animal));
}

export async function getAnimal(authData: TwitchAuth, id: string) {
  const cat = await request(`api/get-animal?id=${id}`, authData);
  return animalFromJson(cat);
}
