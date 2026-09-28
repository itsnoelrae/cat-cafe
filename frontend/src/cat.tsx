import { getRandomElement } from "../utils";
import {
  EYE_COLORS,
  FUR_COLORS,
  INNER_COLORS,
  PERSONALITIES,
  type NewCat,
} from "./types";
import type { Cat as CatData, EyeColor, FurColor, InnerColor } from "./types";

const images = import.meta.glob<string>("./assets/*.png", {
  eager: true,
  import: "default",
});

export function generateCat(broadcasterId: string): NewCat {
  const id = crypto.randomUUID();
  const furColor = getRandomElement(Object.keys(FUR_COLORS) as FurColor[]);
  const eyeColor = getRandomElement(Object.keys(EYE_COLORS) as EyeColor[]);
  const innerColor = getRandomElement(
    Object.keys(INNER_COLORS) as InnerColor[],
  );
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

type Layer = { src: string; color?: string };
function getSrc(imgName: string) {
  const DEFAULT_EARS_INNER = [
    "grumpy-ears-inner",
    "happy-ears-inner",
    "neutral-ears-inner",
  ];
  if (DEFAULT_EARS_INNER.includes(imgName))
    return images["./assets/default-ears-inner.png"] ?? "";
  return images[`./assets/${imgName}.png`] ?? "";
}

export default function Cat({ cat }: { cat: CatData }) {
  // Layer for cats look like this:
  // ear color, ear inner color, ear outline, body color, nose,
  // body outline, eye color, expression outline, tail
  const layers: Layer[] = [
    {
      src: getSrc(`${cat.personality}-ears-color`),
      color: FUR_COLORS[cat.furColor],
    },
    {
      src: getSrc(`${cat.personality}-ears-inner`),
      color: INNER_COLORS[cat.innerColor],
    },
    { src: getSrc(`${cat.personality}-ears`) },
    {
      src: images["./assets/body-color.png"] ?? "",
      color: FUR_COLORS[cat.furColor],
    },
    {
      src: images["./assets/nose.png"] ?? "",
      color: INNER_COLORS[cat.innerColor],
    },
    { src: images["./assets/body.png"] ?? "" },

    {
      src: images[`./assets/${cat.personality}-eyes.png`] ?? "",
      color: EYE_COLORS[cat.eyeColor],
    },
    { src: images[`./assets/${cat.personality}.png`] ?? "" },
    {
      src: images[`./assets/${cat.personality}-tail.png`] ?? "",
      color: FUR_COLORS[cat.furColor],
    },
  ];

  return (
    <div className="relative">
      {layers.map(({ src, color }, idx) => {
        console.log(src);
        if (!src) return null;
        return color ? (
          <div
            key={idx}
            className="absolute w-14 h-21"
            style={{
              backgroundColor: color,
              mask: `url(${src}) center / contain no-repeat`,
            }}
          />
        ) : (
          <img key={idx} className="absolute" src={src} />
        );
      })}
    </div>
  );
}
