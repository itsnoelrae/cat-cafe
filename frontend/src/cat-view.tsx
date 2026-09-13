import { handlePurchase } from "./handlePurchase";
import Button from "./prime/button";
import type { MenuItem } from "./panel/types";
import { useState } from "react";
import { TextInput } from "./prime/input";

export default function CatView({ animal }: { animal: MenuItem }) {
  const [name, setName] = useState(animal.name);
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target?.value);
  };
  return (
    <div className="flex flex-col gap-6 p-4">
      <div className="flex gap-2 items-center">
        <img src={animal.img} alt={name} className="w-40 h-40" />
        <div className="flex flex-col gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-left">Name:</span>
            <TextInput value={name} onChange={handleChange} />
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-left">Joined:</span>
            <span className="text-gray-400">
              {animal.joined && animal.joined.toDateString()}
            </span>
          </div>
        </div>
      </div>
      <Button onClick={() => handlePurchase(animal)} variant="primary">
        {`Adopt ${name}`}
      </Button>
    </div>
  );
}
