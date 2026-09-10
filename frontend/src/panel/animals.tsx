import { type Animal, cafeAnimals } from "../animals";

const ownedAnimals: Animal[] = [
  { key: 0, name: "Owned", img: "", joined: new Date() },
];

function AnimalList({ title, animals }: { title: string; animals: Animal[] }) {
  return (
    <div className="flex flex-col gap-4 w-full">
      <span className="bg-orange-200">{title}</span>
      <div className="flex flex-wrap gap-3 px-4">
        {animals.map((animal) => (
          <div
            key={animal.key}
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

export default function Animals() {
  return (
    <div className="flex flex-wrap gap-8 items-start">
      <AnimalList title="Your Animals" animals={ownedAnimals} />
      <AnimalList title="Cafe Animals" animals={cafeAnimals} />
    </div>
  );
}
