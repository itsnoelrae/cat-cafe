import { useState } from "react";
import { type Animal, cafeAnimals } from "../animals";
import type { MenuItem } from "./types";
import Dialog from "./dialog";
import Button from "../prime/button";

const ownedAnimals: Animal[] = [
  { key: 0, name: "Owned", img: undefined, joined: new Date() },
];

async function handlePurchase(item: MenuItem) {
  const TEST_TOKEN = "test_token"; // replace with real test token
  try {
    const res = await fetch("http://localhost:8080/api/bits-transaction", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${TEST_TOKEN}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sku: item.name, amount: item.price }),
    });
    const data = await res.json();
    console.log("Purchase response:", data);
  } catch (err) {
    console.error("Failed to trigger purchase:", err);
  }
}

function AnimalList({
  title,
  animals,
  onClickAnimal,
}: {
  title: string;
  animals: Animal[];
  onClickAnimal: (key: number) => void;
}) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <span className="bg-orange-200">{title}</span>
      <div className="flex flex-wrap gap-3 px-4">
        {animals.map((animal) => (
          <div
            key={animal.key}
            onClick={() => onClickAnimal(animal.key)}
            className="border border-orange-500 cursor-pointer rounded-xl flex flex-col items-start p-2"
          >
            <span>{animal.name}</span>
            <img src={animal.img} alt={animal.name} className="h-30 w-30" />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Animals({ item }: { item: MenuItem }) {
  const [selectedAnimal, setSelectedAnimal] = useState<number | undefined>(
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
        animals={cafeAnimals}
        onClickAnimal={setSelectedAnimal}
      />
      <Dialog
        isOpen={selectedAnimal != undefined}
        onBack={() => setSelectedAnimal(undefined)}
        size="small"
        title={`Purchase for ${item.price} bits?`}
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
