import { useState } from "react";
import type { MenuItem } from "./types";
import Dialog from "./dialog";
import Button from "../prime/button";
import { animals } from "./items";

const ownedAnimals: MenuItem[] = [
  { key: 0, type: "adopt", price: 0, name: "Owned", joined: new Date() },
];

async function handlePurchase(item: MenuItem) {
  const TEST_TOKEN =
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJjaGFubmVsX2lkIjoiMTIzNDU2NzgiLCJ1c2VyX2lkIjoiODc2NTQzMjEiLCJyb2xlIjoidmlld2VyIiwiaWF0IjoxNzg5MzI4MDc0LCJleHAiOjE3ODkzMzE2NzR9.DSRR310sZdxPpfZgoyo_LOnBMiUu6b78kZRMLVSOGBg"; // replace with real test token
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
      <span className="bg-orange-200">{title}</span>
      <div className="flex flex-wrap gap-3 px-4">
        {animals.map((animal) => (
          <div
            key={animal.key}
            onClick={() => onClickAnimal(animal)}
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
