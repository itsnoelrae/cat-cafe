import type { BaseAnimal } from "../../../types";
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

export const animals: BaseAnimal[] = [
  {
    broadcasterId: "",
    id: "0",
    species: "cat",
    type: "adopt",
    name: "cat1",
    price: 0,
    updatedAt: new Date(),
  },
  {
    broadcasterId: "",
    id: "1",
    species: "cat",
    type: "adopt",
    name: "cat2",
    price: 0,
    updatedAt: new Date(),
  },
  {
    broadcasterId: "",
    id: "2",
    species: "cat",
    type: "adopt",
    name: "cat3",
    price: 0,
    updatedAt: new Date(),
  },
  {
    broadcasterId: "",
    id: "3",
    species: "cat",
    type: "adopt",
    name: "cat4",
    price: 0,
    updatedAt: new Date(),
  },
  {
    broadcasterId: "",
    id: "4",
    species: "cat",
    type: "adopt",
    name: "cat5",
    price: 0,
    updatedAt: new Date(),
  },
];
