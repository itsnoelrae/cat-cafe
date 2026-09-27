import type { TabName } from "./panel/types";

const SPECIES = ["cat"] as const;
type Species = (typeof SPECIES)[number];

export interface Item {
  id: string;
  name: string;
  type: TabName;
  price: number;
  img?: string;
}

export const FUR_COLORS = [
  "white",
  "gray",
  "black",
  "orange",
  "cream",
] as const;
type FurColor = (typeof FUR_COLORS)[number];
export const EYE_COLORS = ["green", "blue", "amber", "gold", "yellow"] as const;
type EyeColor = (typeof EYE_COLORS)[number];
export const INNER_COLORS = ["red", "pink", "black"] as const;
type InnerColor = (typeof INNER_COLORS)[number];
export const PERSONALITIES = ["grumpy", "happy", "neutral"] as const;
type Personality = (typeof PERSONALITIES)[number];

export interface BaseAnimal extends Item {
  broadcasterId: string;
  userId?: string;
  species: Species;
  updatedAt?: Date;
}

export interface Cat extends BaseAnimal {
  furColor: FurColor;
  eyeColor: EyeColor;
  innerColor: InnerColor;
  personality: Personality;
}

export function isAnimal(item: Cat | BaseAnimal | Item) {
  return "broadcasterId" in item;
}

export function isCat(animal: BaseAnimal | Cat) {
  return "furColor" in animal;
}

export type NewCat = Omit<Cat, "name" | "price">;

export type MenuItem = Item | BaseAnimal | Cat;
export type Animal = BaseAnimal | Cat;
