import {
  EYE_COLORS,
  FUR_COLORS,
  INNER_COLORS,
  type CatData,
} from "../../../types";
import type { Layer } from "../types";

function makeComicLayers(toyName: string, cat: CatData): Layer[] {
  const frames: number[] = [1, 2, 3];
  const getComicSrc = (toyName: string, frame: number, addOn?: string) => {
    return `${toyName}/${toyName}-${frame}${addOn ? `-${addOn}` : ""}`;
  };

  return frames.flatMap((frame) => [
    { src: getComicSrc(toyName, frame) },
    {
      src: getComicSrc(toyName, frame, "cat-color"),
      color: FUR_COLORS[cat.furColor],
    },
    {
      src: getComicSrc(toyName, frame, "cat-eye"),
      color: EYE_COLORS[cat.eyeColor],
    },
    {
      src: getComicSrc(toyName, frame, "cat-inner"),
      color: INNER_COLORS[cat.innerColor],
    },
    { src: getComicSrc(toyName, frame, "cat-outline") },
  ]);
}

export default function Comic({ toy, cat }: { toy: string; cat: CatData }) {
  const layers: Layer[] = makeComicLayers(toy, cat);
  return (
    <div>
      {layers.map(({ src, color }, idx) => {
        if (!src) return null;
        return color ? (
          <div
            key={idx}
            style={{
              backgroundColor: color ?? "black",
              mask: `url(${src}) center / contain no-repeat`,
            }}
          />
        ) : (
          <img key={idx} src={src} />
        );
      })}
    </div>
  );
}
