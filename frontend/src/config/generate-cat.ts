import { getRandomElement } from "../../utils";
import {
  EYE_COLORS,
  FUR_COLORS,
  PERSONALITIES,
  type NewAnimal,
} from "../types";

export function generateCat(): NewAnimal {
  const furColor = getRandomElement(FUR_COLORS);
  const eyeColor = getRandomElement(EYE_COLORS);
  const personality = getRandomElement(PERSONALITIES);

  return {
    type: "adopt",
    furColor,
    eyeColor,
    personality,
    joined: new Date(),
  };
}
