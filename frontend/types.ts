import type { TabName } from "./src/panel/types";

export interface MenuItem {
  id: number;
  name: string;
  type: TabName;
  price: number;
  img?: string;
}

type FurColor = "white" | "gray" | "black" | "orange";
type EyeColor = "";
type Personality = "grumpy" | "happy" | "neutral";

export interface Animal extends MenuItem {
  furColor?: FurColor;
  eyeColor?: EyeColor;
  personality?: Personality;
  joined?: Date;
  adopted?: Date;
}
