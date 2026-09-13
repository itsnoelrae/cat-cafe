import { useState } from "react";

import Dialog from "./dialog";
import type { MenuItem } from "./types";
import { animals, menuTypes } from "./items";
import Animals, { AnimalList } from "./animals";
import { capitalize } from "../../utils";
import Button from "../prime/button";
import { handlePurchase } from "../handlePurchase";

function MenuItemButton({ item }: { item: MenuItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const [animalToAdopt, setAnimalToAdopt] = useState<MenuItem | undefined>(
    undefined,
  );
  return (
    <div
      key={item.key}
      className="border border-orange-500 cursor-pointer rounded-xl w-32 h-38 flex flex-col items-center bg-white"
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
          <AnimalList
            title="Available Animals"
            animals={animals}
            onClickAnimal={setAnimalToAdopt}
          />
        ) : (
          <Animals item={item} />
        )}
      </Dialog>
      <Dialog
        isOpen={animalToAdopt != undefined}
        onBack={() => setAnimalToAdopt(undefined)}
        size="small"
        title={`Adopt ${animalToAdopt?.name}?`}
      >
        <div className="flex gap-2 justify-center">
          <Button
            onClick={() => setAnimalToAdopt(undefined)}
            variant="secondary"
          >
            Cancel
          </Button>
          <Button onClick={() => handlePurchase(item)} variant="primary">
            Purchase
          </Button>
        </div>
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
