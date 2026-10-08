import { useContext, useEffect, useState } from "react";
import type { Animal, Item } from "../../../types";
import Button from "../../prime/button";
import { handlePurchase } from "../api/purchase";
import { MenuItemButton } from "./menu-item";
import { EmptyCat } from "../cat";
import { AuthContext } from "../authContext";
import { getAnimals } from "../api/animal";
import type { TwitchAuth } from "../../auth/types";

function AnimalList({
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
  const authData = useContext(AuthContext);
  const onPurchase = (
    authData: TwitchAuth | null,
    item: Item,
    animalId: string,
  ) => {
    if (!authData) return;
    handlePurchase(authData, item, animalId);
    onClickAnimal(undefined);
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      <span className="bg-secondary">{title}</span>
      {animals.length == 0 ? (
        <div className="m-3 p-3 border border-secondary bg-accent flex gap-2 items-center">
          <EmptyCat extraClasses="w-14 h-21" />
          <div className="flex flex-col">
            <span className="text-background">
              You haven't adopted any animals yet.
            </span>
            <span>Adopt your first cat for free!</span>
          </div>
        </div>
      ) : (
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
                <Button
                  onClick={() => onPurchase(authData, item, animal.id)}
                  variant="primary"
                >
                  Purchase
                </Button>
              </div>
            </MenuItemButton>
          ))}
        </div>
      )}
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
  const authData = useContext(AuthContext);
  const [ownedAnimals, setOwnedAnimals] = useState<Animal[]>([]);

  useEffect(() => {
    if (!authData) return;
    (async () => {
      const animals = await getAnimals(authData);
      setOwnedAnimals(animals);
    })();
  }, []);

  return (
    <div className="flex flex-wrap gap-2 items-start">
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
