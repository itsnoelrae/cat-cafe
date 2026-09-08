import { useState } from "react";

import Menu from "./menu";
import { type MenuItemType } from "./menu";
import Tabs from "./tabs";

const drinks: MenuItemType[] = [
  { key: 0, name: "Water", price: 0 },
  { key: 1, name: "Milk", price: 50 },
  { key: 2, name: "Orange Juice", price: 50 },
  { key: 3, name: "Coffee", price: 50 },
  { key: 4, name: "Matcha", price: 200 },
  { key: 5, name: "Strawberry Matcha", price: 250 },
];

const cats: MenuItemType[] = [
  { key: 0, name: "Cat", price: 0 },
  { key: 1, name: "Cat", price: 0 },
  { key: 2, name: "Cat", price: 0 },
  { key: 3, name: "Cat", price: 0 },
  { key: 4, name: "Cat", price: 0 },
];

const toys: MenuItemType[] = [
  { key: 0, name: "Feather", price: 150 },
  { key: 1, name: "Mouse", price: 150 },
  { key: 2, name: "Yarn", price: 150 },
  { key: 3, name: "Laser", price: 150 },
  { key: 4, name: "Cat Scratcher", price: 150 },
];

const tabs = {
  Adopt: { subtitle: "Adopt a cat!", items: cats },
  Drinks: { subtitle: "Serve drinks to a cat!", items: drinks },
  Toys: { subtitle: "Play with a cat!", items: toys },
};

export default function PanelView() {
  const [currentTabName, setCurrentTab] = useState("Adopt");
  return (
    <div className="flex flex-col w-80 h-150 bg-orange-50">
      <div className="bg-orange-100 p-2 flex flex-col">
        <span className="font-semibold text-2xl">Twitch Cat Cafe</span>
        <span>{tabs[currentTabName as keyof typeof tabs]?.subtitle}</span>
      </div>
      <Tabs
        tabs={Object.keys(tabs)}
        currentTab={currentTabName}
        setCurrentTab={setCurrentTab}
      />
      <Menu items={tabs[currentTabName as keyof typeof tabs]?.items || []} />
    </div>
  );
}
