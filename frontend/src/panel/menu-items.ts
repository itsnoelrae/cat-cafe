import type { MenuItem, MenuInfo } from "../../types";

export const menuTypes: Record<string, MenuInfo> = {
  adopt: {
    subtitle: "Adopt a cat!",
    confirmation: (name) => `Adopt ${name.toLowerCase()}`,
  },
  drink: {
    subtitle: "Serve drinks to a cat!",
    confirmation: (name) => `Buy ${name.toLowerCase()} for which cat?`,
  },
  toy: {
    subtitle: "Play with a cat!",
    confirmation: (name) => `Buy ${name.toLowerCase()} for which cat?`,
  },
};

export const drinks: MenuItem[] = [
  { key: 0, type: "drink", name: "water", price: 0 },
  { key: 1, type: "drink", name: "milk", price: 50 },
  { key: 2, type: "drink", name: "orange juice", price: 50 },
  { key: 3, type: "drink", name: "coffee", price: 50 },
  { key: 4, type: "drink", name: "matcha", price: 200 },
  { key: 5, type: "drink", name: "strawberry matcha", price: 250 },
  { key: 6, type: "drink", name: "hot chocolate", price: 150 },
];

export const animals: MenuItem[] = [
  { key: 0, type: "adopt", name: "cat1", price: 0, joined: new Date() },
  { key: 1, type: "adopt", name: "cat2", price: 0, joined: new Date() },
  { key: 2, type: "adopt", name: "cat3", price: 0, joined: new Date() },
  { key: 3, type: "adopt", name: "cat4", price: 0, joined: new Date() },
  { key: 4, type: "adopt", name: "cat5", price: 0, joined: new Date() },
];

export const toys: MenuItem[] = [
  { key: 0, type: "toy", name: "feather", price: 150 },
  { key: 1, type: "toy", name: "mouse", price: 150 },
  { key: 2, type: "toy", name: "yarn", price: 150 },
  { key: 3, type: "toy", name: "laser", price: 150 },
  { key: 4, type: "toy", name: "brush", price: 150 },
];

export const menuItemByType: Record<keyof typeof menuTypes, MenuItem[]> = {
  adopt: animals,
  drink: drinks,
  toy: toys,
};
