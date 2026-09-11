import { useState } from "react";
import { type Animal, cafeAnimals } from "../animals";
import type { MenuItem } from "./types";
import Dialog from "./dialog";
import Button from "../prime/button";

const ownedAnimals: Animal[] = [
  { key: 0, name: "Owned", img: undefined, joined: new Date() },
];

function AnimalList({
  title,
  animals,
  item,
}: {
  title: string;
  animals: Animal[];
  item: MenuItem;
}) {
  const [isPurchaseOpen, setIsPurchaseOpen] = useState(false);
  return (
    <div className="flex flex-col gap-4 w-full">
      <span className="bg-orange-200">{title}</span>
      <div className="flex flex-wrap gap-3 px-4">
        {animals.map((animal) => (
          <div key={animal.key}>
            <div
              onClick={() => setIsPurchaseOpen(true)}
              className="border border-orange-500 cursor-pointer rounded-xl flex flex-col items-start p-2"
            >
              <span>{animal.name}</span>
              <img src={animal.img} alt={animal.name} className="h-30 w-30" />
            </div>
            <Dialog
              isOpen={isPurchaseOpen}
              onBack={() => setIsPurchaseOpen(false)}
              size="small"
              title={`Purchase for ${item.price} bits?`}
            >
              <div className="flex gap-2 justify-center">
                <Button
                  onClick={() => setIsPurchaseOpen(false)}
                  variant="secondary"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => setIsPurchaseOpen(false)}
                  variant="primary"
                >
                  Purchase
                </Button>
              </div>
            </Dialog>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Animals({ item }: { item: MenuItem }) {
  return (
    <div className="flex flex-wrap gap-8 items-start">
      <AnimalList title="Your Animals" animals={ownedAnimals} item={item} />
      <AnimalList title="Cafe Animals" animals={cafeAnimals} item={item} />
    </div>
  );
}
