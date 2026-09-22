import type { MenuItem, TabInfo } from "../../types";

export const tabTypes: Record<string, TabInfo> = {
  adopt: {
    subtitle: "Adopt a new friend",
    confirmation: (name) => `Adopt ${name.toLowerCase()}`,
  },
  drink: {
    subtitle: "Buy a drink for your friend!",
    confirmation: (name) => `Buy ${name.toLowerCase()} for which cat?`,
  },
  toy: {
    subtitle: "Let your cat play",
    confirmation: (name) => `Buy ${name.toLowerCase()} for which cat?`,
  },
};

export const drinks: MenuItem[] = [
  { key: 0, type: "drink", name: "water", base_price: 0 },
  { key: 1, type: "drink", name: "milk", base_price: 50 },
  { key: 2, type: "drink", name: "orange juice", base_price: 50 },
  { key: 3, type: "drink", name: "coffee", base_price: 50 },
  { key: 4, type: "drink", name: "matcha", base_price: 200 },
  { key: 5, type: "drink", name: "strawberry matcha", base_price: 250 },
  { key: 6, type: "drink", name: "hot chocolate", base_price: 150 },
];

export const animals: MenuItem[] = [
  { key: 0, type: "adopt", name: "cat1", base_price: 0, joined: new Date() },
  { key: 1, type: "adopt", name: "cat2", base_price: 0, joined: new Date() },
  { key: 2, type: "adopt", name: "cat3", base_price: 0, joined: new Date() },
  { key: 3, type: "adopt", name: "cat4", base_price: 0, joined: new Date() },
  { key: 4, type: "adopt", name: "cat5", base_price: 0, joined: new Date() },
];

export const toys: MenuItem[] = [
  { key: 0, type: "toy", name: "feather", base_price: 150 },
  { key: 1, type: "toy", name: "mouse", base_price: 150 },
  { key: 2, type: "toy", name: "yarn", base_price: 150 },
  { key: 3, type: "toy", name: "laser", base_price: 150 },
  { key: 4, type: "toy", name: "brush", base_price: 150 },
];

export const menuItemByType: Record<keyof typeof tabTypes, MenuItem[]> = {
  adopt: animals,
  drink: drinks,
  toy: toys,
};
