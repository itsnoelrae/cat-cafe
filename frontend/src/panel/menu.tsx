import type { MenuItem } from "../../types";
import AnimalsView from "./animals-view";
import CatView from "../cat-view";
import { tabInfoByTab } from "./types";
import { MenuItemButton } from "./menu-item";
import { useState } from "react";

export default function Menu({
  baseDrinkPrice,
  baseToyPrice,
  items,
}: {
  baseDrinkPrice: number;
  baseToyPrice: number;
  items: MenuItem[];
}) {
  const [chosenItem, setChosenItem] = useState<MenuItem | undefined>(undefined);
  return (
    <div className="overflow-auto">
      <div className="border border-accent rounded-2xl flex flex-wrap p-3 gap-3 m-3 justify-center">
        {items.map((item, idx) => {
          const addPrice = item.type == "drink" ? baseDrinkPrice : baseToyPrice;
          console.log(item, addPrice);
          return (
            <MenuItemButton
              key={idx}
              item={item}
              addPrice={item.name == "water" ? 0 : addPrice}
              dialogOptions={{
                isOpen: chosenItem === item,
                size: "full",
                title: tabInfoByTab[item.type].confirmation(item.name),
              }}
              closeDialog={() => setChosenItem(undefined)}
              onClick={() => setChosenItem(item)}
            >
              {item.type == "adopt" ? (
                <CatView animal={item} />
              ) : (
                <AnimalsView
                  item={{
                    ...item,
                    price: item.price + (item.name == "water" ? 0 : addPrice),
                  }}
                />
              )}
            </MenuItemButton>
          );
        })}
      </div>
    </div>
  );
}
