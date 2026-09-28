import { getRandomElement } from "../../utils";
import {
  EYE_COLORS,
  FUR_COLORS,
  INNER_COLORS,
  PERSONALITIES,
  type NewCat,
} from "../types";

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
