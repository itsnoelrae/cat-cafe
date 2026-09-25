import type { TabName } from "./panel/types";

export interface MenuItem {
  id: number;
  name: string;
  type: TabName;
  price: number;
  img?: string;
}

export const FUR_COLORS = ["white", "gray", "black", "orange"];
type FurColor = (typeof FUR_COLORS)[number];
export const EYE_COLORS = [""];
type EyeColor = (typeof EYE_COLORS)[number];
export const PERSONALITIES = ["grumpy", "happy", "neutral"];
type Personality = (typeof PERSONALITIES)[number];

export interface Animal extends MenuItem {
  furColor?: FurColor;
  eyeColor?: EyeColor;
  personality?: Personality;
  joined?: Date;
  adopted?: Date;
}

export type NewAnimal = Omit<Animal, "name" | "id" | "price">;
