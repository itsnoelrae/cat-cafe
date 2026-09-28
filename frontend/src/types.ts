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

export const FUR_COLORS = {
  white: "#f7f3ee",
  gray: "#7a7872",
  black: "#353b3f",
  orange: "#cb9743",
  cream: "#f3daac",
};
export type FurColor = keyof typeof FUR_COLORS;

export const EYE_COLORS = {
  green: "#b1c390",
  blue: "#8dafb6",
  amber: "#b28a44",
  gold: "#cfa434",
  yellow: "#dcdf7b",
};
export type EyeColor = keyof typeof EYE_COLORS;

export const INNER_COLORS = {
  red: "#c1848e",
  pink: "#fdd2df",
  black: "#3f3739",
};
export type InnerColor = keyof typeof INNER_COLORS;

export const PERSONALITIES = ["grumpy", "sad", "neutral"] as const;
type Personality = (typeof PERSONALITIES)[number];

export interface BaseAnimal extends Item {
  broadcasterId: string;
  userId?: string;
  species: Species;
  updatedAt?: Date;
}

export interface CatData extends BaseAnimal {
  furColor: FurColor;
  eyeColor: EyeColor;
  innerColor: InnerColor;
  personality: Personality;
}

export function isAnimal(item: CatData | BaseAnimal | Item) {
  return "broadcasterId" in item;
}

export function isCat(item: MenuItem | BaseAnimal | CatData) {
  return "furColor" in item;
}

export type NewCat = Omit<CatData, "name" | "price">;

export type MenuItem = Item | BaseAnimal | CatData;
export type Animal = BaseAnimal | CatData;
