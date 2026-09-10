import type { MenuItem, MenuInfo } from "./types";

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
  { key: 0, type: "drink", name: "Water", price: 0 },
  { key: 1, type: "drink", name: "Milk", price: 50 },
  { key: 2, type: "drink", name: "Orange Juice", price: 50 },
  { key: 3, type: "drink", name: "Coffee", price: 50 },
  { key: 4, type: "drink", name: "Matcha", price: 200 },
  { key: 5, type: "drink", name: "Strawberry Matcha", price: 250 },
  { key: 6, type: "drink", name: "Hot Chocolate", price: 150 },
];

export const animals: MenuItem[] = [
  { key: 0, type: "adopt", name: "Cat", price: 0 },
  { key: 1, type: "adopt", name: "Cat", price: 0 },
  { key: 2, type: "adopt", name: "Cat", price: 0 },
  { key: 3, type: "adopt", name: "Cat", price: 0 },
  { key: 4, type: "adopt", name: "Cat", price: 0 },
];

export const toys: MenuItem[] = [
  { key: 0, type: "toy", name: "Feather", price: 150 },
  { key: 1, type: "toy", name: "Mouse", price: 150 },
  { key: 2, type: "toy", name: "Yarn", price: 150 },
  { key: 3, type: "toy", name: "Laser", price: 150 },
  { key: 4, type: "toy", name: "Cat Scratcher", price: 150 },
];

export const menuItemByType: Record<keyof typeof menuTypes, MenuItem[]> = {
  adopt: animals,
  drink: drinks,
  toy: toys,
};
