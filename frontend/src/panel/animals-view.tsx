import { useState } from "react";
import type { Animal, Item } from "../types";
import Button from "../../prime/button";
import { handlePurchase } from "../api/handlePurchase";
import { MenuItemButton } from "./menu-item";

const ownedAnimals: Animal[] = [
  {
    broadcasterId: "",
    id: "0",
    species: "cat",
    type: "adopt",
    price: 0,
    name: "Owned",
    updatedAt: new Date(),
  },
];

export function AnimalList({
  item,
  title,
  animals,
  selectedAnimal,
  onClickAnimal,
}: {
  item: Item;
  title: string;
  animals: Animal[];
  selectedAnimal: Animal | undefined;
  onClickAnimal: (animal: Animal | undefined) => void;
}) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <span className="bg-secondary">{title}</span>
      <div className="rounded-2xl flex flex-wrap p-3 gap-3 justify-center">
        {animals.map((animal) => (
          <MenuItemButton
            key={animal.id}
            item={animal}
            dialogOptions={{
              isOpen: selectedAnimal == animal,
              size: "small",
              title: `Purchase ${item.name} for ${animal.name} with ${item.price} bits?`,
            }}
            onClick={() => onClickAnimal(animal)}
            closeDialog={() => onClickAnimal(undefined)}
          >
            <div className="flex gap-2 justify-center">
              <Button
                onClick={() => onClickAnimal(undefined)}
                variant="secondary"
              >
                Cancel
              </Button>
              <Button onClick={() => handlePurchase(item)} variant="primary">
                Purchase
              </Button>
            </div>
          </MenuItemButton>
        ))}
      </div>
    </div>
  );
}

export default function AnimalListsView({
  item,
  cafeAnimals,
}: {
  item: Item;
  cafeAnimals: Animal[];
}) {
  const [selectedAnimal, setSelectedAnimal] = useState<Animal | undefined>(
    undefined,
  );
  return (
    <div className="flex flex-wrap gap-8 items-start">
      <AnimalList
        item={item}
        title="Your Animals"
        animals={ownedAnimals}
        selectedAnimal={selectedAnimal}
        onClickAnimal={setSelectedAnimal}
      />
      <AnimalList
        item={item}
        title="Cafe Animals"
        animals={cafeAnimals}
        selectedAnimal={selectedAnimal}
        onClickAnimal={setSelectedAnimal}
      />
    </div>
  );
}
