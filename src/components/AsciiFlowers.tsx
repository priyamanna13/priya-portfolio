import { useEffect, useRef } from "react";

/**
 * ASCII lilies — ported from https://github.com/chernobayv/asciiFlowers
 * (bouquet.js, palette 0: pink lilies, ruscus greenery, baby's breath).
 *
 * The scene is painted with ordinary canvas shapes onto a one-pixel-per-cell
 * offscreen buffer, then each pixel is redrawn as a coloured glyph whose
 * density follows its brightness. Two changes for this page: the buffer is
 * cleared instead of filled black (so the glyphs sit transparently on the
 * paper grid) and the camera is framed to the container rather than the
 * window. The bloom, sway and palettes are the original ones.
 */

const RAMP = " .:-=+*cxoaX#%&@";
const FPS = 30;
const FONT = (size: number) => `bold ${size}px Menlo, Consolas, "DejaVu Sans Mono", monospace`;

/** Tight crop around the finished bouquet, in the scene's own coordinates. */
const CAM = { x: 110, y: 100, w: 780, h: 1010 };

type Palette = {
  petal: string | string[];
  edge: string | null;
  blush: string;
  throat: string;
  vein: string;
  anther: string;
  spots: boolean;
};

/** Pink lilies — saturated rose so the glyphs carry colour on paper. */
const PINK: Palette = {
  petal: ["#d21f6f", "#ee4f8d", "#bb1a5c", "#f2649a", "#d92f78"],
  edge: "#a81450",
  blush: "#c2557c",
  throat: "#b4d24e",
  vein: "rgba(122,16,58,0.62)",
  anther: "#351006",
  spots: true,
};

// ---------- helpers ----------
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const prog = (T: number, start: number, dur: number) => clamp((T - start) / dur, 0, 1);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const smooth = (a: number, b: number, t: number) => {
  const x = clamp((t - a) / (b - a), 0, 1);
  return x * x * (3 - 2 * x);
};
const rad = (d: number) => (d * Math.PI) / 180;

type P = [number, number];
type Bez = [number, number][];

