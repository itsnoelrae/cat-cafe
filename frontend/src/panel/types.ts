import type { MenuItem } from "../../types";
import { normalize } from "../../utils";

export const ALL_TABS = ["adopt", "drink", "toy"] as const;
export type TabName = (typeof ALL_TABS)[number];

export type TabInfo = {
  subtitle: string;
  confirmation: (name: string) => string;
};

export const tabInfoByTab: Record<TabName, TabInfo> = {
  adopt: {
    subtitle: "Adopt a new friend",
    confirmation: (name) => `Adopt ${normalize(name)}`,
  },
  drink: {
    subtitle: "Buy a drink!",
    confirmation: (name) => `Buy ${normalize(name)} for who?`,
  },
  toy: {
    subtitle: "Play with a toy",
    confirmation: (name) => `Buy ${normalize(name)} for who?`,
  },
};

type FurColor = "white" | "gray" | "black" | "orange";
type EyeColor = "";
type Personality = "grumpy" | "happy" | "neutral";

interface Animal {
  furColor: FurColor;
  eyeColor: EyeColor;
  personality: Personality;
}

export const animals: MenuItem[] = [
  { id: 0, type: "adopt", name: "cat1", price: 0, joined: new Date() },
  { id: 1, type: "adopt", name: "cat2", price: 0, joined: new Date() },
  { id: 2, type: "adopt", name: "cat3", price: 0, joined: new Date() },
  { id: 3, type: "adopt", name: "cat4", price: 0, joined: new Date() },
  { id: 4, type: "adopt", name: "cat5", price: 0, joined: new Date() },
];
