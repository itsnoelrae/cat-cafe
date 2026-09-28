import { getRandomElement } from "../utils";
import {
  EYE_COLORS,
  FUR_COLORS,
  INNER_COLORS,
  PERSONALITIES,
  type NewCat,
} from "./types";
import type { Cat as CatData } from "./types";

const images = import.meta.glob<string>("./assets/*.png", {
  eager: true,
  import: "default",
});

export function generateCat(broadcasterId: string): NewCat {
  const id = crypto.randomUUID();
  const furColor = getRandomElement(FUR_COLORS);
  const eyeColor = getRandomElement(EYE_COLORS);
  const innerColor = getRandomElement(INNER_COLORS);
  const personality = getRandomElement(PERSONALITIES);

  return {
    id,
    broadcasterId,
    userId: undefined,
    species: "cat",
    type: "adopt",
    furColor,
    eyeColor,
    innerColor,
    personality,
    updatedAt: new Date(),
  };
}

export default function Cat({ cat }: { cat: CatData }) {
  const src = images[`./assets/body-${cat.furColor}.png`] ?? "";
  return <img src={src} />;
}
