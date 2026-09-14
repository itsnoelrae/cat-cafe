import { useState } from "react";

import Dialog from "./dialog";
import type { MenuItem } from "../../types";
import { menuTypes } from "./menu-items";
import AnimalsView from "./animals-view";
import { capitalize } from "../../utils";
import CatView from "../cat-view";

function MenuItemButton({ item }: { item: MenuItem }) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      key={item.key}
      className="border border-orange-500 cursor-pointer rounded-xl w-32 h-38 flex flex-col items-center bg-white shadow-md active:shadow-none"
      onClick={() => setIsOpen(true)}
    >
      <span className="flex-1 flex items-center">{capitalize(item.name)}</span>
      <img src={item.img} alt={item.name} className="w-20 h-20" />
      <span>{item.price}</span>
      <Dialog
        isOpen={isOpen}
        onBack={() => setIsOpen(false)}
        size="full"
        title={menuTypes[item.type].confirmation(item.name)}
      >
        {item.type == "adopt" ? (
          <CatView animal={item} />
        ) : (
          <AnimalsView item={item} />
        )}
      </Dialog>
    </div>
  );
}

export default function Menu({ items }: { items: MenuItem[] }) {
  return (
    <div className="overflow-auto">
      <div className="border border-orange-500 rounded-2xl flex flex-wrap p-3 gap-3 m-3 justify-center">
        {items.map((item, idx) => (
          <MenuItemButton key={idx} item={item} />
        ))}
      </div>
    </div>
  );
}