function rgbOf(c: string): number[] {
  if (c[0] === "#") {
    const n = parseInt(c.slice(1), 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
  }
  return (c.match(/\d+/g) ?? []).slice(0, 3).map(Number);
}
function mix(a: string, b: string, t: number) {
  const A = rgbOf(a);
  const B = rgbOf(b);
  return `rgb(${Math.round(lerp(A[0], B[0], t))},${Math.round(lerp(A[1], B[1], t))},${Math.round(
    lerp(A[2], B[2], t),
  )})`;
}

function bez(p: Bez, t: number): P {
  const u = 1 - t;
  return [
    u * u * u * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t * t * t * p[3][0],
    u * u * u * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t * t * t * p[3][1],
  ];
}
function bezAngle(p: Bez, t: number) {
  const a = bez(p, Math.max(0, t - 0.01));
  const b = bez(p, Math.min(1, t + 0.01));
  return Math.atan2(b[1] - a[1], b[0] - a[0]);
}

// Timeline (seconds): stems rise, leaves unfurl, buds swell and blush, then open one by one.
const STEM_START = 0;
const STEM_DUR = 2.6;
const LEAF_START = 1.0;
const BUD_START = 2.2;
const BLUSH_START = 3.6;
const OPEN_START = 5.0;
const OPEN_GAP = 0.85;
const OPEN_DUR = 3.2;
const RUSCUS_START = 0.6;
const GYP_START = 2.4;

type Stem = { pts: Bez; start: number };
type Leaf = {
  stem: Bez;
  t: number;
  side: number;
  len: number;
  w: number;
  spread: number;
  start: number;
  tint: number;
};
type Bud = {
  stem: Bez;
  stemRef: Stem;
  at: number;
  ped: Bez | null;
  dir: number;
  len: number;
  width: number;
  squash: number;
  twist: number;
  droop: number;
  colorIdx: number;
  rnd: number[];
  grow: number;
  maxOpen: number;
  blush: number;
  openAt: number;
};
type Ruscus = {
  pts: Bez;
  leaves: { t: number; side: number; len: number; w: number; tint: number }[];
  start: number;
};
type Gyp = {
  main: Bez;
  segs: { x: number; y: number; x2: number; y2: number; t: number; w: number }[];
  flowers: { x: number; y: number; s: number; t: number; puffs: number }[];
  start: number;
  front: boolean;
};
type Scene = { stems: Stem[]; leaves: Leaf[]; buds: Bud[]; ruscus: Ruscus[]; gyp: Gyp[] };

export default function AsciiFlowers() {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const host = hostRef.current;
    const screen = canvasRef.current;
    if (!host || !screen) return;
    const sctx = screen.getContext("2d") as CanvasRenderingContext2D | null;
    if (!sctx) return;

    const off = document.createElement("canvas");
    const octx = off.getContext("2d", { willReadFrequently: true }) as CanvasRenderingContext2D | null;
    if (!octx) return;

    // Narrowed once so the helpers below close over non-null values.
    const ctx: CanvasRenderingContext2D = sctx;
    const buf: CanvasRenderingContext2D = octx;
    const hostEl: HTMLDivElement = host;
    const canvasEl: HTMLCanvasElement = screen;

    // Gentle breeze: higher points drift further, so the whole bunch bends together.
    let T = 0;
    function sway(x: number, y: number): [number, number] {
      const lift = clamp((1090 - y) / 800, 0, 1);
      return [
        x +
          Math.sin(T * 0.9 + y * 0.006) * 8 * lift +
          Math.sin(T * 0.43 + x * 0.004) * 4 * lift,
        y,
      ];
    }

    // ---------- scene ----------
    function buildScene(): Scene {
      const r = rng(11);
      const S: Scene = { stems: [], leaves: [], buds: [], ruscus: [], gyp: [] };

      // [top x, top y, side pedicels]
      const tops: [number, number, number][] = [
        [310, 470, 2],
        [395, 360, 2],
        [500, 300, 3],
        [600, 350, 2],
        [700, 420, 2],
        [740, 500, 1],
        [350, 560, 1],
        [650, 560, 1],
      ];

      for (const [tx, ty, sides] of tops) {
        const bx = 485 + r() * 30;
        const stem: Bez = [
          [bx, 1090],
          [bx + (tx - bx) * 0.1, 860],
          [lerp(bx, tx, 0.7), ty + 220],
          [tx, ty],
        ];
        const lean = (tx - 500) * 0.1;
        const stemRef: Stem = { pts: stem, start: STEM_START + r() * 0.4 };
        S.stems.push(stemRef);

        // lance-shaped leaves spiral up the middle of each stem
        const n = 5 + Math.floor(r() * 3);
        for (let i = 0; i < n; i++) {
          const t = 0.22 + (i / n) * 0.5 + r() * 0.04;
          const side = i % 2 ? 1 : -1;
          S.leaves.push({
            stem,
            t,
            side,
            len: 85 + r() * 55,
            w: 13 + r() * 6,
            spread: rad(28 + r() * 26),
            start: LEAF_START + t * 1.5 + r() * 0.3,
            tint: r(),
          });
        }

        // buds: one at the tip, the rest on short pedicels branching just below it
        S.buds.push({
          stem,
          stemRef,
          at: 1,
          ped: null,
          dir: rad(-90 + lean + (r() - 0.5) * 10),
          len: 0,
          width: 0,
          squash: 0,
          twist: 0,
          droop: 0,
          colorIdx: 0,
          rnd: [],
          grow: 0,
          maxOpen: 0,
          blush: 0,
          openAt: 0,
        });
        for (let k = 0; k < sides; k++) {
          const side = k % 2 ? 1 : -1;
          const at = 0.82 + r() * 0.12;
          const base = bez(stem, at);
          const ang = rad(-90 + lean + side * (30 + r() * 25));
          const len = 40 + r() * 45;
          const end: P = [base[0] + Math.cos(ang) * len, base[1] + Math.sin(ang) * len];
          const ped: Bez = [
            [base[0], base[1]],
            [lerp(base[0], end[0], 0.3), base[1] - len * 0.35],
            [lerp(base[0], end[0], 0.8), lerp(base[1], end[1], 0.7)],
            end,
          ];
          S.buds.push({
            stem,
            stemRef,
            at,
            ped,
            dir: ang,
            len: 0,
            width: 0,
            squash: 0,
            twist: 0,
            droop: 0,
            colorIdx: 0,
            rnd: [],
            grow: 0,
            maxOpen: 0,
            blush: 0,
            openAt: 0,
          });
        }
      }

      // decide each bud's fate: about half open fully, a few only blush, the rest stay green
      const order = S.buds.map((_, i) => i).sort(() => r() - 0.5);
      order.forEach((idx, rank) => {
        const b = S.buds[idx];
        b.len = 120 + r() * 40;
        b.width = 19 + r() * 5;
        b.squash = 0.6 + r() * 0.25;
        b.twist = (r() - 0.5) * 0.8;
        b.droop = rad((b.dir > rad(-90) ? 1 : -1) * (15 + r() * 20));
        b.colorIdx = rank;
        b.rnd = Array.from({ length: 12 }, r);
        b.grow = BUD_START + r() * 1.2;
        if (rank < 7) {
          b.maxOpen = 1;
          b.blush = 1;
          b.openAt = OPEN_START + rank * OPEN_GAP + r() * 0.3;
        } else if (rank < 11) {
          b.maxOpen = 0.08;
          b.blush = 0.8;
          b.openAt = OPEN_START + 2 + r() * 4;
        } else {
          b.maxOpen = 0;
          b.blush = 0.1 + r() * 0.2;
          b.openAt = Infinity;
          b.len *= 0.75;
        }
      });

      addFillers(S);
      return S;
    }

    // Ruscus and baby's breath fill out the bunch around the lilies.
    function addFillers(S: Scene) {
      const r = rng(29);

      // ruscus: long arching sprigs with glossy leaves alternating up the stem
      const sprig = (base: P, ang: number, len: number, start: number, depth: number) => {
        const end: P = [base[0] + Math.cos(ang) * len, base[1] + Math.sin(ang) * len];
        const bend = (r() - 0.5) * len * 0.3;
        const pts: Bez = [
          [base[0], base[1]],
          [lerp(base[0], end[0], 0.33) + bend, lerp(base[1], end[1], 0.33)],
          [lerp(base[0], end[0], 0.7) + bend * 0.5, lerp(base[1], end[1], 0.7)],
          end,
        ];
        const leaves: Ruscus["leaves"] = [];
        for (let t = 0.2 + r() * 0.08, i = 0; t <= 1; t += 0.075 + r() * 0.035, i++) {
          leaves.push({ t, side: i % 2 ? 1 : -1, len: 34 + r() * 18, w: 10 + r() * 4, tint: r() });
        }
        leaves.push({ t: 1, side: 0, len: 46 + r() * 16, w: 11, tint: r() });
        S.ruscus.push({ pts, leaves, start });
        if (depth > 0) {
          for (let k = 0; k < 2; k++) {
            const t = 0.35 + r() * 0.35;
            const p = bez(pts, t);
            const side = k ? 1 : -1;
            sprig(p, ang + side * rad(25 + r() * 20), len * (0.4 + r() * 0.2), start + t * 1.4, depth - 1);
          }
        }
      };
      // a few sprigs tucked behind the lilies, ending just inside the bouquet's outline
      for (const end of [
        [210, 560],
        [270, 340],
        [420, 215],
        [600, 205],
        [750, 320],
        [810, 560],
      ]) {
        const base: P = [490 + r() * 20, 820 - r() * 40];
        const ang = Math.atan2(end[1] - base[1], end[0] - base[0]);
        sprig(base, ang, Math.hypot(end[0] - base[0], end[1] - base[1]), RUSCUS_START + r() * 0.8, 0);
      }

      // baby's breath: thin stems that fork again and again into clouds of tiny white flowers
      // Keep the white spray at the outer edges of the arrangement so it
      // frames the lilies instead of covering their petals.
      const clouds: [number, number][] = [
        [340, 460],
        [660, 430],
        [280, 610],
        [740, 610],
      ];
      clouds.forEach(([cx, cy], ci) => {
        const base: P = [485 + r() * 30, 1000 + r() * 60];
        const start = GYP_START + ci * 0.12 + r() * 0.4;
        const outward = Math.atan2(cy - 620, cx - 500);
        const segs: Gyp["segs"] = [];
        const flowers: Gyp["flowers"] = [];
        const branch = (x: number, y: number, ang: number, len: number, depth: number, t: number) => {
          const x2 = x + Math.cos(ang) * len;
          const y2 = y + Math.sin(ang) * len;
          segs.push({ x, y, x2, y2, t, w: 1.5 + depth * 0.8 });
          const t2 = t + 0.18;
          if (depth === 0) {
            flowers.push({ x: x2, y: y2, s: 4.5 + r() * 3.5, t: t2 + r() * 0.3, puffs: 2 + Math.floor(r() * 2) });
            return;
          }
          if (depth < 3 && r() < 0.75) flowers.push({ x: x2, y: y2, s: 3.5 + r() * 2.5, t: t2 + r() * 0.3, puffs: 1 });
          const kids = 2 + (r() < 0.45 ? 1 : 0);
          for (let k = 0; k < kids; k++) {
            const spread = rad(lerp(-70, 70, kids === 1 ? 0.5 : k / (kids - 1)) + (r() - 0.5) * 30);
            // children lean back toward upward/outward so the cloud stays rounded
            const target = lerp(ang + spread, outward, 0.25);
            branch(x2, y2, target, len * (0.4 + r() * 0.45), depth - 1, t2);
          }
        };
        const main: Bez = [
          [base[0], base[1]],
          [lerp(base[0], cx, 0.2), lerp(base[1], cy, 0.5)],
          [lerp(base[0], cx, 0.8), cy + 60],
          [cx, cy + 40],
        ];
        branch(cx, cy + 40, outward * 0.5 - Math.PI / 4, 40 + r() * 10, 4, 0.6);
        // Keep the white filler behind the lilies so it frames the bloom
        // instead of washing out the petal shapes.
        S.gyp.push({ main, segs, flowers, start, front: false });
      });
    }

    // ---------- drawing ----------
    function strokeCurve(
      g: CanvasRenderingContext2D,
      pts: Bez,
      from: number,
      upto: number,
      width: number,
      color: string,
    ) {
      if (upto <= from) return;
      const N = 36;
      g.beginPath();
      for (let i = 0; i <= N; i++) {
        const p = bez(pts, lerp(from, upto, i / N));
        const q = sway(p[0], p[1]);
        if (i) g.lineTo(q[0], q[1]);
        else g.moveTo(q[0], q[1]);
      }
      g.lineWidth = width;
      g.strokeStyle = color;
      g.lineCap = "round";
      g.stroke();
    }

    const stemProgress = (st: Stem) => easeInOut(prog(T, st.start, STEM_DUR));

    function drawLeaf(g: CanvasRenderingContext2D, lf: Leaf) {
      const p = easeOut(prog(T, lf.start, 1.4));
      if (!p) return;
      const a = bez(lf.stem, lf.t);
      const [x, y] = sway(a[0], a[1]);
      const ang = bezAngle(lf.stem, lf.t) + lf.side * lf.spread * (0.4 + 0.6 * p);
      const L = lf.len * p;
      const W = lf.w * (0.4 + 0.6 * p);
      g.save();
      g.translate(x, y);
      g.rotate(ang);
      // the tip arches away from the stem
      const bend = lf.side * L * 0.18;
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(L * 0.3, -W, L * 0.7, -W * 0.8 + bend * 0.5, L, bend);
      g.bezierCurveTo(L * 0.7, W * 0.8 + bend * 0.5, L * 0.3, W, 0, 0);
      const grad = g.createLinearGradient(0, 0, L, 0);
      grad.addColorStop(0, "#1f5a17");
      grad.addColorStop(0.5, lf.tint > 0.5 ? "#3f8a28" : "#347a20");
      grad.addColorStop(1, "#6aac38");
      g.fillStyle = grad;
      g.fill();
      g.strokeStyle = "rgba(0,0,0,0.7)";
      g.lineWidth = 6;
      g.stroke();
      g.strokeStyle = "rgba(20,60,15,0.85)";
      g.lineWidth = 5;
      g.beginPath();
      g.moveTo(0, 0);
      g.quadraticCurveTo(L * 0.6, bend * 0.3, L * 0.95, bend * 0.95);
      g.stroke();
      g.restore();
    }

    // One tepal along +x. Closed, six of these overlap into the club-shaped bud;
    // open, they fan out and their tips curl back.
    function tepal(
      g: CanvasRenderingContext2D,
      L: number,
      W: number,
      color: string,
      edge: string,
      throat: string,
      vein: string,
      open: number,
      curl: number,
      spots: boolean,
      rnd: number[],
    ) {
      const rc = smooth(0.45, 1, open);
      const tipX = L * (1 - 0.12 * rc);
      const tipY = curl * W * 1.6 * rc;
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(L * 0.3, -W * 0.85, L * 0.72, -W * 1.05 + tipY * 0.3, tipX, tipY);
      g.bezierCurveTo(L * 0.72, W * 1.05 + tipY * 0.3, L * 0.3, W * 0.85, 0, 0);
      const grad = g.createLinearGradient(0, 0, L, 0);
      grad.addColorStop(0, throat);
      grad.addColorStop(lerp(0.45, 0.22, open), color);
      grad.addColorStop(1, edge);
      g.fillStyle = grad;
      g.fill();
      // Thick enough to survive the low-resolution ASCII sampling, so each
      // tepal keeps a visible contour inside the bloom.
      g.strokeStyle = "rgba(82,8,40,0.75)";
      g.lineWidth = 7;
      g.stroke();
      // seam on the bud, nectar groove on the open tepal
      g.strokeStyle = open > 0.2 ? vein : "rgba(30,54,12,0.7)";
      g.lineWidth = 9;
      g.beginPath();
      g.moveTo(L * 0.05, 0);
      g.quadraticCurveTo(L * 0.6, tipY * 0.2, tipX * 0.94, tipY * 0.9);
      g.stroke();
      if (spots && open > 0.6) {
        g.fillStyle = `rgba(110,15,40,${(open - 0.6) * 2})`;
        for (let i = 0; i < 4; i++) {
          g.beginPath();
          g.arc(L * (0.18 + rnd[i] * 0.22), (rnd[i + 4] - 0.5) * W * 0.8, 3.5, 0, Math.PI * 2);
          g.fill();
        }
      }
    }

    function budState(b: Bud) {
      const grow = easeOut(prog(T, b.grow, 2.2));
      const blush = smooth(0, 1, prog(T, BLUSH_START + (b.grow - BUD_START), 2.5)) * b.blush;
      const open = easeInOut(prog(T, b.openAt, OPEN_DUR)) * b.maxOpen;
      return { grow, blush, open };
    }

    function drawBud(g: CanvasRenderingContext2D, b: Bud, pal: Palette) {
      const sp = stemProgress(b.stemRef);
      if (b.ped) {
        if (sp < b.at) return;
        const pp = easeOut(prog(T, b.stemRef.start + STEM_DUR * b.at, 1.0));
        strokeCurve(g, b.ped, 0, pp, 5, "#4a8626");
        if (pp < 0.6) return;
      } else if (sp < 0.98) {
        return;
      }
      const { grow, blush, open } = budState(b);
      if (!grow) return;

      const base = b.ped ? b.ped[3] : bez(b.stem, 1);
      const [x, y] = sway(base[0], base[1]);
      const petal = Array.isArray(pal.petal) ? pal.petal[b.colorIdx % pal.petal.length] : pal.petal;
      const edge = pal.edge || mix(petal, "#ffffff", 0.25);

      // bud colour: green → dusty pink as it matures → petal colour as it opens
      const budCol = mix("#9cc63e", pal.blush, blush);
      const color = mix(budCol, petal, smooth(0.05, 0.45, open));
      const edgeCol = mix(mix("#b4d860", pal.blush, blush), edge, smooth(0.05, 0.45, open));
      const throat = mix("#8fbf3a", pal.throat, open);

      const L = b.len * (0.3 + 0.7 * grow) * (1 + 0.3 * open);
      const W = b.width * (0.6 + 0.4 * grow) * (1 + 1.4 * open);

      g.save();
      g.translate(x, y);
      g.rotate(b.dir + b.droop * open);
      g.scale(1, lerp(1, b.squash, open));
      // short green receptacle where the bud meets the pedicel
      g.fillStyle = "#4a8626";
      g.beginPath();
      g.ellipse(0, 0, 9, 7, 0, 0, Math.PI * 2);
      g.fill();
      g.rotate(b.twist * open);
      // back three tepals first, then the front three
      for (const k of [3, 1, -1, 2, -2, 0]) {
        g.save();
        g.rotate(rad(k * 60) * open);
        const wob = 1 + (b.rnd[(k + 3) % 12] - 0.5) * 0.12 * open;
        tepal(
          g,
          L * wob,
          W,
          color,
          edgeCol,
          throat,
          pal.vein,
          open,
          k === 0 ? 0.3 : Math.sign(k) || 1,
          pal.spots,
          b.rnd,
        );
        g.restore();
      }
      // stamens and pistil reach out once the tepals have parted
      const st = smooth(0.55, 1, open);
      if (st > 0) {
        for (let i = 0; i < 6; i++) {
          const a = rad(-28 + i * 11);
          const l = L * 0.72 * st * (0.92 + b.rnd[i] * 0.16);
          g.strokeStyle = "#e6cb74";
          g.lineWidth = 3;
          g.beginPath();
          g.moveTo(0, 0);
          g.quadraticCurveTo(l * 0.5, a * l * 0.3, Math.cos(a) * l, Math.sin(a) * l);
          g.stroke();
          g.fillStyle = pal.anther;
          g.beginPath();
          g.ellipse(Math.cos(a) * l, Math.sin(a) * l, 11, 4.5, a + Math.PI / 2, 0, Math.PI * 2);
          g.fill();
        }
        const pl = L * 0.82 * st;
        g.strokeStyle = "#cfd878";
        g.lineWidth = 4;
        g.beginPath();
        g.moveTo(0, 0);
        g.lineTo(pl, 0);
        g.stroke();
        g.fillStyle = "#86a83c";
        g.beginPath();
        g.arc(pl, 0, 7, 0, Math.PI * 2);
        g.fill();
      }
      g.restore();
    }

    function leafShape(g: CanvasRenderingContext2D, L: number, W: number, bend: number) {
      g.beginPath();
      g.moveTo(0, 0);
      g.bezierCurveTo(L * 0.25, -W, L * 0.7, -W * 0.8 + bend * 0.5, L, bend);
      g.bezierCurveTo(L * 0.7, W * 0.8 + bend * 0.5, L * 0.25, W, 0, 0);
    }

    function drawRuscus(g: CanvasRenderingContext2D, S: Scene) {
      for (const sp of S.ruscus) {
        const p = easeOut(prog(T, sp.start, 2.2));
        if (!p) continue;
        strokeCurve(g, sp.pts, 0, p, 4, "#3f6a26");
        for (const lf of sp.leaves) {
          const lp = easeOut(prog(p, lf.t - 0.04, 0.22));
          if (!lp) continue;
          const a = bez(sp.pts, lf.t);
          const [x, y] = sway(a[0], a[1]);
          g.save();
          g.translate(x, y);
          g.rotate(bezAngle(sp.pts, lf.t) + lf.side * rad(38));
          const L = lf.len * lp;
          const W = lf.w * lp;
          leafShape(g, L, W, lf.side * L * 0.08);
          const grad = g.createLinearGradient(0, -W, L, W);
          grad.addColorStop(0, lf.tint > 0.5 ? "#285a22" : "#205024");
          grad.addColorStop(0.55, lf.tint > 0.5 ? "#4a8f34" : "#3e7d2c");
          grad.addColorStop(1, "#2c6329");
          g.fillStyle = grad;
          g.fill();
          g.strokeStyle = "rgba(0,0,0,0.7)";
          g.lineWidth = 5;
          g.stroke();
          g.strokeStyle = "rgba(150,190,110,0.5)";
          g.lineWidth = 2;
          g.beginPath();
          g.moveTo(0, 0);
          g.lineTo(L * 0.85, lf.side * L * 0.06);
          g.stroke();
          g.restore();
        }
      }
    }

    function drawGyp(g: CanvasRenderingContext2D, S: Scene, front: boolean) {
      for (const c of S.gyp) {
        if (c.front !== front) continue;
        const p = prog(T, c.start, 3.2);
        if (!p) continue;
        strokeCurve(g, c.main, 0, easeOut(Math.min(1, p * 3)), 3, "#597a38");
        const local = p * 3.2 - 0.6; // seconds since the branching began
        g.strokeStyle = "#5f7d40";
        for (const sg of c.segs) {
          const k = clamp((local - sg.t) / 0.25, 0, 1);
          if (!k) continue;
          const [x, y] = sway(sg.x, sg.y);
          const [x2, y2] = sway(sg.x2, sg.y2);
          g.lineWidth = sg.w;
          g.beginPath();
          g.moveTo(x, y);
          g.lineTo(lerp(x, x2, k), lerp(y, y2, k));
          g.stroke();
        }
        for (const f of c.flowers) {
          const k = easeOut(clamp((local - f.t) / 0.5, 0, 1));
          if (!k) continue;
          const [x, y] = sway(f.x, f.y);
          const tw = 0.88 + 0.12 * Math.sin(T * 2.5 + f.x * 0.3);
          g.fillStyle = `rgba(252,228,236,${tw})`;
          for (let i = 0; i < f.puffs; i++) {
            g.beginPath();
            g.arc(x + (i - (f.puffs - 1) / 2) * f.s * 0.9, y - (i % 2) * f.s * 0.6, f.s * k, 0, Math.PI * 2);
            g.fill();
          }
        }
      }
    }

    function drawScene(g: CanvasRenderingContext2D, S: Scene, pal: Palette) {
      drawRuscus(g, S);
      drawGyp(g, S, false);
      for (const st of S.stems) strokeCurve(g, st.pts, 0, stemProgress(st), 9, "#4a8a24");
      for (const lf of S.leaves) drawLeaf(g, lf);
      // closed buds behind, then open flowers in the order they opened
      const sorted = S.buds
        .slice()
        .sort((a, b) => budState(a).open - budState(b).open || a.openAt - b.openAt || 0);
      for (const b of sorted) drawBud(g, b, pal);
      drawGyp(g, S, true);
    }

    // ---------- ascii renderer ----------
    let cols = 0;
    let rows = 0;
    let cellW = 0;
    let cellH = 0;
    let dpr = 1;
    let cssW = 1;
    let cssH = 1;

    const styleCache = new Map<number, string>();
    function style(r: number, g: number, b: number) {
      const key = (r << 16) | (g << 8) | b;
      let s = styleCache.get(key);
      if (!s) {
        // Glyphs are sparse, so pastel pixels read as white on paper. Push
        // chromatic pixels away from their own luminance to keep the lilies
        // pink and the foliage green; near-neutral highlights stay neutral.
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        const boost = 1.6;
        const rr = clamp(Math.round(lum + (r - lum) * boost), 0, 255);
        const gg = clamp(Math.round(lum + (g - lum) * boost), 0, 255);
        const bb = clamp(Math.round(lum + (b - lum) * boost), 0, 255);
        s = `rgb(${rr},${gg},${bb})`;
        styleCache.set(key, s);
      }
      return s;
    }

    function resize() {
      cssW = Math.max(1, hostEl.clientWidth);
      cssH = Math.max(1, hostEl.clientHeight);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      const fontSize = clamp(Math.floor(Math.min(cssW / 92, cssH / 96)), 5, 13);
      canvasEl.width = Math.floor(cssW * dpr);
      canvasEl.height = Math.floor(cssH * dpr);
      // the font is set after sizing: changing the canvas size resets the context
      ctx.font = FONT(fontSize);
      cellW = ctx.measureText("M").width || fontSize * 0.6;
      cellH = fontSize;
      cols = Math.ceil(cssW / cellW);
      rows = Math.ceil(cssH / cellH);
      off.width = cols;
      off.height = rows;
    }

    function render(S: Scene, pal: Palette) {
      // paint the scene into the low-res buffer, correcting for tall character cells
      const aspect = cellH / cellW;
      const sx = Math.min(cols / CAM.w, (rows * aspect) / CAM.h) * 0.98;
      buf.setTransform(1, 0, 0, 1, 0, 0);
      buf.clearRect(0, 0, cols, rows);
      buf.setTransform(
        sx,
        0,
        0,
        sx / aspect,
        (cols - CAM.w * sx) / 2 - CAM.x * sx,
        (rows - (CAM.h * sx) / aspect) / 2 - CAM.y * (sx / aspect),
      );

      drawScene(buf, S, pal);

      const data = buf.getImageData(0, 0, cols, rows).data;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, cssW, cssH);
      // The original lays a blurred copy under the glyphs for a CRT bloom on
      // black. On the light grid that reads as fog, so the glyphs stand alone.

      ctx.textBaseline = "top";
      const n = RAMP.length - 1;
      const flick = Math.floor(T * 8);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const i = (y * cols + x) * 4;
          const a = data[i + 3] / 255;
          if (a < 0.06) continue;
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          // alpha-weighted brightness: the buffer is transparent, not black
          const m = Math.max(r, g, b) * a;
          if (m < 14) continue;
          const v = m / 255;
          // a little shimmer so the glyphs feel alive
          const h = ((x * 73856093) ^ (y * 19349663) ^ (flick * 83492791)) >>> 0;
          const j = h % 7 === 0 ? (h & 8 ? 1 : -1) : 0;
          // On paper, dark ink has to be dense to read as a line (sparse dark
          // glyphs would simply disappear into the page). Contours and stamens
          // use a dense glyph; everything else follows its brightness.
          const edgeInk = a > 0.7 && v < 0.32;
          const idx = clamp(
            Math.round((edgeInk ? 0.58 : Math.pow(v, 0.7)) * n) + j,
            1,
            n,
          );
          const k = Math.min(1.25, (40 + 215 * v) / m);
          ctx.fillStyle = style(
            Math.min(255, (r * k) | 0) & 0xf8,
            Math.min(255, (g * k) | 0) & 0xf8,
            Math.min(255, (b * k) | 0) & 0xf8,
          );
          ctx.fillText(RAMP[idx], x * cellW, y * cellH);
        }
      }
    }

    // ---------- loop ----------
    const scene = buildScene();
    const started = performance.now();
    let last = 0;
    let raf = 0;

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      if (now - last < 1000 / FPS) return;
      last = now;
      T = (now - started) / 1000;
      render(scene, PINK);
    }

    const observer = new ResizeObserver(() => resize());
    observer.observe(hostEl);
    resize();
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label="Animated bouquet of pink lilies drawn in coloured ASCII"
      className="h-full w-full"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="block h-full w-full" />
    </div>
  );
}
