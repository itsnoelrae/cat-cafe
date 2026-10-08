import { isAnimal, type Animal, type MenuItem } from "../../../types";
import AnimalListsView from "./animal-list";
import AnimalView from "../animal-view";
import { tabInfoByTab } from "./types";
import { MenuItemButton } from "./menu-item";
import { useState } from "react";

export default function Menu({
  baseDrinkPrice,
  baseToyPrice,
  items,
  cafeAnimals,
}: {
  baseDrinkPrice: number;
  baseToyPrice: number;
  items: MenuItem[];
  cafeAnimals: Animal[];
}) {
  const [chosenItem, setChosenItem] = useState<MenuItem | undefined>(undefined);
  const addPrices = {
    drink: baseDrinkPrice,
    toy: baseToyPrice,
    adopt: 0,
  };
  return (
    <div className="overflow-auto">
      <div className="border border-accent rounded-2xl flex flex-wrap p-3 gap-3 m-3 justify-center">
        {items.map((item, idx) => {
          return (
            <MenuItemButton
              key={idx}
              item={item}
              addPrice={item.name == "water" ? 0 : addPrices[item.type]}
              dialogOptions={{
                isOpen: chosenItem === item,
                size: "full",
                title: tabInfoByTab[item.type].confirmation(item.name),
              }}
              closeDialog={() => setChosenItem(undefined)}
              onClick={() => setChosenItem(item)}
            >
              {isAnimal(item) ? (
                <AnimalView animal={item} />
              ) : (
                <AnimalListsView
                  item={{
                    ...item,
                    price:
                      item.price +
                      (item.name == "water" ? 0 : addPrices[item.type]),
                  }}
                  cafeAnimals={cafeAnimals}
                />
              )}
            </MenuItemButton>
          );
        })}
      </div>
    </div>
  );
}
