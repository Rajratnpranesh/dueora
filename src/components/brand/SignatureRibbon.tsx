"use client";

import { useEffect, useRef, type MutableRefObject, type ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { buildFrames, buildMesh, paint, project, type Camera, type RibbonShape } from "@/lib/ribbon";

export type RibbonAnchor = {
  /** Position along the ribbon, 0 → 1. */
  t: number;
  /** Offset of the label from the ribbon, in CSS pixels. */
  dx: number;
  dy: number;
  node: ReactNode;
};

type Props = {
  shape: RibbonShape;
  /** Where the ribbon sits in its box: centre (0–1 of width/height) and scale (× half the height). */
  frame?: (width: number, height: number) => { x: number; y: number; scale: number };
  /** Position (0 → 1) of a marker travelling along the ribbon, or null to hide it. */
  marker?: MutableRefObject<number | null>;
  anchors?: RibbonAnchor[];
  /** Seconds the entrance takes. */
  enter?: number;
  shadow?: string;
  className?: string;
  /** Called every frame with entrance progress and elapsed seconds; used to choreograph labels. */
  onFrame?: (reveal: number, seconds: number) => void;
};

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);

export function SignatureRibbon({ shape, frame = () => ({ x: 0.5, y: 0.5, scale: 1 }), marker, anchors = [], enter = 1.9, shadow = "rgba(16,43,41,0.22)", className, onFrame }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();
  const frameRef = useRef(frame);
  frameRef.current = frame;
  const cb = useRef(onFrame);
  cb.current = onFrame;
  // Read through a ref so label offsets can change (for example at a breakpoint)
  // without restarting the animation.
  const anchorsRef = useRef(anchors);
  anchorsRef.current = anchors;

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let visible = true;
    let start = 0;
    let lastPaint = 0;
    const small = () => w < 560;

    const resize = () => {
      const r = el.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, small() ? 1.5 : 2);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      draw(performance.now(), true);
    };

    const draw = (now: number, force = false) => {
      if (!w || !h) return;
      if (!start) start = now;
      const seconds = (now - start) / 1000;
      const reveal = reduced ? 1 : easeOut(Math.min(1, seconds / enter));
      // After the entrance, the loop is slow, so 30 fps is plenty.
      if (!force && reveal >= 1 && now - lastPaint < (small() ? 42 : 33)) return;
      lastPaint = now;

      const f = frameRef.current(w, h);
      const cam: Camera = { cx: w * f.x, cy: h * f.y, scale: (h / 2) * f.scale, focal: 4.2 };
      const time = reduced ? 0 : seconds;
      const frames = buildFrames(shape, small() ? 200 : 340, time);
      const mesh = buildMesh(shape, frames, small() ? 5 : 7, cam, reveal);

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      paint(ctx, mesh, { shadow, shadowBlur: small() ? 22 : 44, shadowY: small() ? 16 : 34 });

      const list = anchorsRef.current;
      for (let i = 0; i < list.length; i++) {
        const node = labels.current[i];
        if (!node) continue;
        const idx = Math.round(list[i].t * (frames.length - 1));
        const [x, y] = project(frames[idx].c, cam);
        node.style.transform = `translate3d(${(x + list[i].dx).toFixed(1)}px, ${(y + list[i].dy).toFixed(1)}px, 0)`;
        node.dataset.on = reveal >= Math.min(0.98, list[i].t + 0.08) ? "1" : "0";
      }
      cb.current?.(reveal, seconds);

      const mt = marker?.current;
      if (mt != null) {
        const [mx, my] = project(frames[Math.round(mt * (frames.length - 1))].c, cam);
        ctx.beginPath();
        ctx.arc(mx, my, 7, 0, Math.PI * 2);
        ctx.fillStyle = "#F6F5EE";
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = "#102B29";
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(mx, my, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "#D5B078";
        ctx.fill();
      }
    };

    const loop = (now: number) => {
      if (visible && document.visibilityState === "visible") draw(now);
      raf = requestAnimationFrame(loop);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    resize();
    if (!reduced) raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
    // The shape and anchors are static per instance.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);

  return (
    <div ref={wrap} className={className}>
      <canvas ref={canvas} aria-hidden className="absolute inset-0 h-full w-full" />
      {anchors.map((a, i) => (
        <div
          key={i}
          ref={(n) => {
            labels.current[i] = n;
          }}
          data-on="0"
          className="ribbon-label absolute left-0 top-0 will-change-transform"
        >
          {a.node}
        </div>
      ))}
    </div>
  );
}
