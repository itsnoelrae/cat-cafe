import { type MenuItemType } from "./menu";

export const drinks: MenuItemType[] = [
  { key: 0, type: "drink", name: "Water", price: 0 },
  { key: 1, type: "drink", name: "Milk", price: 50 },
  { key: 2, type: "drink", name: "Orange Juice", price: 50 },
  { key: 3, type: "drink", name: "Coffee", price: 50 },
  { key: 4, type: "drink", name: "Matcha", price: 200 },
  { key: 5, type: "drink", name: "Strawberry Matcha", price: 250 },
  { key: 6, type: "drink", name: "Hot Chocolate", price: 150 },
];

export const cats: MenuItemType[] = [
  { key: 0, type: "cat", name: "Cat", price: 0 },
  { key: 1, type: "cat", name: "Cat", price: 0 },
  { key: 2, type: "cat", name: "Cat", price: 0 },
  { key: 3, type: "cat", name: "Cat", price: 0 },
  { key: 4, type: "cat", name: "Cat", price: 0 },
];

export const toys: MenuItemType[] = [
  { key: 0, type: "toy", name: "Feather", price: 150 },
  { key: 1, type: "toy", name: "Mouse", price: 150 },
  { key: 2, type: "toy", name: "Yarn", price: 150 },
  { key: 3, type: "toy", name: "Laser", price: 150 },
  { key: 4, type: "toy", name: "Cat Scratcher", price: 150 },
];

export const tabs = {
  Adopt: { subtitle: "Adopt a cat!", items: cats },
  Drinks: { subtitle: "Serve drinks to a cat!", items: drinks },
  Toys: { subtitle: "Play with a cat!", items: toys },
};
