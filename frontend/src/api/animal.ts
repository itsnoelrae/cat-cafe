import type { Animal, BaseAnimal, CatData } from "../types";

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
