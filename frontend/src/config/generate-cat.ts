import { getRandomElement } from "../../utils";
import {
  EYE_COLORS,
  FUR_COLORS,
  INNER_COLORS,
  PERSONALITIES,
  type NewAnimal,
} from "../types";

export function generateCat(broadcasterId: string): NewAnimal {
  const id = crypto.randomUUID();
  const furColor = getRandomElement(FUR_COLORS);
  const eyeColor = getRandomElement(EYE_COLORS);
  const innerColor = getRandomElement(INNER_COLORS);
  const personality = getRandomElement(PERSONALITIES);

  return {
    id,
    broadcasterId,
    type: "adopt",
    furColor,
    eyeColor,
    innerColor,
    personality,
    updatedAt: new Date(),
  };
}
