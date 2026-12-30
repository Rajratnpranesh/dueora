/**
 * The signature ribbon.
 *
 * A real 3D surface: a spline centre line, a twisting cross-section, per-facet
 * lighting and depth sorting. It is rendered with the 2D canvas API, one
 * gradient-filled slice per cross-section, so the brand's main asset costs no
 * 3D library and only a few hundred draw calls a frame.
 */

export type Vec = [number, number, number];

export type RibbonShape = {
  /** Control points. x → right, y → down, z → toward the viewer. */
  points: Vec[];
  /** Half-width of the band, in the same units. */
  halfWidth: number;
  /**
   * The band leans toward this direction all along its length, the way a real
   * ribbon hangs. Each time the path turns back on itself the other face shows,
   * and the band curls through edge-on at the turn.
   */
  up: Vec;
  /** Extra roll about the path, in radians, so turns never go perfectly edge-on. */
  bank: number;
  /** Swap which face is mint and which is forest. */
  flip?: boolean;
  /** Slight cupping across the band, which gives the surface its sheen. */
  cup: number;
};

const sub = (a: Vec, b: Vec): Vec => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const mul = (a: Vec, s: number): Vec => [a[0] * s, a[1] * s, a[2] * s];
const dot = (a: Vec, b: Vec) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const cross = (a: Vec, b: Vec): Vec => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a: Vec): Vec => {
  const l = Math.hypot(a[0], a[1], a[2]) || 1;
  return [a[0] / l, a[1] / l, a[2] / l];
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);

/** Uniform Catmull-Rom through the control points; t runs 0 → 1. */
export function pointAt(points: Vec[], t: number): Vec {
  const n = points.length - 1;
  const f = clamp01(t) * n;
  const i = Math.min(n - 1, Math.floor(f));
  const u = f - i;
  const p0 = points[Math.max(0, i - 1)];
  const p1 = points[i];
  const p2 = points[i + 1];
  const p3 = points[Math.min(n, i + 2)];
  const u2 = u * u;
  const u3 = u2 * u;
  const out: Vec = [0, 0, 0];
  for (let k = 0; k < 3; k++) {
    out[k] =
      0.5 *
      (2 * p1[k] + (-p0[k] + p2[k]) * u + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * u2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * u3);
  }
  return out;
}

// Studio lighting: a soft key from the upper left, in front of the ribbon.
const LIGHT = norm([-0.45, -0.72, 0.62]);
const VIEW: Vec = [0, 0, 1];
const HALF = norm(add(LIGHT, VIEW));
// A weaker fill from the lower right keeps the shaded face from going flat.
const FILL = norm([0.55, 0.5, 0.67]);
const FILL_HALF = norm(add(FILL, VIEW));

// Mint face and forest face, each as shadow → lit colours.
const MINT = { dark: [86, 184, 136], mid: [160, 224, 186], light: [203, 242, 219] };
const FOREST = { dark: [9, 28, 26], mid: [18, 50, 46], light: [58, 122, 106] };

export type Frame = { c: Vec; w: Vec; n: Vec };

/** Centre line, width direction and surface normal at each step along the ribbon. */
export function buildFrames(shape: RibbonShape, segments: number, time: number): Frame[] {
  const frames: Frame[] = [];
  // A gentle travelling wave keeps the ribbon alive once it has settled.
  const pts = shape.points.map((p, i): Vec => [
    p[0] + 0.012 * Math.sin(time * 0.5 + i * 1.3),
    p[1] + 0.016 * Math.sin(time * 0.42 + i * 0.9),
    p[2] + 0.05 * Math.sin(time * 0.6 + i * 1.7),
  ]);
  const up = norm(shape.up);
  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const c = pointAt(pts, t);
    const ahead = pointAt(pts, Math.min(1, t + 0.002));
    const behind = pointAt(pts, Math.max(0, t - 0.002));
    const T = norm(sub(ahead, behind));
    const w0 = norm(sub(up, mul(T, dot(up, T))));
    const n0 = norm(cross(T, w0));
    const theta = shape.bank + 0.07 * Math.sin(time * 0.45 + t * 6);
    const w = add(mul(w0, Math.cos(theta)), mul(n0, Math.sin(theta)));
    const n = norm(cross(T, w));
    frames.push({ c, w, n });
  }
  return frames;
}

export type Camera = { cx: number; cy: number; scale: number; focal: number };

export function project(p: Vec, cam: Camera): [number, number] {
  const k = cam.focal / (cam.focal - p[2]);
  return [cam.cx + p[0] * k * cam.scale, cam.cy + p[1] * k * cam.scale];
}

/** One cross-section slice: its depth, and its colours from one edge to the other. */
export type Slice = { i: number; z: number; colours: string[] };
export type Mesh = { ex: Float32Array; ey: Float32Array; fx: Float32Array; fy: Float32Array; count: number; slices: Slice[] };

/**
 * Turn frames into shaded, depth-sorted slices ready to paint. Each slice is a
 * single quad across the band, filled with a gradient of its lit colours, so a
 * whole ribbon is a few hundred draw calls.
 * `reveal` (0 → 1) limits how much of the length is drawn, for the entrance.
 */
