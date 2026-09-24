import { useState } from "react";

import Dialog from "./dialog";
import type { MenuItem } from "../../types";
import AnimalsView from "./animals-view";
import { normalize } from "../../utils";
import CatView from "../cat-view";
import { tabInfoByTab } from "./types";

function MenuItemButton({
  addPrice,
  item,
}: {
  addPrice: number;
  item: MenuItem;
}) {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div
      key={item.id}
      className="border border-accent cursor-pointer rounded-xl w-32 h-38 flex flex-col items-center bg-white shadow-md active:shadow-none"
      onClick={() => setIsOpen(true)}
    >
      <span className="flex-1 flex items-center">{normalize(item.name)}</span>
      <img src={item.img} alt={item.name} className="w-20 h-20" />
      <span>{item.base_price + addPrice}</span>
      <Dialog
        isOpen={isOpen}
        onBack={() => setIsOpen(false)}
        size="full"
        title={tabInfoByTab[item.type].confirmation(item.name)}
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

export default function Menu({
  baseDrinkPrice,
  baseToyPrice,
  items,
}: {
  baseDrinkPrice: number;
  baseToyPrice: number;
  items: MenuItem[];
}) {
  return (
    <div className="overflow-auto">
      <div className="border border-accent rounded-2xl flex flex-wrap p-3 gap-3 m-3 justify-center">
        {items.map((item, idx) => {
          const addPrice = item.type == "drink" ? baseDrinkPrice : baseToyPrice;
          return (
            <MenuItemButton
              key={idx}
              item={item}
              addPrice={item.name == "water" ? 0 : addPrice}
            />
          );
        })}
      </div>
    </div>
  );
}
