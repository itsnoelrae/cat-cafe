import { useState } from "react";

import type { MenuItem } from "./types";

function MenuItemButton({ item }: { item: MenuItem }) {
  return (
    <div
      key={item.key}
      className="border border-orange-500 cursor-pointer rounded-xl w-32 h-38 flex flex-col items-center bg-white"
      onClick={() => setIsOpen(true)}
    >
      <span className="flex-1 flex items-center">{item.name}</span>
      <img src={item.img} alt={item.name} className="w-20 h-20" />
      <span>{item.price}</span>
    </div>
  );
}

export default function Menu({ items }: { items: MenuItem[] }) {
  return (
    <div className="overflow-auto">
      <div className="border border-orange-500 rounded-2xl flex flex-wrap p-3 gap-3 m-3 justify-center">
        {items.map((item) => (
          <MenuItemButton item={item} />
        ))}
      </div>
    </div>
  );
}