export function buildMesh(shape: RibbonShape, frames: Frame[], strips: number, cam: Camera, reveal: number): Mesh {
  const segments = frames.length - 1;
  const count = Math.min(segments, Math.floor(clamp01(reveal) * segments) + 1);
  const hw = shape.halfWidth;
  // The two edges of the band, projected.
  const ex = new Float32Array(count + 1);
  const ey = new Float32Array(count + 1);
  const fx = new Float32Array(count + 1);
  const fy = new Float32Array(count + 1);
  const slices: Slice[] = [];

  for (let i = 0; i <= count; i++) {
    const f = frames[i];
    // Taper the two ends so the band enters and leaves cleanly.
    const t = i / segments;
    const taper = Math.min(1, Math.min(t, 1 - t) * 14 + 0.25);
    const k = hw * taper;
    const a = project([f.c[0] - f.w[0] * k, f.c[1] - f.w[1] * k, f.c[2] - f.w[2] * k], cam);
    const b = project([f.c[0] + f.w[0] * k, f.c[1] + f.w[1] * k, f.c[2] + f.w[2] * k], cam);
    ex[i] = a[0];
    ey[i] = a[1];
    fx[i] = b[0];
    fy[i] = b[1];
    if (i === count) break;

    // Which face we see is decided once per cross-section, so the silhouette
    // stays clean where the band curls through edge-on.
    const facing = dot(f.n, VIEW) >= 0;
    const front = facing !== !!shape.flip;
    const mat = front ? MINT : FOREST;
    const depth = clamp01(0.93 + f.c[2] * 0.14);
    const colours: string[] = [];
    for (let j = 0; j < strips; j++) {
      const u = ((j + 0.5) / strips) * 2 - 1;
      // The cupped surface tilts its normal across the width.
      let n = norm(sub(f.n, mul(f.w, u * shape.cup * 6)));
      if (!facing) n = mul(n, -1);
      const key = dot(n, LIGHT);
      const fill = clamp01(dot(n, FILL)) * 0.38;
      const diffuse = clamp01(key * (front ? 0.5 : 0.62) + (front ? 0.22 : 0.36) + fill);
      const spec = Math.pow(clamp01(dot(n, HALF)), front ? 22 : 14) * (front ? 0.2 : 0.42) + Math.pow(clamp01(dot(n, FILL_HALF)), 20) * (front ? 0.1 : 0.3);
      // Faces turning away from the viewer fall off, which reads as thickness.
      const grazing = Math.pow(1 - clamp01(dot(n, VIEW)), 2.4) * (front ? 0.14 : 0.38);
      const lo = diffuse < 0.5 ? mat.dark : mat.mid;
      const hi = diffuse < 0.5 ? mat.mid : mat.light;
      const m = diffuse < 0.5 ? diffuse / 0.5 : (diffuse - 0.5) / 0.5;
      const shade = depth * (1 - grazing);
      const h = spec * 255;
      const r = Math.min(255, mix(lo[0], hi[0], m) * shade + h * (front ? 1 : 0.55));
      const g = Math.min(255, mix(lo[1], hi[1], m) * shade + h * (front ? 1 : 0.9));
      const b2 = Math.min(255, mix(lo[2], hi[2], m) * shade + h * (front ? 1 : 0.75));
      colours.push(`rgb(${r | 0},${g | 0},${b2 | 0})`);
    }
    slices.push({ i, z: f.c[2] + (front ? 0.0004 : 0), colours });
  }
  slices.sort((p, q) => p.z - q.z);
  return { ex, ey, fx, fy, count, slices };
}

export function paint(ctx: CanvasRenderingContext2D, mesh: Mesh, opts: { shadow?: string; shadowBlur?: number; shadowY?: number } = {}) {
  const { ex, ey, fx, fy, count, slices } = mesh;
  if (!slices.length) return;

  if (opts.shadow) {
    // One soft shadow for the whole silhouette: draw the outline far off-canvas
    // and let only its shadow land in view.
    const OFF = 20000;
    ctx.save();
    ctx.shadowColor = opts.shadow;
    ctx.shadowBlur = opts.shadowBlur ?? 40;
    ctx.shadowOffsetX = OFF;
    ctx.shadowOffsetY = opts.shadowY ?? 30;
    ctx.fillStyle = "#000";
    ctx.beginPath();
    ctx.moveTo(ex[0] - OFF, ey[0]);
    for (let i = 1; i <= count; i++) ctx.lineTo(ex[i] - OFF, ey[i]);
    for (let i = count; i >= 0; i--) ctx.lineTo(fx[i] - OFF, fy[i]);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  for (const s of slices) {
    const a = s.i;
    // Each slice overlaps the next, which hides the seams between them.
    const b = Math.min(count, a + 2);
    const g = ctx.createLinearGradient((ex[a] + ex[b]) / 2, (ey[a] + ey[b]) / 2, (fx[a] + fx[b]) / 2, (fy[a] + fy[b]) / 2);
    const n = s.colours.length;
    for (let j = 0; j < n; j++) g.addColorStop((j + 0.5) / n, s.colours[j]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(ex[a], ey[a]);
    ctx.lineTo(fx[a], fy[a]);
    ctx.lineTo(fx[b], fy[b]);
    ctx.lineTo(ex[b], ey[b]);
    ctx.closePath();
    ctx.fill();
  }
}

/** The hero ribbon: enters top right, sweeps left, curls back twice and leaves at the bottom. */
export const heroRibbon: RibbonShape = {
  points: [
    [1.9, -1.02, -0.12],
    [1.05, -0.94, 0.0],
    [0.22, -0.74, 0.14],
    [-0.24, -0.4, 0.1],
    [0.06, -0.06, -0.06],
    [0.62, 0.06, 0.02],
    [0.95, 0.34, 0.14],
    [0.72, 0.68, 0.06],
    [0.18, 0.86, -0.04],
    [-0.2, 1.18, -0.06],
    [-0.32, 1.6, -0.1],
  ],
  halfWidth: 0.19,
  up: [0.05, 0.8, 0.6],
  bank: 0.12,
  flip: true,
  cup: 0.016,
};
