export type Animal = {
  key: number;
  name: string;
  img: string | undefined;
  joined: Date;
  adopted?: Date;
};

export const cafeAnimals: Animal[] = [
  { key: 0, name: "Cat1", img: undefined, joined: new Date() },
  { key: 1, name: "Cat2", img: undefined, joined: new Date() },
  { key: 1, name: "Cat3", img: undefined, joined: new Date() },
  { key: 1, name: "Cat4", img: undefined, joined: new Date() },
  { key: 1, name: "Cat5", img: undefined, joined: new Date() },
];
