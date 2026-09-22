import { useState } from "react";
import type { MenuItem } from "../../types";
import Dialog from "./dialog";
import Button from "../../prime/button";
import { animals } from "./menu-items";
import { handlePurchase } from "../api/handlePurchase";

const ownedAnimals: MenuItem[] = [
  { key: 0, type: "adopt", base_price: 0, name: "Owned", joined: new Date() },
];

export function AnimalList({
  title,
  animals,
  onClickAnimal,
}: {
  title: string;
  animals: MenuItem[];
  onClickAnimal: (item: MenuItem) => void;
}) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <span className="bg-secondary">{title}</span>
      <div className="flex flex-wrap gap-2 px-4">
        {animals.map((animal) => (
          <div
            key={animal.key}
            onClick={() => onClickAnimal(animal)}
            className="border border-accent cursor-pointer rounded-xl flex flex-col items-start p-2 shadow-md active:shadow-none"
          >
            <span>{animal.name}</span>
            <img src={animal.img} alt={animal.name} className="h-30 w-30" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function AnimalsView({ item }: { item: MenuItem }) {
  const [selectedAnimal, setSelectedAnimal] = useState<MenuItem | undefined>(
    undefined,
  );
  return (
    <div className="flex flex-wrap gap-8 items-start">
      <AnimalList
        title="Your Animals"
        animals={ownedAnimals}
        onClickAnimal={setSelectedAnimal}
      />
      <AnimalList
        title="Cafe Animals"
        animals={animals}
        onClickAnimal={setSelectedAnimal}
      />
      <Dialog
        isOpen={selectedAnimal != undefined}
        onBack={() => setSelectedAnimal(undefined)}
        size="small"
        title={`Purchase for ${item.base_price} bits?`}
      >
        <div className="flex gap-2 justify-center">
          <Button
            onClick={() => setSelectedAnimal(undefined)}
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
