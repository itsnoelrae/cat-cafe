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
    confirmation: (name) => `Buy ${name.toLowerCase()} for which cat?`,
  },
  toy: {
    subtitle: "Play with a toy",
    confirmation: (name) => `Buy ${name.toLowerCase()} for which cat?`,
  },
};

export const animals: MenuItem[] = [
  { id: 0, type: "adopt", name: "cat1", base_price: 0, joined: new Date() },
  { id: 1, type: "adopt", name: "cat2", base_price: 0, joined: new Date() },
  { id: 2, type: "adopt", name: "cat3", base_price: 0, joined: new Date() },
  { id: 3, type: "adopt", name: "cat4", base_price: 0, joined: new Date() },
  { id: 4, type: "adopt", name: "cat5", base_price: 0, joined: new Date() },
];
