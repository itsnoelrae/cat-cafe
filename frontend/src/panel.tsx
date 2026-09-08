import Menu from "./menu";
import { type MenuItemType } from "./menu";

const items: MenuItemType[] = [
  { key: 0, name: "Water", price: 0 },
  { key: 1, name: "Milk", price: 50 },
  { key: 2, name: "Orange Juice", price: 50 },
  { key: 3, name: "Coffee", price: 50 },
  { key: 4, name: "Matcha", price: 200 },
  { key: 5, name: "Strawberry Matcha", price: 250 },
];

export default function PanelView() {
  return (
    <div className="flex flex-col w-80 h-150 bg-orange-50">
      <div className="bg-orange-100 p-2">
        <h1>Twitch Cat Cafe</h1>
        <span>Serve drinks to cats!</span>
      </div>
      <Menu items={items} />
    </div>
  );
}
