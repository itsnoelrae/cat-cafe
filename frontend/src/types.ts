import type { TabName } from "./panel/types";

export interface MenuItem {
  id: number;
  name: string;
  type: TabName;
  price: number;
  img?: string;
}

export const FUR_COLORS = ["white", "gray", "black", "orange", "cream"];
type FurColor = (typeof FUR_COLORS)[number];
export const EYE_COLORS = ["green", "blue", "amber", "gold", "yellow"];
type EyeColor = (typeof EYE_COLORS)[number];
export const INNER_COLORS = ["red", "pink", "black"];
type InnerColor = (typeof INNER_COLORS)[number];
export const PERSONALITIES = ["grumpy", "happy", "neutral"];
type Personality = (typeof PERSONALITIES)[number];

export interface Animal extends MenuItem {
  broadcasterId: string;
  furColor?: FurColor;
  eyeColor?: EyeColor;
  innerColor?: InnerColor;
  personality?: Personality;
  updatedAt?: Date;
}

export type NewAnimal = Omit<Animal, "name" | "id" | "price">;
