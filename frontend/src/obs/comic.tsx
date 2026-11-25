import { useEffect, useMemo, useRef } from "react";
import {
  EYE_COLORS,
  FUR_COLORS,
  INNER_COLORS,
  type CatData,
} from "../../../types";
import type { Layer } from "../types";
import { parseGIF, decompressFrames } from "gifuct-js";

const WIDTH = 720;
const HEIGHT = 480;

function makeComicLayers(toyName: string, cat: CatData): Layer[] {
  const frames: number[] = [1, 2, 3];
  const getComicSrc = (toyName: string, frame: number, addOn?: string) => {
    return `/${toyName}/${toyName}-${frame}${addOn ? `-${addOn}` : ""}.gif`;
  };

  return [
    ...frames.flatMap((frame) => [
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
    ]),
    { src: "/comic.gif" },
  ];
}

// Decodes one GIF and paints each of its frames (tinted if needed)
// onto the shared composite canvases, so layers stack in call order.
async function paintLayer(
  src: string,
  color: string | undefined,
  comps: HTMLCanvasElement[],
  delays: number[],
) {
  const res = await fetch(src);
  if (!res.ok) return;
  const gif = parseGIF(await res.arrayBuffer());
  const raw = decompressFrames(gif, true);
  const gw = gif.lsd.width;
  const gh = gif.lsd.height;

  const s = Math.min(WIDTH / gw, HEIGHT / gh);
  const dw = gw * s;
  const dh = gh * s;
  const dx = (WIDTH - dw) / 2;
  const dy = (HEIGHT - dh) / 2;

  const make = (w: number, h: number) => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  const full = make(gw, gh); // accumulates GIF frames
  const fullCtx = full.getContext("2d")!;
  const patch = make(1, 1);
  const patchCtx = patch.getContext("2d")!;
  const tmp = make(gw, gh); // reused for tinting
  const tmpCtx = tmp.getContext("2d")!;

  raw.forEach((f, i) => {
    const { left, top, width: w, height: h } = f.dims;
    patch.width = w;
    patch.height = h;
    patchCtx.putImageData(new ImageData(f.patch, w, h), 0, 0);
    fullCtx.drawImage(patch, left, top);

    let source: HTMLCanvasElement = full;
    if (color) {
      tmpCtx.globalCompositeOperation = "source-over";
      tmpCtx.clearRect(0, 0, gw, gh);
      tmpCtx.fillStyle = color;
      tmpCtx.fillRect(0, 0, gw, gh);
      tmpCtx.globalCompositeOperation = "destination-in"; // use GIF alpha as the mask
      tmpCtx.drawImage(full, 0, 0);
      source = tmp;
    }

    if (!comps[i]) {
      comps[i] = make(WIDTH, HEIGHT);
      delays[i] = f.delay || 100;
    }
    comps[i].getContext("2d")!.drawImage(source, dx, dy, dw, dh);

    if (f.disposalType === 2) fullCtx.clearRect(left, top, w, h);
  });
}

export default function Comic({ toy, cat }: { toy: string; cat: CatData }) {
  const layers = useMemo(
    () => makeComicLayers(toy, cat),
    [toy, cat.furColor, cat.eyeColor, cat.innerColor],
  );
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let cancelled = false;
    let raf = 0;

    (async () => {
      const comps: HTMLCanvasElement[] = [];
      const delays: number[] = [];

      // sequential so the stacking order is preserved
      for (const layer of layers) {
        try {
          await paintLayer(layer.src, layer.color, comps, delays);
        } catch {
          // missing file or not a GIF: skip it
        }
        if (cancelled) return;
      }
      if (comps.length === 0) return;

      const canvas = canvasRef.current!;
      const ctx = canvas.getContext("2d")!;
      const total = delays.reduce((a, b) => a + b, 0);
      const start = performance.now();

      const draw = (now: number) => {
        let t = (now - start) % total;
        let i = 0;
        while (i < delays.length - 1 && t >= delays[i]) {
          t -= delays[i];
          i++;
        }
        ctx.clearRect(0, 0, WIDTH, HEIGHT);
        ctx.drawImage(comps[i], 0, 0);
        raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [layers]);

  return (
    <canvas
      ref={canvasRef}
      width={WIDTH}
      height={HEIGHT}
      className="w-180 h-120"
    />
  );
}
