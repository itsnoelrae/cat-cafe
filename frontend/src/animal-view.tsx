import { handlePurchase } from "./api/handlePurchase";
import Button from "../prime/button";
import { isCat, type BaseAnimal } from "./types";
import { useState } from "react";
import { TextInput } from "../prime/input";
import Cat from "./cat";

export default function AnimalView({ animal }: { animal: BaseAnimal }) {
  const [name, setName] = useState(animal.name);
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex gap-4 items-center">
        {isCat(animal) ? (
          <Cat cat={animal} variant="large" />
        ) : (
          <img src={animal.img} alt={name} className="w-40 h-40" />
        )}

        <div className="flex flex-col gap-4">
          <TextInput
            name="name"
            value={name}
            variant="vertical"
            onChange={setName}
          />
          <div className="flex flex-col gap-1">
            <span className="text-left">Joined:</span>
            <span className="text-gray-400">
              {animal.updatedAt && animal.updatedAt.toDateString()}
            </span>
          </div>
        </div>
      </div>
      <Button onClick={() => handlePurchase(animal)} variant="primary">
        Adopt
      </Button>
    </div>
  );
}
