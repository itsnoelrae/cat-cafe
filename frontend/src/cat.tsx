import { getRandomElement } from "../utils";
import {
  EYE_COLORS,
  FUR_COLORS,
  INNER_COLORS,
  PERSONALITIES,
  type NewCat,
} from "../../types";
import type { CatData, EyeColor, FurColor, InnerColor } from "../../types";
import type { Layer } from "./types";

// also have to change the import path for 'images' to match the new
// location of the assets folder
const CAT_ASSETS_PATH = "./assets/cat";
// can't use CAT_ASSETS_PATH directly in import.meta.glob because
// it needs to be a string literal
const images = import.meta.glob<string>("./assets/cat/*.png", {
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

function getCatSrc(imgName: string) {
  const DEFAULT_EARS_INNER = [
    "grumpy-ears-inner",
    "happy-ears-inner",
    "neutral-ears-inner",
  ];
  if (DEFAULT_EARS_INNER.includes(imgName))
    return images[`${CAT_ASSETS_PATH}/default-ears-inner.png`] ?? "";
  return images[`${CAT_ASSETS_PATH}/${imgName}.png`] ?? "";
}

export default function Cat({
  cat,
  variant,
}: {
  cat: CatData;
  variant: "small" | "large";
}) {
  // Layer for cats look like this:
  // ear color, ear inner color, ear outline, body color, nose,
  // body outline, eye color, tail color, expression outline
  const layers: Layer[] = [
    {
      src: getCatSrc(`${cat.personality}-ears-color`),
      color: FUR_COLORS[cat.furColor],
    },
    {
      src: getCatSrc(`${cat.personality}-ears-inner`),
      color: INNER_COLORS[cat.innerColor],
    },
    { src: getCatSrc(`${cat.personality}-ears`) },
    {
      src: getCatSrc("body-color"),
      color: FUR_COLORS[cat.furColor],
    },
    {
      src: getCatSrc("nose"),
      color: INNER_COLORS[cat.innerColor],
    },
    { src: getCatSrc("body") },
    {
      src: getCatSrc(`${cat.personality}-eyes-color`),
      color: EYE_COLORS[cat.eyeColor],
    },
    {
      src: getCatSrc(`${cat.personality}-tail`),
      color: FUR_COLORS[cat.furColor],
    },
    { src: getCatSrc(`${cat.personality}`) },
  ];

  const sizeClasses = variant == "small" ? " w-12 h-18" : " w-40 h-60";
  return (
    <div className={"relative shrink-0" + sizeClasses}>
      {layers.map(({ src, color }, idx) => {
        if (!src) return null;
        return color ? (
          <div
            key={idx}
            className={"absolute" + sizeClasses}
            style={{
              backgroundColor: color,
              mask: `url(${src}) center / contain no-repeat`,
              WebkitMask: `url(${src}) center / contain no-repeat`,
            }}
          />
        ) : (
          <img key={idx} className={"absolute" + sizeClasses} src={src} />
        );
      })}
    </div>
  );
}

export function EmptyCat({ extraClasses }: { extraClasses?: string }) {
  return (
    <div className={"relative shrink-0 " + extraClasses}>
      <img src={getCatSrc("body")} className={"absolute " + extraClasses} />
      <img
        src={getCatSrc("happy-ears")}
        className={"absolute " + extraClasses}
      />
    </div>
  );
}
