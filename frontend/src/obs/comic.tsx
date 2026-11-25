import { useEffect, useState } from "react";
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
    return `/${toyName}/${toyName}-${frame}${addOn ? `-${addOn}` : ""}.gif`;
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

interface ComicLayerProps {
  src: string;
  color?: string;
}

function ComicLayer({ src, color }: ComicLayerProps) {
  return color ? (
    <div
      className="absolute inset-0"
      style={{
        backgroundColor: color,
        mask: `url(${src}) center / contain no-repeat`,
        WebkitMask: `url(${src}) center / contain no-repeat`,
      }}
    />
  ) : (
    <img src={src} className="absolute h-full w-full object-contain" />
  );
}

function preloadImage(src: string): Promise<boolean> {
  return new Promise((resolve) => {
    const img = new Image();
    img.src = src;
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
  });
}

export default function Comic({ toy, cat }: { toy: string; cat: CatData }) {
  const layers: Layer[] = makeComicLayers(toy, cat);
  const [loadedLayers, setLoadedLayers] = useState<Layer[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function loadAllLayers() {
      const results = await Promise.all(
        layers.map(async (layer) => {
          const exists = await preloadImage(layer.src);
          return exists ? layer : null;
        }),
      );

      if (!cancelled)
        setLoadedLayers(results.filter((layer) => layer !== null));
    }

    loadAllLayers();

    return () => {
      cancelled = true;
    };
  }, [layers]);

  return (
    <div className="relative w-180 h-120">
      {loadedLayers.map(({ src, color }, idx) => {
        return <ComicLayer key={idx} src={src} color={color} />;
      })}
    </div>
  );
}
