import Button from "../prime/button";
import { isCat, type Animal } from "../../types";
import { useContext, useState } from "react";
import { TextInput } from "../prime/input";
import Cat, { generateCat } from "./cat";
import { addAnimal, adoptAnimal } from "./api/animal";
import { AuthContext } from "./authContext";

export default function AnimalView({ animal }: { animal: Animal }) {
  const [name, setName] = useState(animal.name);
  const authData = useContext(AuthContext);

  const adopt = async (animal: Animal) => {
    if (!authData) return;
    await adoptAnimal(authData, { ...animal, name: name });
    const newCat = {
      ...generateCat(authData.channelId),
      price: 0,
      name: `${animal.name}`,
    };
    await addAnimal(authData, newCat);
  };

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
      <Button onClick={() => adopt(animal)} variant="primary">
        Adopt
      </Button>
    </div>
  );
}
