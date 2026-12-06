// Our own flat 2D cartoon cast (riflemen, officer, townsfolk, kid, parent) + 2D effects, drawn on a canvas.
// Construction v2 (characters.md, our own cast): superellipse heads (pointed crown 1.75 / full jaw 2.3, chin taper,
// seeded side bulge + tilt), bean torsos, single-stroke limbs with ink-dot hands, a thick-thin plum outline weighted
// away from the light, soft painted crescents, deadpan lidded eyes, no blush, no catchlights.
// Design space 600 x 1000 units (soles at y = 975); the canvas transform scales it.
export const INK = "#241726";
export const SKIN = "#ffe2c2";
const WHITE = "#ffffff";
const MOUTH = "#5a1e28";
const TONGUE = "#e86e78";
type C3 = [number, number, number];
const SH_SKIN: C3 = [0.96, 0.86, 0.84]; // measured shadow/lit ratio on skin heads
const SH_CLOTH: C3 = [0.64, 0.66, 0.74]; // torsos: lit side -> far side ~0.65
const SH_FELT: C3 = [0.62, 0.62, 0.7];

export type Build = "adult" | "stout" | "kid" | "teen";
export type Outfit = {
  jacket: string; pants: string; boots: string; hat?: string | null; belt?: string | null; buttons?: string; rifle?: boolean;
  sash?: string; sword?: boolean; moustache?: string; skin?: string; head?: number; cap?: string; hair?: string; dress?: string;
  build?: Build;
};
type P2 = [number, number];

const rad = (d: number) => (d * Math.PI) / 180;
const clamp = (x: number, a: number, b: number) => Math.max(a, Math.min(b, x));
export const mul = (c: string, m: C3) => {
  const n = parseInt(c.slice(1), 16);
  const ch = (v: number, k: number) => Math.min(255, Math.round(v * k)).toString(16).padStart(2, "0");
  return `#${ch((n >> 16) & 255, m[0])}${ch((n >> 8) & 255, m[1])}${ch(n & 255, m[2])}`;
};
export const shade = (c: string, k: number) => mul(c, [k, k, k]);
export const mix = (a: string, b: string, t: number) => {
  const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16);
  const ch = (s: number) => Math.round(((A >> s) & 255) * (1 - t) + ((B >> s) & 255) * t).toString(16).padStart(2, "0");
  return `#${ch(16)}${ch(8)}${ch(0)}`;
};
/** deterministic per-character random in [0, 1) */
const rnd = (seed: number, k: number) => { const x = Math.sin(seed * 127.1 + k * 311.7) * 43758.5453; return x - Math.floor(x); };
const rotPts = (pts: P2[], a: number, cx: number, cy: number): P2[] =>
  pts.map(([x, y]) => [cx + (x - cx) * Math.cos(a) - (y - cy) * Math.sin(a), cy + (x - cx) * Math.sin(a) + (y - cy) * Math.cos(a)]);
const rotAbout = (q: P2, a: number, c: P2): P2 => rotPts([q], a, c[0], c[1])[0];
const lerp2 = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
/** smooth curve from a through (near) k to b, as a polyline */
const curve = (a: P2, k: P2, b: P2, n = 10): P2[] => {
  const c: P2 = [2 * k[0] - (a[0] + b[0]) / 2, 2 * k[1] - (a[1] + b[1]) / 2], out: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const t = i / n, s = 1 - t;
    out.push([s * s * a[0] + 2 * s * t * c[0] + t * t * b[0], s * s * a[1] + 2 * s * t * c[1] + t * t * b[1]]);
  }
  return out;
};

export const RIFLEMAN: Outfit = { jacket: "#357650", pants: "#3d4440", boots: INK, hat: "shako", belt: "#f1efe6", buttons: "#d9dde0", rifle: true };
export const OFFICER: Outfit = { ...RIFLEMAN, hat: "shako_tall", buttons: "#e8c45a", sash: "#c0353a", sword: true, moustache: "#4a3020", rifle: false, belt: null, build: "stout" };
export const KID: Outfit = { jacket: "#f08a2c", pants: "#3b5b9a", boots: "#f4f1ea", hat: "cap", cap: "#e2453c", build: "kid" };
export const PARENT: Outfit = { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a" };
export const SKINS = [SKIN, "#f5c9a0", "#ecd0b6", "#c99067"];

export const soldier = (v = 0, extra: Partial<Outfit> = {}): Outfit => {
  const o: Outfit = { ...RIFLEMAN, skin: SKINS[v % 4] };
  if (v % 4 === 1) o.moustache = "#4a3426";
  if (v % 4 === 3) o.moustache = "#2a201a";
  return { ...o, ...extra };
};

export const townsfolk = (v = 0): Outfit => {
  const coats = ["#3f6fb5", "#8c3b4a", "#5d7a3a", "#b5653f", "#2f5f6a", "#7b5ac9"];
  const o: Outfit = { jacket: coats[v % 6], pants: "#3b3f52", boots: "#4a3426", skin: SKINS[v % 4] };
  return v % 2 ? { ...o, hat: "bonnet", dress: ["#d9a441", "#c25a7a", "#5a8fc2"][v % 3] } : { ...o, hat: "tophat" };
};

export class Pen {
  g: CanvasRenderingContext2D;
  ol = 12;
  /** [angle, cx, cy] rotation about (cx, cy), optional post-translation [.., dx, dy] */
  rot: number[] | null = null;
  constructor(g: CanvasRenderingContext2D) { this.g = g; }
  P(x: number, y: number): P2 {
    if (!this.rot) return [x, y];
    const r = this.rot, a = r[0], cx = r[1], cy = r[2], dx = r.length > 3 ? r[3] : 0, dy = r.length > 4 ? r[4] : 0, c = Math.cos(a), s = Math.sin(a);
    return [cx + (x - cx) * c - (y - cy) * s + dx, cy + (x - cx) * s + (y - cy) * c + dy];
  }
  path(pts: P2[], close: boolean) {
    const g = this.g;
    g.beginPath();
    pts.forEach((p, i) => { const [x, y] = this.P(p[0], p[1]); if (i) g.lineTo(x, y); else g.moveTo(x, y); });
    if (close) g.closePath();
  }
  /** filled shape with an ink outline; fill=null draws the outline only */
  poly(pts: P2[], fill: string | null, ol?: number) {
    const g = this.g, w = ol ?? this.ol;
    this.path(pts, true);
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (w) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
  }
  ell(cx: number, cy: number, rx: number, ry: number, fill: string | null, ol?: number, a0 = 0, a1 = 360, rot = 0) {
    this.poly(ellPts(cx, cy, rx, ry, a0, a1, rot), fill, ol);
  }
  /** thick round-capped limb with an ink rim (effects, rope) */
  line(pts: P2[], fill: string, w: number, ink = true) {
    const g = this.g;
    g.lineCap = "round"; g.lineJoin = "round";
    if (ink) { this.path(pts, false); g.strokeStyle = INK; g.lineWidth = w + 2 * this.ol * 0.9; g.stroke(); }
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
  }
  stroke(pts: P2[], w: number, fill = INK) {
    const g = this.g;
    g.lineCap = "round"; g.lineJoin = "round";
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
  }
  arc(cx: number, cy: number, rx: number, ry: number, a0: number, a1: number, w: number, fill = INK) {
    const pts: P2[] = [];
    for (let i = 0; i <= 24; i++) pts.push([cx + rx * Math.cos(rad(a0 + ((a1 - a0) * i) / 24)), cy + ry * Math.sin(rad(a0 + ((a1 - a0) * i) / 24))]);
    this.stroke(pts, w, fill);
  }
  dot(cx: number, cy: number, r: number, fill = INK) {
    const [x, y] = this.P(cx, cy);
    this.g.beginPath(); this.g.arc(x, y, r, 0, Math.PI * 2); this.g.fillStyle = fill; this.g.fill();
  }
  /** draw with a closed shape as clip */
  clip(pts: P2[], fn: () => void) { const g = this.g; g.save(); this.path(pts, true); g.clip(); fn(); g.restore(); }
  /** flat fill + soft crescent on the side away from the light (light = canvas angle the light comes FROM).
   *  Radial ramp centred `shift` R toward the light: flat out to ~0.6 R on the far side, full shadow by ~0.8 R. */
  shadedFill(pts: P2[], base: string, shadow: string, light: number, R: number, shift = 0.45, r0 = 1.05, r1 = 1.25) {
    const g = this.g, n = pts.length;
    let cx = 0, cy = 0;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; }
    const [gx, gy] = this.P(cx + Math.cos(light) * shift * R, cy + Math.sin(light) * shift * R);
    const gr = g.createRadialGradient(gx, gy, 0, gx, gy, r1 * R);
    gr.addColorStop(0, base); gr.addColorStop(r0 / r1, base); gr.addColorStop(1, shadow);
    this.path(pts, true); g.fillStyle = gr; g.fill();
  }
  /** broad gradient across a shape along the light: lit edge = base, far edge = shadow (torsos, coats) */
  gradFill(pts: P2[], base: string, shadow: string, light: number, flat = 0.22) {
    const g = this.g, dx = Math.cos(light), dy = Math.sin(light), n = pts.length;
    let cx = 0, cy = 0, lo = Infinity, hi = -Infinity;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; const d = x * dx + y * dy; lo = Math.min(lo, d); hi = Math.max(hi, d); }
    const dc = cx * dx + cy * dy;
    const [ax, ay] = this.P(cx + dx * (hi - dc), cy + dy * (hi - dc)), [bx, by] = this.P(cx + dx * (lo - dc), cy + dy * (lo - dc));
    const gr = g.createLinearGradient(ax, ay, bx, by);
    gr.addColorStop(0, base); gr.addColorStop(flat, base); gr.addColorStop(1, shadow);
    this.path(pts, true); g.fillStyle = gr; g.fill();
  }
  /** thick-thin ink ring: w(θ) = w0 (1 + k cos(θ − thick)), θ from the contour centroid (canvas angles) */
  inkRing(pts: P2[], w0: number, thick: number, k = 0.45, col = INK) {
    const n = pts.length;
    let cx = 0, cy = 0;
    for (const [x, y] of pts) { cx += x / n; cy += y / n; }
    const out: P2[] = [], inn: P2[] = [];
    pts.forEach((q, i) => {
      const a = pts[(i + n - 1) % n], b = pts[(i + 1) % n];
      let nx = b[1] - a[1], ny = a[0] - b[0]; // outward normal for clockwise-on-screen contours
      const l = Math.hypot(nx, ny) || 1; nx /= l; ny /= l;
      const h = 0.5 * w0 * (1 + k * Math.cos(Math.atan2(q[1] - cy, q[0] - cx) - thick));
      out.push([q[0] + nx * h, q[1] + ny * h]); inn.push([q[0] - nx * h, q[1] - ny * h]);
    });
    const g = this.g;
    const trace = (r: P2[]) => { r.forEach(([x0, y0], i) => { const [x, y] = this.P(x0, y0); if (i) g.lineTo(x, y); else g.moveTo(x, y); }); g.closePath(); };
    g.beginPath(); trace(out); trace(inn.reverse());
    g.fillStyle = col; g.fill("evenodd");
  }
  /** flat strap with a thin ink rim (cross belts, sash, rifle, handles) */
  band(pts: P2[], fill: string, w: number, rim: number, cap: CanvasLineCap = "butt") {
    const g = this.g; g.lineCap = cap; g.lineJoin = "round";
    this.path(pts, false); g.strokeStyle = INK; g.lineWidth = w + 2 * rim; g.stroke();
    this.path(pts, false); g.strokeStyle = fill; g.lineWidth = w; g.stroke();
    g.lineCap = "round";
  }
}

const ellPts = (cx: number, cy: number, rx: number, ry: number, a0 = 0, a1 = 360, rot = 0, n = 48): P2[] => {
  const r = rad(rot), pts: P2[] = [];
  for (let i = 0; i <= n; i++) {
    const a = rad(a0 + ((a1 - a0) * i) / n), x = rx * Math.cos(a), y = ry * Math.sin(a);
    pts.push([cx + x * Math.cos(r) - y * Math.sin(r), cy + x * Math.sin(r) + y * Math.cos(r)]);
  }
  return pts;
};

const rrect = (x0: number, y0: number, x1: number, y1: number, r: number, n = 8): P2[] => {
  const pts: P2[] = [];
  for (const [cx, cy, a] of [[x1 - r, y0 + r, -90], [x1 - r, y1 - r, 0], [x0 + r, y1 - r, 90], [x0 + r, y0 + r, 180]])
    for (let i = 0; i <= n; i++) pts.push([cx + r * Math.cos(rad(a + (90 * i) / n)), cy + r * Math.sin(rad(a + (90 * i) / n))]);
  return pts;
};

/** tapered stroke, thick end at a: brows, moustache halves */
const taper = (p: Pen, a: P2, b: P2, wa: number, wb: number, col = INK) => {
  const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
  p.poly([[a[0] + nx * wa / 2, a[1] + ny * wa / 2], [b[0] + nx * wb / 2, b[1] + ny * wb / 2],
    [b[0] - nx * wb / 2, b[1] - ny * wb / 2], [a[0] - nx * wa / 2, a[1] - ny * wa / 2]], col, 0);
  p.dot(a[0], a[1], wa / 2, col); p.dot(b[0], b[1], wb / 2, col);
};

// ---------------- contours ----------------
export type Blob = { a: number; b: number; nTop: number; nBot: number; egg: number; asym: number; rot: number; noise: number; seed: number };

/** superellipse "bean": separate crown / jaw exponents, egg taper (neg = narrower chin), one-side bulge, soft noise.
 *  Points run right -> down -> left -> up (clockwise on screen). */
export const blobPts = (cx: number, cy: number, B: Blob, n = 72): P2[] => {
  const ph = [rnd(B.seed, 11), rnd(B.seed, 12), rnd(B.seed, 13)].map((v) => v * Math.PI * 2);
  const pts: P2[] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2, c = Math.cos(t), s = Math.sin(t), e = 2 / (s < 0 ? B.nTop : B.nBot);
    let X = Math.sign(c) * Math.abs(c) ** e;
    const Y = Math.sign(s) * Math.abs(s) ** e;
    X *= (1 + B.egg * Y) * (1 + B.asym * Math.sign(X));
    const r = 1 + B.noise * (Math.cos(2 * t + ph[0]) + 0.7 * Math.cos(3 * t + ph[1]) + 0.5 * Math.cos(4 * t + ph[2]));
    const x = B.a * X * r, y = B.b * Y * r;
    pts.push([cx + x * Math.cos(B.rot) - y * Math.sin(B.rot), cy + x * Math.sin(B.rot) + y * Math.cos(B.rot)]);
  }
  return pts;
};

/** measured head: H/W 0.94, slightly pointed crown (1.75), fuller jaw (2.3), chin taper -0.12, 8 % bulge to the facing side */
export const headBlob = (seed: number, a = 118, facing = 0): Blob => ({
  a, b: a * (0.94 + 0.08 * (rnd(seed, 1) - 0.5)),
  nTop: 1.75 + 0.3 * (rnd(seed, 2) - 0.5), nBot: 2.3 + 0.3 * (rnd(seed, 3) - 0.5),
  egg: -0.12 + 0.06 * (rnd(seed, 4) - 0.5),
  asym: (0.06 + 0.04 * rnd(seed, 5)) * (facing || (rnd(seed, 6) < 0.5 ? -1 : 1)),
  rot: rad(8 * (rnd(seed, 7) - 0.5)), noise: 0.008, seed,
});

/** thickest outline direction: away from the light, pulled toward the ground (64 deg measured for upper-left light) */
export const thickAngle = (light: number) => Math.atan2(-Math.sin(light) + 0.8, -Math.cos(light));
const DEF_LIGHT = rad(-120);

// ---------------- faces ----------------
export type Expr = "neutral" | "stern" | "grin" | "laugh" | "whistle" | "nervous" | "shock" | "relief" | "relief_open" | "dazed"
  | "pained" | "smile" | "smile_closed" | "lick";
type EyeK = "dot" | "small" | "lid" | "slit" | "happy" | "dash" | "squeeze" | "shock" | "shockHalf" | "spiral";
export type MouthK = "dash" | "frown" | "smirk" | "smile" | "smileWide" | "grin" | "laugh" | "o" | "O" | "wave" | "teeth" | "lick";
/** eyes [back, front], brows [inner, outer] offsets in u (+ = down), mouth kind */
const FACE: Record<Expr, { eye: [EyeK, EyeK]; brow: [number, number]; mouth: MouthK }> = {
  neutral: { eye: ["lid", "lid"], brow: [0, -1], mouth: "dash" },
  stern: { eye: ["lid", "lid"], brow: [3, -2], mouth: "frown" },
  grin: { eye: ["happy", "happy"], brow: [-3, -3], mouth: "grin" },
  laugh: { eye: ["squeeze", "squeeze"], brow: [-4, -4], mouth: "laugh" },
  whistle: { eye: ["dash", "dash"], brow: [-2, -4], mouth: "o" },
  nervous: { eye: ["small", "small"], brow: [-3, 2], mouth: "wave" },
  shock: { eye: ["shock", "shock"], brow: [-7, -6], mouth: "O" },
  relief: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "smileWide" },
  relief_open: { eye: ["happy", "happy"], brow: [-2, 1], mouth: "grin" },
  dazed: { eye: ["spiral", "spiral"], brow: [-3, 2], mouth: "wave" },
  pained: { eye: ["squeeze", "lid"], brow: [-3, 2], mouth: "teeth" },
  smile: { eye: ["dot", "dot"], brow: [0, -1], mouth: "smirk" },
  smile_closed: { eye: ["happy", "happy"], brow: [0, -1], mouth: "smile" },
  lick: { eye: ["dot", "dot"], brow: [0, -1], mouth: "lick" },
};
const halfLid = (k: EyeK): EyeK => (k === "dot" || k === "small" ? "lid" : k === "lid" ? "slit" : k === "shock" ? "shockHalf" : k);
const eyeKind = (k: EyeK, lid: number): EyeK =>
  lid >= 1 && k !== "happy" && k !== "squeeze" && k !== "spiral" ? "dash" : lid > 0 ? halfLid(k) : k;
const lidOf = (b: boolean | number | undefined) => (b === true ? 1 : Number(b) || 0);

const eye = (p: Pen, kind: EyeK, x: number, ey: number, u: number, side: number, look: number, skin: string) => {
  const lx = x + look * 3 * u, lw = 3.8 * u;
  switch (kind) {
    case "dot": p.ell(lx, ey, 3.8 * u, 5.5 * u, INK, 0); break;
    case "small": p.ell(lx, ey, 3 * u, 4.4 * u, INK, 0); break;
    case "lid": p.ell(lx, ey - u, 7 * u, 6 * u, INK, 0, 0, 180); p.stroke([[x - 9 * u, ey - u], [x + 9 * u, ey - u]], lw); break;
    case "slit": p.ell(lx, ey, 7 * u, 2.6 * u, INK, 0, 0, 180); p.stroke([[x - 9 * u, ey], [x + 9 * u, ey]], lw); break;
    case "happy": p.arc(x, ey + 3 * u, 8 * u, 6 * u, 200, 340, lw); break;
    case "dash": p.stroke([[x - 8.5 * u, ey], [x + 8.5 * u, ey]], lw); break;
    case "squeeze": p.stroke([[x + 6 * u * side, ey - 5 * u], [x - 6 * u * side, ey], [x + 6 * u * side, ey + 5 * u]], lw); break;
    case "shock": case "shockHalf":
      p.ell(x, ey, 11 * u, 11 * u, WHITE, 2.6 * u); p.dot(lx - side * 1.5 * u, ey + 1.5 * u, 3 * u);
      if (kind === "shockHalf") { p.ell(x, ey, 11 * u, 11 * u, skin, 0, 180, 360); p.stroke([[x - 11 * u, ey], [x + 11 * u, ey]], 2.6 * u); }
      break;
    default: {
      const s: P2[] = [];
      for (let t = 1; t < 15; t++) s.push([x + Math.cos(t * 0.9) * t * 0.55 * u, ey + Math.sin(t * 0.9) * t * 0.55 * u]);
      p.stroke(s, 2.4 * u);
    }
  }
};

/** open "D" mouth with a white teeth band (+ tongue) */
const dmouth = (p: Pen, mx: number, y: number, rx: number, ry: number, u: number, tongue = false) => {
  p.ell(mx, y, rx, ry, MOUTH, 0, 0, 180);
  p.clip([[mx - rx, y], [mx + rx, y], [mx + rx, y + 3 * u], [mx - rx, y + 3 * u]], () => p.ell(mx, y, rx, ry, WHITE, 0, 0, 180));
  if (tongue) p.ell(mx + 2 * u, y + 0.62 * ry, 0.4 * rx, 0.28 * ry, TONGUE, 0);
  p.ell(mx, y, rx, ry, null, 3 * u, 0, 180);
};

const mouth = (p: Pen, kind: MouthK, mx: number, my: number, u: number, k = 1) => {
  const mw = 4 * u;
  switch (kind) {
    case "dash": p.stroke([[mx - 5.5 * u * k, my], [mx + 5.5 * u * k, my - 0.8 * u]], mw); break;
    case "frown": p.arc(mx, my + 3 * u, 6.5 * u * k, 3.5 * u, 200, 340, mw); break;
    case "smirk": p.arc(mx + u, my - 3 * u, 7 * u * k, 4 * u, 10, 150, mw); break;
    case "smile": p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw); break;
    case "smileWide": p.arc(mx, my - 4 * u, 11 * u * k, 6 * u, 15, 165, mw); break;
    case "grin": dmouth(p, mx, my - u, 12 * u * k, 8 * u, u); break;
    case "laugh": dmouth(p, mx, my, 16 * u * k, 11 * u, u, true); break;
    case "o": p.ell(mx + 4 * u, my, 3.5 * u, 4 * u, MOUTH, 2.8 * u); break;
    case "O": p.ell(mx, my + 2 * u, 9 * u * k, 11 * u, MOUTH, 3.2 * u); break;
    case "wave": { const s: P2[] = []; for (let i = 0; i <= 12; i++) s.push([mx - 9 * u * k + i * 1.5 * u * k, my + 1.5 * u * Math.sin(i * 1.3)]); p.stroke(s, 3 * u); break; }
    case "teeth":
      p.poly([[mx - 12 * u * k, my - 4 * u], [mx + 12 * u * k, my - 4 * u], [mx + 11 * u * k, my + 4 * u], [mx - 11 * u * k, my + 4 * u]], WHITE, 3 * u);
      for (const j of [-1, 0, 1]) p.stroke([[mx + j * 6 * u * k, my - 4 * u], [mx + j * 6 * u * k, my + 4 * u]], 1.5 * u);
      break;
    case "lick": p.arc(mx, my - 3 * u, 8 * u * k, 4.5 * u, 20, 160, mw); p.ell(mx + 6 * u * k, my + 3 * u, 3.6 * u, 4.6 * u, TONGUE, 2.4 * u); break;
  }
};

/** face v2 (front / 3-4). u = 1 % of the head path width W. Eyes 26u apart on the centre line, brows 20u up, mouth 20u
 *  down, everything slid toward the facing side. No blush, no catchlights. */
const faceFront = (p: Pen, cx: number, cy: number, W: number, expr: Expr, facing: number, look: number, lid: number, brim: boolean,
  skin: string, moustache?: string, stout = false, mo?: MouthK) => {
  const u = W / 100, F = FACE[expr], fx = cx + 7 * u * facing;
  const ex = (F.eye[0] === "shock" ? 12 : 13) * u, ey = cy;
  for (const side of [-1, 1]) {
    const x = fx + side * ex;
    const kind = eyeKind(F.eye[(facing ? side === facing : side > 0) ? 1 : 0], lid);
    eye(p, kind, x, ey, u, side, look, skin);
    const [dI, dO] = F.brow, by = ey - (brim ? 17 : 20) * u;
    if (kind === "shock" || kind === "shockHalf") p.arc(x, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
    else taper(p, [x - side * 8.5 * u, by + dI * u], [x + side * 8.5 * u, by + dO * u], 5 * u, 2.5 * u);
  }
  const mx = cx + 8 * u * facing, my = cy + 20 * u;
  mouth(p, mo ?? F.mouth, mx, my, u);
  if (moustache) for (const s of [-1, 1])
    taper(p, [mx + s * 1.5 * u, cy + 12.5 * u], [mx + s * (stout ? 19 : 15) * u, cy + (stout ? 10.5 : 15) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
  if (expr === "nervous") p.ell(cx + 40 * u * (facing || 1), cy - 22 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};

/** profile face (facing screen-right): one eye, brow, nose tick, mouth near the front edge; no skin bump nose, no ear */
const faceSide = (p: Pen, hx: number, hy: number, W: number, expr: Expr, lid: number, brim: boolean, skin: string, moustache?: string, stout = false) => {
  const u = W / 100, F = FACE[expr], ex = hx + 27 * u, ey = hy;
  const kind = eyeKind(F.eye[1], lid);
  eye(p, kind, ex, ey, u, 1, 0.6, skin);
  const by = ey - (brim ? 17 : 20) * u, [dI, dO] = F.brow;
  if (kind === "shock" || kind === "shockHalf") p.arc(ex, by - 6 * u, 9 * u, 3 * u, 200, 340, 4 * u);
  else taper(p, [ex + 8 * u, by + dI * u], [ex - 7 * u, by - u + dO * u], 5 * u, 2.5 * u);
  p.stroke([[hx + 44 * u, hy + 4 * u], [hx + 47.5 * u, hy + 9 * u], [hx + 43 * u, hy + 10 * u]], 3 * u);
  mouth(p, F.mouth, hx + 33 * u, hy + 21 * u, u, 0.62);
  if (moustache) taper(p, [hx + 41 * u, hy + 13.5 * u], [hx + 25 * u, hy + (stout ? 11.5 : 16) * u], stout ? 5.5 * u : 4.5 * u, 1.6 * u, moustache);
  if (expr === "nervous") p.ell(hx - 30 * u, hy - 24 * u, 3 * u, 5 * u, "#9fd4ff", 2 * u);
};

// ---------------- hats ----------------
const BONNET = "#e9cf8f", BONNET_BRIM = "#d6b46a";
/** parts of a hat that sit behind the head (bonnet) */
const hatBehind = (p: Pen, o: Outfit, H: Blob, cx: number, hc: number, light: number, thick: number, ow: number, side: boolean) => {
  if (o.hat !== "bonnet") return;
  const bb = blobPts(cx - (side ? 12 : 0) * (H.a / 50), hc - 0.07 * 2 * H.b, { ...H, a: H.a * 1.17, b: H.b * 1.13, asym: 0, egg: 0.04, seed: H.seed + 3 });
  p.shadedFill(bb, BONNET, mul(BONNET, SH_CLOTH), light, H.a * 1.17);
  p.inkRing(bb, ow * 0.85, thick);
};

const hatOn = (p: Pen, o: Outfit, hp: P2[], H: Blob, cx: number, hc: number, light: number, seed: number, facing: number, side: boolean) => {
  const W = 2 * H.a, HH = 2 * H.b, u = W / 100, crown = hc - H.b, ow = 0.85 * 5 * u;
  const a = H.rot + rad(4 * (rnd(seed, 20) - 0.5)); // tilt with the head, +-2 deg extra
  const R = (pts: P2[]) => rotPts(pts, a, cx, hc);
  const sag = (yb: number, wb: number): P2[] => {
    const base: P2[] = [];
    for (let i = 0; i <= 12; i++) { const t = i / 12; base.push([cx + wb * (2 * t - 1), yb + 3 * u * (1 - (2 * t - 1) ** 2)]); }
    return base;
  };
  if (o.hat === "shako" || o.hat === "shako_tall") {
    const tall = o.hat === "shako_tall", yb = crown + 0.25 * HH, ht = (tall ? 0.66 : 0.56) * HH, wb = 46 * u, wt = 52 * u;
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, "#3a3d47", "#24262d", light, wt, 0.4);
    if (tall) p.clip(body, () => p.band(R([[cx - wt - 5 * u, yb - ht + 0.07 * HH], [cx + wt + 5 * u, yb - ht + 0.07 * HH]]), "#e8c45a", 0.06 * HH, 1.5 * u));
    p.poly(body, null, ow);
    const deg = (a * 180) / Math.PI;
    if (side) {
      p.poly(R([[cx + 36 * u, yb - 1 * u], [cx + 60 * u, yb + 8 * u], [cx + 34 * u, yb + 6 * u]]), "#16171b", 2.5 * u);
      const [tx, ty] = R([[cx + 24 * u, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u);
    } else {
      const [px, py] = R([[cx + 3 * u * facing, yb + 3 * u]])[0];
      p.ell(px, py, 34 * u, 0.045 * HH, "#16171b", 2.5 * u, 0, 180, deg); // peak
      const [bx, by] = R([[cx, yb - 0.45 * ht]])[0];
      p.ell(bx, by, 7 * u, 6 * u, tall ? "#e8c45a" : "#c9ccd2", 2 * u, 0, 360, deg); // badge plate
      p.arc(bx, by, 3.5 * u, 2.8 * u, 200, 500, 1.6 * u);
      const [tx, ty] = R([[cx, yb - ht - 6 * u]])[0];
      p.ell(tx, ty, 7 * u, 7 * u, "#2b7a4b", 2.5 * u); // green tuft
    }
  } else if (o.hat === "cap" || o.hat === "hair") {
    const cut = crown + (o.hat === "cap" ? 0.3 : 0.42) * HH;
    const keep = (x: number, y: number) => y < cut || (side && o.hat === "hair" && x < cx - 6 * u && y < hc + 0.42 * H.b);
    // start the arc at the first kept point after a dropped one, so the kept run is contiguous and the cut closes it
    const n = hp.length, startIdx = Math.max(0, hp.findIndex(([x, y], i) => keep(x, y) && !keep(hp[(i + n - 1) % n][0], hp[(i + n - 1) % n][1])));
    const arc = [...hp.slice(startIdx), ...hp.slice(0, startIdx)].filter(([x, y]) => keep(x, y))
      .map(([x, y]) => [cx + (x - cx) * 1.03, hc + (y - hc) * 1.03] as P2);
    if (arc.length < 3) return;
    if (o.hat === "hair") { // scalloped lower edge
      const [x0, y0] = arc[arc.length - 1], [x1, y1] = arc[0];
      for (let i = 1; i < 6; i++) arc.push([x0 + ((x1 - x0) * i) / 6, y0 + ((y1 - y0) * i) / 6 + (i % 2 ? 4 * u : 0)]);
    }
    const col = o.hat === "cap" ? o.cap! : o.hair!;
    p.shadedFill(arc, col, mul(col, SH_FELT), light, H.a, 0.35);
    p.poly(arc, null, ow);
    if (o.hat === "hair") {
      const s = side ? -1 : facing || 1;
      p.stroke([[cx + s * 10 * u, cut - 30 * u], [cx + s * 2 * u, cut - 12 * u]], 1.2 * u);
    }
    if (o.hat === "cap") {
      const deg = (a * 180) / Math.PI;
      if (side) p.poly(R([[cx + 40 * u, cut - 2 * u], [cx + 74 * u, cut + 4 * u], [cx + 40 * u, cut + 6 * u]]), shade(col, 0.8), ow);
      else {
        const s = facing || (rnd(seed, 21) < 0.5 ? -1 : 1), [px, py] = R([[cx + s * 4 * u, cut + 1.5 * u]])[0];
        p.ell(px, py, 32 * u, 0.06 * HH, shade(col, 0.8), ow, 0, 180, deg);
      }
    }
  } else if (o.hat === "tophat") {
    const yb = crown + 0.22 * HH, ht = 0.8 * HH, wb = 0.31 * W, wt = 0.33 * W, col = "#2e2a36";
    const body = R([...sag(yb, wb).reverse(), [cx - wt, yb - ht], [cx + wt, yb - ht]]);
    p.shadedFill(body, col, mul(col, SH_FELT), light, wt, 0.4);
    p.clip(body, () => p.band(R([[cx - wt - 4 * u, yb - 0.13 * HH], [cx + wt + 4 * u, yb - 0.13 * HH]]), shade(o.jacket, 0.9), 0.14 * HH, 0.8 * u));
    p.poly(body, null, ow);
    const [bx, by] = R([[cx, yb + 1 * u]])[0];
    p.ell(bx, by, 0.45 * W, 0.05 * HH, "#1d1b22", ow, 0, 360, (a * 180) / Math.PI);
  } else if (o.hat === "bonnet") {
    const [bx, by] = R([[cx + (side ? 6 * u : 0), crown + 0.16 * HH]])[0];
    p.arc(bx, by, 0.5 * W, 0.2 * HH, 200, 340, 7 * u, BONNET_BRIM);
    p.arc(bx, by, 0.5 * W + 3.5 * u, 0.2 * HH + 3.5 * u, 200, 340, 1.2 * u);
    const cy = hc + H.b * 0.98;
    p.stroke([[cx - 14 * u, cy - 4 * u], [cx, cy + 2 * u], [cx + 14 * u, cy - 4 * u]], 2 * u, BONNET_BRIM);
  }
};

// ---------------- bodies ----------------
export type Arms = [P2[], P2[]];
/** held prop; for the hammer the number is the strike 0 (raised) .. 1 (struck) */
export type Prop = null | "icecream" | "phone" | "box" | "torch" | "bag" | "pistol" | "shako" | ["hammer", number];

export const BUILD: Record<Build, { a: number; torso: number; legs: number; tw: number }> = {
  adult: { a: 118, torso: 1.1, legs: 1.4, tw: 0.8 },
  stout: { a: 118, torso: 1.15, legs: 1.32, tw: 0.92 },
  kid: { a: 112, torso: 0.85, legs: 1.0, tw: 0.72 },
  teen: { a: 114, torso: 0.98, legs: 1.22, tw: 0.74 },
};

export type FrontOpts = {
  phase?: number; expr?: Expr; mode?: "march" | "stroll" | "stand" | "sit" | "fall"; look?: number; blink?: boolean | number; lift?: number;
  prop?: Prop; tilt?: number; headTilt?: number; wave?: number;
  /** canvas angle the key light comes FROM (painted crescent + thick outline side) */
  light?: number; facing?: -1 | 0 | 1; seed?: number;
  /** lip-flap override: draw this mouth instead of the expression's own (ALTIN TOP) */
  mouth?: MouthK;
};

const footStroke = (p: Pen, a: P2, b: P2, w: number, col: string) => {
  if (col !== INK) p.stroke([a, b], w + 3, INK);
  p.stroke([a, b], w, col);
};

export const bodyFront = (p: Pen, o: Outfit, opts: FrontOpts) => {
  const { phase = 0, expr = "neutral", mode = "march", look = 0, blink = false, lift = 60, prop = null, tilt = 0, headTilt = 0, wave,
    light = DEF_LIGHT, facing = 0, seed = 1 } = opts;
  const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
  const H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975;
  // body bob 5 % (march) / 3 % (stroll) of the height, lowest at contact (phase 0 and 0.5)
  const bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0;
  const torsoBot = mode === "sit" ? sole - 0.2 * HH : sole - Bd.legs * HH + bob;
  const chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hipY = torsoBot - 0.12 * HH;
  const thick = thickAngle(light), ow = 5 * u;
  const legCol = mix(o.pants, INK, 0.55), armCol = mix(o.jacket, INK, 0.5), footCol = o.boots;
  const legW = 5.8 * u, footW = 7.5 * u;
  // ---- legs + feet (not rotated) ----
  p.rot = null;
  if (mode === "sit") {
    for (const side of [-1, 1]) {
      const h: P2 = [300 + side * 15 * u, hipY], k: P2 = [300 + side * 36 * u, hipY + 0.2 * HH], f: P2 = [300 + side * 44 * u, sole - 8 * u];
      p.stroke(curve(h, k, f), legW, legCol);
      footStroke(p, [f[0] - side * 2 * u, f[1]], [f[0] + side * 12 * u, f[1] - 5 * u], footW, footCol);
    }
  } else if (mode === "fall") {
    const legs: [P2, P2, P2][] = [
      [[300 - 15 * u, hipY], [300 - 46 * u, hipY + 0.5 * HH], [300 - 70 * u, hipY + 0.72 * HH]],
      [[300 + 15 * u, hipY], [300 + 50 * u, hipY + 0.45 * HH], [300 + 76 * u, hipY + 0.22 * HH]],
    ];
    legs.forEach(([h, k, f], i) => {
      p.stroke(curve(h, k, f), legW, legCol);
      footStroke(p, f, [f[0] + (i ? 14 : -14) * u, f[1] + (i ? -6 : 4) * u], footW, footCol);
    });
  } else if (o.dress) {
    for (const side of [-1, 1]) {
      const fx = 300 + side * 12 * u, fy = sole - 4 * u;
      p.stroke([[fx, sole - 0.4 * HH], [fx + side * u, fy]], legW, legCol);
      footStroke(p, [fx - side * 3 * u, fy], [fx + side * 12 * u, fy + u], footW, footCol);
    }
  } else {
    const L = mode === "march" ? lift * 1.25 : mode === "stroll" ? lift * 0.55 : 0;
    for (const [side, ph] of [[-1, 0], [1, 0.5]] as const) {
      const up = Math.max(0, Math.sin(two * (phase + ph))) * L;
      const hx = 300 + side * 15 * u, fx = 300 + side * 22 * u, fy = sole - 4 * u - up;
      const k: P2 = [(hx + fx) / 2 + side * (1.5 * u + up * 0.16), (hipY + fy) / 2 - up * 0.08];
      p.stroke(curve([hx, hipY], k, [fx, fy]), legW, legCol);
      footStroke(p, [fx - side * 3 * u, fy], [fx + side * 13 * u, fy + 0.5 * u], footW, footCol);
    }
  }
  // ---- upper body: rotates about the hips (tilt + a small weight-shift sway on every step) ----
  const sway = mode === "march" ? 1.6 * Math.sin(two * phase) : mode === "stroll" ? 1.0 * Math.sin(two * phase) : 0;
  const A = tilt + sway;
  p.rot = A ? [rad(A), 300, hipY] : null;
  const dress = !!o.dress && mode !== "sit" && mode !== "fall";
  const T: Blob = { a: ((Bd.tw / 2) * W) / 1.06, b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.6, egg: o.build === "stout" ? 0.17 : 0.12,
    asym: 0.04 * facing, rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = 300 + 3 * u * facing, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const sh = (side: number): P2 => [tcx + side * 0.85 * T.a, chin + 0.12 * HH];
  const hang = (side: number, fwd: number): [P2, P2, P2] => {
    const S = sh(side), ex = tcx + side * (1.12 * T.a + 4 * u);
    const hx = ex + side * 3 * u - side * 6 * u * Math.max(0, fwd) + side * 4 * u * Math.max(0, -fwd);
    return [S, [ex, S[1] + 0.48 * HH], [hx, chin + 1.04 * HH - Math.abs(fwd) * 9 * u]];
  };
  const sw = mode === "march" || mode === "stroll" ? Math.sin(two * phase) : 0;
  // rifle at the order: butt by the right hip, held by the hanging right hand, muzzle past the crown
  const R0: P2 = [300 + 47 * u, torsoBot + 0.12 * HH], R1: P2 = [300 + 64 * u, crown - 0.32 * HH];
  const rifle = !!o.rifle && (mode === "march" || mode === "stand" || mode === "stroll");
  type Arm = { pts: [P2, P2, P2]; front: boolean };
  const arms: Arm[] = [];
  if (mode === "sit") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.1 * T.a + 6 * u), sh(side)[1] + 0.4 * HH], [tcx + side * (1.2 * T.a + 10 * u), torsoBot + 0.04 * HH]], front: false });
  else if (mode === "fall") for (const side of [-1, 1]) arms.push({ pts: [sh(side), [tcx + side * (1.15 * T.a + 12 * u), sh(side)[1] - 0.25 * HH], [tcx + side * (1.3 * T.a + 24 * u), sh(side)[1] - 0.68 * HH]], front: false });
  else {
    arms.push({ pts: prop === "shako" ? hang(-1, 0) : hang(-1, -sw), front: false });
    if (rifle) {
      const G = lerp2(R0, R1, 0.1);
      arms.push({ pts: [sh(1), [tcx + 1.12 * T.a + 5 * u, sh(1)[1] + 0.45 * HH], G], front: false });
    } else if (wave !== undefined) {
      const S = sh(1);
      arms.push({ pts: [S, [tcx + 1.1 * T.a + 10 * u + 3 * u * wave, S[1] - 0.22 * HH], [tcx + 1.18 * T.a + 16 * u + 12 * u * wave, S[1] - 0.6 * HH]], front: false });
    } else if (prop === "icecream" || prop === "phone" || prop === "box" || prop === "torch" || prop === "bag" || prop === "pistol") {
      const S = sh(1);
      arms.push({ pts: [S, [tcx + 1.05 * T.a + 4 * u, S[1] + 0.45 * HH], [tcx + 0.5 * T.a, S[1] + 0.4 * HH]], front: true });
    } else if (Array.isArray(prop)) {
      const S = sh(1), k = clamp(prop[1], 0, 1);
      const E = lerp2([tcx + 1.1 * T.a + 10 * u, S[1] - 0.15 * HH], [tcx + 1.2 * T.a + 10 * u, S[1] + 0.3 * HH], k);
      const Hd = lerp2([tcx + 1.15 * T.a + 14 * u, S[1] - 0.55 * HH], [tcx + 1.45 * T.a + 22 * u, S[1] + 0.35 * HH], k);
      arms.push({ pts: [S, E, Hd], front: true });
    } else arms.push({ pts: hang(1, sw), front: false });
  }
  const drawArm = (a: Arm) => { p.stroke(curve(a.pts[0], a.pts[1], a.pts[2]), 5.2 * u, armCol); p.dot(a.pts[2][0], a.pts[2][1], 5.5 * u); };
  // behind the body: rifle, sword, arms
  if (rifle) {
    p.band([R0, R1], "#7a4b2a", 5 * u, 1.5 * u, "round");
    p.band([lerp2(R0, R1, 0.6), R1], "#8d949c", 2.4 * u, 1.2 * u, "round");
  }
  if (o.sword && mode !== "sit") {
    const s0: P2 = [tcx - 0.75 * T.a, torsoBot - 0.2 * HH];
    p.band([s0, [s0[0] - Math.sin(rad(25)) * 0.8 * HH, s0[1] + Math.cos(rad(25)) * 0.8 * HH]], "#c9ccd2", 3 * u, 1.2 * u, "round");
  }
  for (const a of arms) if (!a.front) drawArm(a);
  // torso / dress: shaded fill -> clothing clipped to it -> thick-thin ink ring
  if (dress) {
    const D: Blob = { a: 0.5 * W * 0.98, b: 0.5 * ((sole - 0.35 * HH) - (chin - 0.2 * HH)), nTop: 2.0, nBot: 3.0, egg: 0.35, asym: 0.03 * facing, rot: 0, noise: 0.006, seed: seed + 9 };
    const dp = blobPts(300, sole - 0.35 * HH - D.b, D);
    p.gradFill(dp, o.dress!, mul(o.dress!, SH_CLOTH), light);
    p.inkRing(dp, ow, thick);
    const Sw: Blob = { a: 0.37 * W, b: 0.3 * HH, nTop: 2.2, nBot: 2.4, egg: 0.1, asym: 0, rot: 0, noise: 0.006, seed: seed + 8 };
    const sp = blobPts(300, chin + 0.12 * HH, Sw);
    p.gradFill(sp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.inkRing(sp, ow * 0.9, thick);
  } else {
    p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
    p.clip(tp, () => {
      if (o.belt) {
        for (const s of [-1, 1]) p.band([[tcx - s * 0.75 * T.a, chin - 0.05 * HH], [tcx + s * 0.8 * T.a, torsoBot - 0.1 * HH]], o.belt!, 5.5 * u, 1.8 * u);
        const xc = tcx + 0.025 * T.a, yc = chin - 0.05 * HH + (torsoBot - 0.1 * HH - (chin - 0.05 * HH)) * (0.75 / 1.55);
        p.poly([[xc - 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc - 3.5 * u], [xc + 3.5 * u, yc + 3.5 * u], [xc - 3.5 * u, yc + 3.5 * u]], "#d9dde0", 1.5 * u);
      }
      if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
      for (let i = 0; i < 4; i++) {
        const y = chin + 0.12 * HH + i * 0.2 * HH;
        if (o.sash && Math.abs(y - (torsoBot - 0.32 * HH)) < 0.08 * HH) continue;
        if (o.buttons === "none") continue;
        p.dot(tcx + 2 * u * facing, y, 2.2 * u + 0.8 * u, INK); p.dot(tcx + 2 * u * facing, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7));
      }
    });
    if (o.sash) { const s = facing || 1; p.poly([[tcx + s * 0.55 * T.a, torsoBot - 0.3 * HH], [tcx + s * 0.75 * T.a, torsoBot + 0.05 * HH], [tcx + s * 0.45 * T.a, torsoBot + 0.02 * HH]], o.sash, 1.6 * u); }
    p.inkRing(tp, ow, thick);
  }
  // in front of the body: hands holding props
  for (const a of arms) if (a.front) {
    drawArm(a);
    const [hx, hy] = a.pts[2];
    if (prop === "phone") {
      p.poly([[hx - 9 * u, hy - 26 * u], [hx + 9 * u, hy - 26 * u], [hx + 9 * u, hy + 4 * u], [hx - 9 * u, hy + 4 * u]], "#1d2130", 2.2 * u);
      p.poly([[hx - 6 * u, hy - 23 * u], [hx + 6 * u, hy - 23 * u], [hx + 6 * u, hy - 2 * u], [hx - 6 * u, hy - 2 * u]], "#bfe3ff", 0);
      p.dot(hx, hy, 5.5 * u);
    } else if (prop === "pistol") {   // a black pistol in profile, held level, barrel toward the viewer's left
      p.poly([[hx - 46 * u, hy - 18 * u], [hx + 14 * u, hy - 18 * u], [hx + 14 * u, hy - 3 * u], [hx - 46 * u, hy - 3 * u]], "#6a717e", 2.4 * u);
      p.poly([[hx - 2 * u, hy - 4 * u], [hx + 14 * u, hy - 4 * u], [hx + 18 * u, hy + 24 * u], [hx + 4 * u, hy + 24 * u]], "#6a717e", 2.4 * u);
      p.band([[hx - 2 * u, hy - 3 * u], [hx - 12 * u, hy + 8 * u], [hx - 1 * u, hy + 9 * u]], "#6a717e", 2.2 * u, 0.8 * u, "round");
      p.band([[hx - 40 * u, hy - 15 * u], [hx + 8 * u, hy - 15 * u]], "#b4bcc8", 1.6 * u, 0, "round");
      p.ell(hx - 46 * u, hy - 10.5 * u, 2.2 * u, 4.5 * u, "#000000", 0);
      p.dot(hx + 8 * u, hy + 8 * u, 6.5 * u);
    } else if (prop === "bag") {   // the white antidote case held against the chest, green cross
      p.band([[hx - 16 * u, hy - 30 * u], [hx - 16 * u, hy - 40 * u], [hx + 16 * u, hy - 40 * u], [hx + 16 * u, hy - 30 * u]], "#5a6470", 3.5 * u, 1.2 * u, "round");
      p.poly([[hx - 36 * u, hy - 30 * u], [hx + 36 * u, hy - 30 * u], [hx + 36 * u, hy + 14 * u], [hx - 36 * u, hy + 14 * u]], "#e9edf0", 2.6 * u);
      p.poly([[hx - 4 * u, hy - 20 * u], [hx + 4 * u, hy - 20 * u], [hx + 4 * u, hy - 12 * u], [hx + 12 * u, hy - 12 * u], [hx + 12 * u, hy - 4 * u], [hx + 4 * u, hy - 4 * u], [hx + 4 * u, hy + 4 * u], [hx - 4 * u, hy + 4 * u], [hx - 4 * u, hy - 4 * u], [hx - 12 * u, hy - 4 * u], [hx - 12 * u, hy - 12 * u], [hx - 4 * u, hy - 12 * u]], "#2fbf6a", 0);
      p.dot(hx, hy + 8 * u, 5.5 * u);
    } else if (prop === "torch") {   // a black flashlight held out, lens toward the viewer
      p.poly([[hx - 8 * u, hy - 6 * u], [hx + 8 * u, hy - 6 * u], [hx + 10 * u, hy + 22 * u], [hx - 10 * u, hy + 22 * u]], "#22252c", 2.2 * u);
      p.ell(hx, hy - 8 * u, 13 * u, 10 * u, "#2c3038", 2.4 * u); p.ell(hx, hy - 8 * u, 9 * u, 7 * u, "#fff6d8", 0);
      p.dot(hx, hy + 6 * u, 5.5 * u);
    } else if (prop === "box") {   // a small white medicine box with a blue band, held in front
      p.poly([[hx - 20 * u, hy - 30 * u], [hx + 20 * u, hy - 30 * u], [hx + 20 * u, hy + 6 * u], [hx - 20 * u, hy + 6 * u]], "#f4f6f8", 2.4 * u);
      p.poly([[hx - 20 * u, hy - 18 * u], [hx + 20 * u, hy - 18 * u], [hx + 20 * u, hy - 9 * u], [hx - 20 * u, hy - 9 * u]], "#3a6fc4", 0);
      p.dot(hx, hy, 5.5 * u);
    } else if (prop === "icecream") {
      p.poly([[hx - 8 * u, hy - 12 * u], [hx + 8 * u, hy - 12 * u], [hx, hy + 7 * u]], "#e0a35a", 1.8 * u);
      p.ell(hx, hy - 19 * u, 11 * u, 10 * u, "#f7c6d9", 2.2 * u);
      p.dot(hx, hy, 5.5 * u);
    } else if (Array.isArray(prop)) {
      const ang = rad(-70 + 105 * clamp(prop[1], 0, 1));
      const Rh = (pts: P2[]) => rotPts(pts, ang, hx, hy);
      p.band(Rh([[hx, hy + 12 * u], [hx, hy - 44 * u]]), "#8a5a34", 5 * u, 1.5 * u, "round");
      p.poly(Rh([[hx - 12 * u, hy - 58 * u], [hx + 20 * u, hy - 58 * u], [hx + 20 * u, hy - 42 * u], [hx - 12 * u, hy - 42 * u]]), "#7d848c", 2.2 * u);
      p.dot(hx, hy, 5.5 * u);
    }
  }
  if (prop === "shako") { // carried by the left hand
    const [hx, hy] = arms[0].pts[2];
    p.poly([[hx - 14 * u, hy + 3 * u], [hx + 14 * u, hy + 3 * u], [hx + 16 * u, hy + 30 * u], [hx - 16 * u, hy + 30 * u]], "#3a3d47", 2.2 * u);
    p.ell(hx, hy + 31 * u, 3.5 * u, 3.5 * u, "#2b7a4b", 1.5 * u);
    p.dot(hx, hy, 5.5 * u);
  }
  // ---- head: rotates with the body, plus its own tilt about the chin ----
  const Ah = A + headTilt, [cpx, cpy] = rotAbout([300, chin], rad(A), [300, hipY]);
  p.rot = Ah ? [rad(Ah), 300, chin, cpx - 300, cpy - chin] : null;
  hatBehind(p, o, H, 300, hc, light, thick, ow, false);
  const hp = blobPts(300, hc, H);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  hatOn(p, o, hp, H, 300, hc, light, seed, facing, false);
  const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
  faceFront(p, 300, hc, W, expr, facing, look, lid, brim, skin, o.moustache, o.build === "stout", opts.mouth);
  p.rot = null;
};

export type SideOpts = {
  phase?: number; expr?: Expr; mode?: "march" | "stand" | "swing" | "push"; blink?: boolean | number; stomp?: number; pose?: number;
  /** step length as a multiple of 0.8 m (370 units): matches 1.6 m/s at 2 steps/s; scale by the view's foreshortening */
  stride?: number; light?: number; seed?: number;
  /** push mode: where the hands land at pose 1, in final canvas units (e.g. the swing kid's back) */
  hand?: [number, number];
};

/** two-bone leg, knee bending forward (+x) */
const ik = (hip: P2, ank: P2, l1: number, l2: number): P2 => {
  const dx = ank[0] - hip[0], dy = ank[1] - hip[1], d = clamp(Math.hypot(dx, dy), 1, l1 + l2 - 0.01);
  const A = Math.acos(clamp((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1)), k = Math.atan2(dy, dx) - A;
  return [hip[0] + l1 * Math.cos(k), hip[1] + l1 * Math.sin(k)];
};

/** hip height of the seated kid in `swing` mode (design units); swingKid seats the torso bottom on the plank */
const SWING_HIP = 733;

/** side view facing screen-right; march footfalls land at phase 0 (near foot) and 0.5 (far foot), like the front view.
 *  The stance foot is planted: it slides back at exactly the walking speed while the hip rises and falls over it. */
export const bodySide = (p: Pen, o: Outfit, opts: SideOpts) => {
  const { phase = 0, expr = "neutral", mode = "march", blink = false, stomp = 1, pose = 0, stride = 1, light = DEF_LIGHT, seed = 1 } = opts;
  const Bd = BUILD[o.build ?? "adult"], skin = o.skin ?? SKIN, two = Math.PI * 2, lid = lidOf(blink);
  const H: Blob = { ...headBlob(seed, Bd.a, 1), asym: 0.12, rot: rad(3 + 3 * (rnd(seed, 7) - 0.5)) };
  const W = 2 * H.a, HH = 2 * H.b, u = W / 100, sole = 975, ankY = sole - 4 * u;
  const thick = thickAngle(light), ow = 5 * u;
  const legLen = (Bd.legs + 0.12) * HH - 4 * u, l1 = legLen / 2, l2 = legLen / 2;
  const nearCol = mix(o.pants, INK, 0.55), farCol = mix(o.pants, INK, 0.75), footCol = o.boots;
  type LegS = { ank: P2; pitch: number; near: boolean };
  const legs: LegS[] = [];
  let hipY = ankY - legLen * 0.995, lean = 0, nearFwd = 0;
  if (mode === "march") {
    const S = 370 * stride, liftH = Math.max(22, 40 + 70 * (stomp - 1));
    const st = (ph: number) => {
      const c = (((phase + ph) % 1) + 1) % 1;
      if (c < 0.5) { const s = c / 0.5; return { x: S / 2 - S * s, h: 0, stance: true, s }; }
      const s = (c - 0.5) / 0.5; // swing: cycloid in world space, so the foot leaves and lands at zero ground speed
      return { x: -S / 2 + S * s - (S / Math.PI) * Math.sin(2 * Math.PI * s), h: liftH * Math.sin(Math.PI * s), stance: false, s };
    };
    const nL = st(0), fL = st(0.5), stance = nL.stance ? nL : fL;
    const Leff = legLen * (1 - 0.035 * Math.sin(Math.PI * stance.s));
    hipY = ankY - Math.sqrt(Math.max(1, Leff * Leff - stance.x * stance.x));
    for (const [L, near] of [[fL, false], [nL, true]] as const)
      legs.push({ ank: [300 + L.x, ankY - L.h], pitch: L.stance ? 0 : rad(35 * Math.sin(Math.PI * L.s) * (1 - 1.6 * L.s)), near });
    lean = 4 + 3 * Math.cos(2 * two * phase); // 7 deg at contact, 1 deg at passing
    nearFwd = nL.x / (S / 2);
  } else if (mode === "push") {
    hipY = ankY - 0.87 * legLen;
    legs.push({ ank: [300 - 0.5 * legLen, ankY], pitch: rad(-8), near: false }, { ank: [300 + 0.32 * legLen, ankY], pitch: 0, near: true });
    lean = 14 * pose;
  } else if (mode === "swing") {
    hipY = SWING_HIP;
    const a = rad(60 * pose);
    for (const [dx, near] of [[-6, false], [0, true]] as const) {
      const knee: P2 = [300 + l1 * 0.98 + dx * u, hipY + 6 * u];
      legs.push({ ank: [knee[0] + l2 * Math.sin(a), knee[1] + l2 * Math.cos(a)], pitch: -a * 0.5, near });
    }
  } else {
    legs.push({ ank: [300 - 4 * u, ankY], pitch: 0, near: false }, { ank: [300 + 4 * u, ankY], pitch: 0, near: true });
  }
  const torsoBot = hipY + 0.12 * HH, chin = torsoBot - Bd.torso * HH, hc = chin - H.b, crown = hc - H.b, hip: P2 = [300, hipY];
  p.rot = null;
  for (const L of legs) {
    const knee = mode === "swing" ? ([300 + l1 * 0.98 + (L.near ? 0 : -6 * u), hipY + 6 * u] as P2) : ik(hip, L.ank, l1, l2);
    const hp0: P2 = [300 + (L.near ? 0 : -5 * u), hipY];
    p.stroke([hp0, knee, L.ank], 5.8 * u, L.near ? nearCol : farCol);
    const c = Math.cos(L.pitch), s = Math.sin(L.pitch);
    footStroke(p, [L.ank[0] - 3 * u * c, L.ank[1] - 3 * u * s], [L.ank[0] + 13 * u * c, L.ank[1] + 13 * u * s + 0.5 * u],
      7.5 * u, L.near ? footCol : footCol === INK ? INK : shade(footCol, 0.82));
  }
  // ---- upper body leans about the hip ----
  p.rot = lean ? [rad(lean), 300, hipY] : null;
  const T: Blob = { a: (o.build === "stout" ? 0.36 : 0.31) * W, b: 0.5 * (torsoBot - (chin - 0.25 * HH)), nTop: 2.2, nBot: 2.5, egg: 0.1, asym: 0.06,
    rot: 0, noise: 0.006, seed: seed + 7 };
  const tcx = 300 + 2 * u, tcy = torsoBot - T.b, tp = blobPts(tcx, tcy, T);
  const armCol = mix(o.jacket, INK, 0.5), farArm = mix(o.jacket, INK, 0.68);
  const S: P2 = [tcx + 0.05 * T.a, chin + 0.14 * HH], aLen = 0.95 * HH;
  const swingArm = (ang: number): [P2, P2, P2] => {
    const e: P2 = [S[0] + Math.sin(ang) * aLen * 0.5, S[1] + Math.cos(ang) * aLen * 0.5], a2 = ang + rad(16) * Math.sign(ang || 1);
    return [S, e, [e[0] + Math.sin(a2) * aLen * 0.5, e[1] + Math.cos(a2) * aLen * 0.5]];
  };
  const rifle = !!o.rifle && (mode === "march" || mode === "stand");
  const B0: P2 = [tcx + 0.72 * T.a, chin + 0.58 * HH], B1: P2 = [tcx - 0.95 * T.a - 22 * u, crown - 0.4 * HH];
  let near: [P2, P2, P2], far: [P2, P2, P2] | null;
  if (mode === "swing") { near = [S, [S[0] + 12 * u, S[1] - 0.16 * HH], [300 + 6 * u, chin - 0.3 * HH]]; far = [S, [S[0] + 8 * u, S[1] - 0.18 * HH], [300 + 2 * u, chin - 0.36 * HH]]; }
  else if (mode === "push") {
    const reach = 0.55 * HH + 0.45 * HH * pose;
    let hN: P2 = [S[0] + reach, S[1] + 0.06 * HH];
    if (opts.hand) {
      // target is in final canvas units; the arm is drawn inside the lean rotation, so undo it
      const th = -rad(lean), dx = opts.hand[0] - 300, dy = opts.hand[1] - hipY;
      const tg: P2 = [300 + dx * Math.cos(th) - dy * Math.sin(th), hipY + dx * Math.sin(th) + dy * Math.cos(th)];
      hN = [hN[0] + (tg[0] - hN[0]) * pose, hN[1] + (tg[1] - hN[1]) * pose];
    }
    near = [S, [(S[0] + hN[0]) / 2, (S[1] + hN[1]) / 2 + 0.06 * HH], hN];
    far = [S, [(S[0] + hN[0]) / 2 - 4 * u, (S[1] + hN[1]) / 2 - 0.02 * HH], [hN[0] - 6 * u, hN[1] - 0.08 * HH]];
  } else if (rifle) { near = [S, [S[0] - 4 * u, S[1] + 0.42 * HH], B0]; far = mode === "march" ? swingArm(rad(30) * nearFwd) : swingArm(0); }
  else { near = swingArm(rad(-30) * nearFwd); far = mode === "march" ? swingArm(rad(30) * nearFwd) : null; }
  if (far) { p.stroke(curve(far[0], far[1], far[2]), 5.2 * u, farArm); p.dot(far[2][0], far[2][1], 5.5 * u); }
  p.gradFill(tp, o.jacket, mul(o.jacket, SH_CLOTH), light);
  p.clip(tp, () => {
    if (o.belt) p.band([[tcx - 0.65 * T.a, chin - 0.05 * HH], [tcx + 0.75 * T.a, torsoBot - 0.1 * HH]], o.belt!, 5.5 * u, 1.8 * u);
    if (o.sash) p.band([[tcx - 1.3 * T.a, torsoBot - 0.32 * HH], [tcx + 1.3 * T.a, torsoBot - 0.32 * HH]], o.sash, 0.13 * HH, 1.8 * u);
    if (!o.dress && o.buttons !== "none") for (let i = 0; i < 3; i++) { const y = chin + 0.16 * HH + i * 0.24 * HH; p.dot(tcx + 0.8 * T.a, y, 3 * u, INK); p.dot(tcx + 0.8 * T.a, y, 2.2 * u, o.buttons ?? shade(o.jacket, 0.7)); }
  });
  p.inkRing(tp, ow, thick);
  if (rifle) {
    p.band([B0, B1], "#7a4b2a", 5 * u, 1.5 * u, "round");
    p.band([lerp2(B0, B1, 0.6), B1], "#8d949c", 2.4 * u, 1.2 * u, "round");
  }
  p.stroke(curve(near[0], near[1], near[2]), 5.2 * u, armCol); p.dot(near[2][0], near[2][1], 5.5 * u);
  // ---- head ----
  const hx = 300 + 4 * u;
  hatBehind(p, o, H, hx, hc, light, thick, ow, true);
  const hp = blobPts(hx, hc, H);
  p.shadedFill(hp, skin, mul(skin, SH_SKIN), light, H.a);
  p.inkRing(hp, ow, thick);
  hatOn(p, o, hp, H, hx, hc, light, seed, 1, true);
  const brim = !!o.hat && o.hat !== "hair" && o.hat !== "bonnet" && o.hat !== "cap";
  faceSide(p, hx, hc, W, expr, lid, brim, skin, o.moustache, o.build === "stout");
  p.rot = null;
};

/** rope + seat + seated kid on a 700 x 2300 canvas; the pivot is design (350, 20); kid drawn at 0.92 scale */
export const swingKid = (p: Pen, o: Outfit, kick: number, expr: Expr, light = DEF_LIGHT, blink: number = 0) => {
  const rope = 1830, k = 1.1, HH = 2 * headBlob(5, BUILD[o.build ?? "adult"].a, 1).b;
  // two ropes from the pivot to the ends of a wide plank, the kid framed between them: a single rope behind the kid
  // ended at the cap and read as a hanging. Far rope behind the kid, near rope drawn over (clear of the face).
  const seat = rope + 18, x0 = 150, x1 = 550;
  p.line([[350, 20], [x0 + 16, seat + 4]], "#a07a4c", 10);
  p.poly(rrect(x0, seat, x1, seat + 36, 10), "#b5653f", 9);
  const g = p.g;
  g.save();
  g.translate(350 - 300 * k, rope + 18 - (SWING_HIP + 0.12 * HH) * k);
  g.scale(k, k);
  bodySide(new Pen(g), o, { expr, mode: "swing", pose: kick, light, seed: 5, blink });
  g.restore();
  p.line([[350, 20], [x1 - 16, seat + 4]], "#a07a4c", 10);
};

// ---------------- effects ----------------
export const fxNote = (p: Pen, kind: number, col = "#1f2a44") => {
  p.ell(70, 200, 46, 34, col, 8, 0, 360, -20);
  p.stroke([[110, 190], [110, 40]], 14);
  if (kind === 0) p.poly([[110, 40], [170, 70], [170, 110], [110, 82]], col, 8);
  else {
    p.ell(150, 170, 40, 30, col, 8, 0, 360, -20);
    p.stroke([[186, 160], [186, 20]], 14);
    p.poly([[110, 40], [186, 20], [186, 50], [110, 70]], col, 8);
  }
};

/** spark / impact star on a 500 x 500 canvas; t in 0..1 */
export const fxBurst = (p: Pen, t: number, col = "#fff3b0", rays = 10, r0 = 40, r1 = 230) => {
  const c = 250, e = 1 - (1 - t) ** 3;
  for (let i = 0; i < rays; i++) {
    const a = rad((i * 360) / rays + 7 * (i % 2)), ra = r0 + (r1 - r0) * e * (0.75 + 0.25 * (i % 2));
    p.poly([[c + r0 * 0.5 * Math.cos(a + 0.18), c + r0 * 0.5 * Math.sin(a + 0.18)], [c + ra * Math.cos(a), c + ra * Math.sin(a)],
      [c + r0 * 0.5 * Math.cos(a - 0.18), c + r0 * 0.5 * Math.sin(a - 0.18)]], col, Math.max(3, 8 * (1 - t)));
  }
  if (t < 0.5) p.ell(c, c, r0 * (1.4 - t), r0 * (1.4 - t), WHITE, 8);
};

/** water splash crown on an 800 x 800 canvas; t in 0..1 */
export const fxSplash = (p: Pen, t: number) => {
  const c = 400, size = 800, rise = Math.sin(Math.min(1, t * 1.3) * Math.PI);
  const blue = "#bfe8ff", deep = "#6cc0f0";
  if (rise > 0.02) {
    const pts: P2[] = [];
    for (let i = 0; i < 19; i++) {
      const h = (i % 2 ? 260 : 130) * rise * (0.7 + 0.3 * Math.sin(i * 1.7));
      pts.push([c - 330 + (660 * i) / 18, size - 120 - h]);
    }
    p.poly([...pts, [c + 330, size - 90], [c - 330, size - 90]], blue, 10);
    p.ell(c, size - 100, 360, 46, deep, 10);
  }
  for (let i = 0; i < 8; i++) {
    const a = rad(200 + i * 18), d = 120 + 380 * t, y = size - 160 + d * Math.sin(a) + 520 * t * t, r = 26 * (1 - t) + 6;
    if (t > 0.08 && y < size - 40) p.ell(c + d * Math.cos(a), y, r, r * 1.25, blue, 7);
  }
};

/** dust puff on a 300 x 300 canvas; t in 0..1 */
export const fxPuff = (p: Pen, t: number) => {
  for (let i = 0; i < 5; i++) {
    const a = rad(160 + i * 55), d = 40 + 70 * t, r = (34 + 20 * (i % 2)) * (1 - 0.6 * t);
    p.ell(150 + d * Math.cos(a), 180 + d * 0.45 * Math.sin(a), r, r * 0.8, `rgba(238,225,205,${(1 - t).toFixed(3)})`, 0);
  }
};

/** circling stars on a 420 x 210 canvas */
export const fxStars = (p: Pen, t: number) => {
  for (let i = 0; i < 4; i++) {
    const a = t * Math.PI * 2 + (i * Math.PI) / 2, x = 210 + 150 * Math.cos(a), y = 110 + 40 * Math.sin(a), pts: P2[] = [];
    for (let k = 0; k < 10; k++) { const r = k % 2 ? 14 : 34, b = rad(k * 36 - 90); pts.push([x + r * Math.cos(b), y + r * Math.sin(b)]); }
    p.poly(pts, "#ffd84a", 6);
  }
};

/** three jittering strain ticks on a 300 x 300 canvas */
export const fxCreak = (p: Pen, t: number) => {
  const j = 6 * Math.sin(t * 40);
  for (const a of [-30, 0, 30]) {
    const b = rad(a - 90);
    p.stroke([[150 + 70 * Math.cos(b) + j, 230 + 70 * Math.sin(b)], [150 + 100 * Math.cos(b) + 10 + j, 230 + 100 * Math.sin(b)],
      [150 + 130 * Math.cos(b) + j, 230 + 130 * Math.sin(b)]], 10);
  }
};

/** flat water ring (drawn top-down) on a 600 x 600 canvas; t in 0..1 */
export const fxRing = (p: Pen, t: number) => {
  // thin light water rings (white crest, pale blue trailing rings), thinning as they spread
  const g = p.g;
  for (let k = 0; k < 3; k++) {
    const u = t - k * 0.22;
    if (u <= 0 || u >= 1) continue;
    g.beginPath(); g.ellipse(300, 300, 60 + 230 * u, 60 + 230 * u, 0, 0, Math.PI * 2);
    g.strokeStyle = k === 0 ? "#f6fcff" : "#cfe8fa"; g.lineWidth = 9 * (1 - u) + 3; g.stroke();
  }
};

/** text-free sign on a 700 x 520 canvas: "no marching in step on the bridge". A bridge (deck + arch + piers), four
 *  identical pairs of marching legs in the same stride (in step), a bold red X over all of it. */
export const fxSign = (p: Pen) => {
  const g = p.g, RED = "#d42f2f";
  p.poly(rrect(14, 14, 686, 506, 40), "#f6ecd2", 0);
  p.poly(rrect(14, 14, 686, 506, 40), null, 14);
  // bridge: deck, stone arch underneath, two piers
  p.poly(rrect(70, 352, 630, 384, 8), "#8a5a3a", 9);
  g.beginPath(); g.moveTo(112, 470); g.quadraticCurveTo(350, 300, 588, 470);
  g.strokeStyle = INK; g.lineWidth = 16; g.lineCap = "round"; g.stroke();
  for (const x of [88, 612]) p.poly(rrect(x - 16, 384, x + 16, 470, 4), "#8a5a3a", 9);
  // four identical soldiers' legs mid-stride: same leg forward on every one = in step
  for (const x of [150, 278, 406, 534]) {
    p.poly(rrect(x - 30, 150, x + 30, 214, 14), "#357650", 9);                  // coat hem
    p.stroke([[x - 8, 210], [x + 34, 262], [x + 46, 338]], 15, INK);           // front leg
    p.stroke([[x + 6, 210], [x - 12, 274], [x - 36, 336]], 15, INK);           // back leg
    p.poly(rrect(x + 30, 330, x + 74, 350, 9), INK, 0);                          // boots point forward
    p.poly(rrect(x - 52, 328, x - 8, 348, 9), INK, 0);
  }
  // big red X
  for (const [a, b] of [[[96, 70], [604, 452]], [[604, 70], [96, 452]]] as [[number, number], [number, number]][]) {
    p.stroke([a, b], 58, "#ffffff");
    p.stroke([a, b], 42, RED);
  }
};

/** soft cartoon cloud on a 600 x 300 canvas */
export const fxCloud = (p: Pen, seed: number) => {
  const blobs: [number, number, number][] = [[150, 190, 80], [250, 150, 105], [360, 160, 95], [450, 195, 70], [300, 210, 90]];
  for (const [x, y, r] of blobs) p.ell(x + ((seed * 37) % 20) - 10, y, r, r * 0.8, "#ffffff", 0);
  p.ell(300, 235, 230, 40, "#ffffff", 0);
};

/** cast shadow on a 128 x 256 canvas: dark soft contact pool at the feet (y 205) and a softer tail that runs up the
 *  canvas = away from the sun, fading with distance; multiply colour (sRGB-encoded linear ratio), white = no change */
export const fxShadow = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 256);
  g.save(); g.filter = "blur(9px)";
  const lg = g.createLinearGradient(0, 205, 0, 22);
  lg.addColorStop(0, mix(col, WHITE, 0.08)); lg.addColorStop(0.55, mix(col, WHITE, 0.3)); lg.addColorStop(1, mix(col, WHITE, 0.85));
  g.fillStyle = lg;
  g.beginPath(); g.moveTo(40, 205); g.bezierCurveTo(36, 120, 46, 50, 64, 30); g.bezierCurveTo(82, 50, 92, 120, 88, 205); g.closePath(); g.fill();
  g.fillStyle = col; g.beginPath(); g.ellipse(64, 205, 30, 17, 0, 0, Math.PI * 2); g.fill();
  g.restore();
};

/** tight contact shadow right under the feet on a 128 x 128 canvas: dark core, short fall-off (multiply colour) */
export const fxContact = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 128);
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, k] of [[0, 0], [0.32, 0.02], [0.5, 0.22], [0.66, 0.58], [0.82, 0.88], [1, 1]] as const) gr.addColorStop(r, mix(col, WHITE, k));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};

/** floating wooden plank, side-on, on a 320 x 110 canvas */
export const fxPlank = (p: Pen) => {
  p.poly(rrect(14, 30, 306, 78, 10), "#a8744a", 9);
  p.line([[40, 46], [150, 44], [270, 50]], "#7d5234", 4);
  p.line([[60, 62], [200, 64], [284, 60]], "#7d5234", 4);
  p.dot(36, 54, 5, INK); p.dot(284, 54, 5, INK);
};

/** floating marching drum (no text) on a 260 x 240 canvas: white shell, red hoops, ink zig-zag cord */
export const fxDrum = (p: Pen) => {
  p.poly(rrect(40, 70, 220, 190, 16), "#f1ece0", 9);
  p.poly(rrect(32, 58, 228, 86, 12), "#c9373a", 8);
  p.poly(rrect(32, 176, 228, 204, 12), "#c9373a", 8);
  p.line([[52, 88], [82, 172], [112, 88], [142, 172], [172, 88], [202, 172]], INK, 6);
  p.ell(130, 58, 98, 18, "#f7f3ea", 8);
};

/** soft ground contact blob on a 128 x 128 canvas, multiply colour (sRGB-encoded linear ratio) in the centre */
export const fxBlob = (p: Pen, col: string) => {
  const g = p.g;
  g.fillStyle = WHITE; g.fillRect(0, 0, 128, 128);
  // soft contact shadow: flat core, then a long smooth (roughly gaussian) fall-off to white = no change
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  for (const [r, k] of [[0, 0], [0.5, 0.04], [0.64, 0.18], [0.76, 0.42], [0.87, 0.72], [0.95, 0.92], [1, 1]] as const) gr.addColorStop(r, mix(col, WHITE, k));
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
};

// =====================================================================================================================
// YANKI ep01 "Kapı": our own night cast (Dr. Selim, Deniz, the Yankı) and the close-up insert drawings.
// =====================================================================================================================
const BLOOD = "#7a0f16", BLOOD_D = "#4a070c", BLOOD_L = "#a8212a", SCAB = "#3b1414", VEIN = "#2a1530";
export const SELIM: Outfit = { jacket: "#e6eaee", pants: "#33404f", boots: "#26262c", hat: "hair", hair: "#2e231e", skin: "#efc6a2" };
export const DENIZ: Outfit = { jacket: "#eef0f1", pants: "#2b3040", boots: "#3a2e2e", hat: "hair", hair: "#1f1816", skin: "#f3d2b2", build: "adult" };
export const YANKI_SKIN = "#a7b3a2";
export const yankiOutfit = (v: number): Outfit => {
  const gowns = ["#9db3b9", "#8f9aa8", "#7d8a86", "#a39a8c", "#6f7a8c"];
  return { jacket: gowns[v % 5], pants: "#4a5058", boots: "#2a2a2e", skin: YANKI_SKIN, hat: "hair", hair: ["#2b2422", "#4a3a30", "#1e1b1c", "#5a4a3a", "#2b2422"][v % 5],
    dress: v % 2 === 0 ? gowns[(v + 2) % 5] : undefined };
};
/** body geometry the way bodyFront computes it (stand, tilt 0) */
const geomOf = (o: Outfit, seed: number, facing = 0, sit = false) => {
  const Bd = BUILD[o.build ?? "adult"], H = headBlob(seed, Bd.a, facing), W = 2 * H.a, HH = 2 * H.b, u = W / 100;
  const torsoBot = sit ? 975 - 0.2 * HH : 975 - Bd.legs * HH, chin = torsoBot - Bd.torso * HH, hc = chin - H.b;
  const Ta = ((Bd.tw / 2) * W) / 1.06, tcx = 300 + 3 * u * facing;
  return { H, W, HH, u, torsoBot, chin, hc, Ta, tcx };
};

/** Dr. Selim: white coat with blood, open collar, the bite at the right side of the neck, optional raised right arm */
export const selimBody = (p: Pen, opts: FrontOpts & { armUp?: boolean }) => {
  const seed = opts.seed ?? 3, light = opts.light ?? DEF_LIGHT;
  const mode = opts.mode === "sit" ? "sit" : "stand";
  bodyFront(p, SELIM, { ...opts, mode, wave: opts.armUp ? 0.9 : undefined, seed, light });
  const G = geomOf(SELIM, seed, opts.facing ?? 0, mode === "sit"), { u, HH, chin, Ta, tcx } = G;
  p.rot = null;
  // open collar (skin) + scrub-blue undershirt edge
  const col: P2[] = [[tcx - 0.42 * Ta, chin + 0.01 * HH], [tcx + 0.42 * Ta, chin + 0.01 * HH], [tcx + 0.12 * Ta, chin + 0.3 * HH], [tcx - 0.12 * Ta, chin + 0.3 * HH]];
  p.poly(col, SELIM.skin!, 2.5 * u);
  p.stroke([[tcx - 0.12 * Ta, chin + 0.3 * HH], [tcx, chin + 0.42 * HH], [tcx + 0.12 * Ta, chin + 0.3 * HH]], 3 * u, "#3f7f86");
  // the bite: dark crescent of tooth marks with black veins
  const bx = tcx + 0.24 * Ta, by = chin + 0.08 * HH;
  for (let i = 0; i < 6; i++) { const a = rad(200 + i * 26); p.stroke([[bx, by], [bx + Math.cos(a) * 26 * u, by + Math.sin(a) * 18 * u + 4 * u]], 1.6 * u, VEIN); }
  p.ell(bx, by, 9 * u, 6 * u, SCAB, 1.5 * u);
  for (let i = 0; i < 5; i++) p.dot(bx - 7 * u + i * 3.5 * u, by - 4 * u + Math.abs(i - 2) * 1.2 * u, 1.3 * u, BLOOD_L);
  // blood on the coat: drips from the collar, a smear on the chest and the left sleeve
  p.poly([[bx - 4 * u, by + 5 * u], [bx + 5 * u, by + 5 * u], [bx + 3 * u, by + 0.42 * HH], [bx - u, by + 0.46 * HH], [bx - 3 * u, by + 0.2 * HH]], BLOOD, 0);
  p.ell(tcx - 0.45 * Ta, chin + 0.62 * HH, 10 * u, 6 * u, BLOOD, 0, 0, 360, 20);
  p.ell(tcx - 0.3 * Ta, chin + 0.7 * HH, 5 * u, 3 * u, BLOOD_D, 0);
  if (opts.expr === "nervous" || opts.expr === "pained" || opts.expr === "shock") { // sweat on the temple
    const W = G.W, hc = G.hc;
    p.ell(300 - 0.36 * W, hc - 0.1 * HH, 3 * u, 5 * u, "#cfe8ff", 1.6 * u);
  }
};

/** Deniz behind the counter: white pharmacy coat, phone in the right hand */
export const denizBody = (p: Pen, opts: FrontOpts) => bodyFront(p, DENIZ, { ...opts, mode: "stand", prop: "phone", seed: opts.seed ?? 6 });

/** a Yankı: grey-green skin, blank pale eyes (no pupils), tilted head, slack open mouth */
export const yankiBody = (p: Pen, v: number, opts: FrontOpts) => {
  const o = yankiOutfit(v), seed = opts.seed ?? 2 + v, ht = opts.headTilt ?? 12;
  bodyFront(p, o, { ...opts, mode: opts.mode ?? "stand", expr: "whistle", blink: 1, headTilt: ht, seed });
  const G = geomOf(o, seed, 0, opts.mode === "sit"), { u, chin, hc } = G, fx = 300;
  p.rot = [rad(ht), 300, chin, 0, 0];
  for (const s of [-1, 1]) {
    p.ell(fx + s * 13 * u, hc + 2 * u, 9 * u, 5.5 * u, "#5e6a5e", 0);               // sunken sockets
    p.ell(fx + s * 13 * u, hc, 7.5 * u, 6 * u, "#e9efe2", 2.2 * u);                  // blank eyes
  }
  for (let i = 0; i < 3; i++) p.stroke([[fx + 22 * u, hc + 6 * u + i * 5 * u], [fx + 30 * u, hc + 14 * u + i * 6 * u]], 1.2 * u, "#4b5a55");
  p.rot = null;
};

// ---------------- inserts (1000 x 1000 design space unless noted) ----------------
/** bloody open palm pressed on the glass, seen from inside (palm toward us). squash 0..1 = pressed flat */
export const palmCU = (p: Pen, squash = 1, look: { skin?: string; sh?: string; crease?: string; cuff?: string; blood?: number } = {}) => {
  const cx = 500, cy = 560, k = 0.92 + 0.08 * squash;
  const S = (x: number, y: number): P2 => [cx + (x - cx) * k, cy + (y - cy) * k];
  const skin = look.skin ?? "#e9b994", sh = look.sh ?? "#c98f6c", bl = look.blood ?? 1;
  const fingers: [number, number, number, number][] = [[-205, -230, 68, -38], [-80, -400, 74, -10], [40, -430, 76, 4], [160, -385, 70, 16], [300, -120, 62, 52]];
  // fingers as capsules from the palm edge
  for (const [dx, dy, w, ang] of fingers) {
    const base: P2 = S(cx + dx * 0.45, cy + dy * 0.25), tip: P2 = S(cx + dx, cy + dy);
    p.line([base, tip], skin, w * k);
    p.stroke([lerp2(base, tip, 0.55), lerp2(base, tip, 0.56)], w * 0.5 * k, sh);
  }
  const palm = blobPts(...S(cx, cy + 40), { a: 230 * k, b: 250 * k, nTop: 2.4, nBot: 2.1, egg: 0.18, asym: 0.02, rot: rad(-4), noise: 0.01, seed: 4 });
  p.shadedFill(palm, skin, sh, rad(-130), 240 * k);
  p.inkRing(palm, 14, rad(60));
  // palm creases
  const cr = look.crease ?? "#a8765a";
  p.stroke(curve(S(330, 520), S(470, 470), S(640, 500)), 7, cr);
  p.stroke(curve(S(360, 600), S(500, 560), S(660, 610)), 6, cr);
  p.stroke(curve(S(420, 700), S(470, 600), S(560, 470)), 6, cr);
  if (bl < 1) { p.poly([S(330, 790), S(670, 790), S(700, 1000), S(300, 1000)], look.cuff ?? "#dfe3e7", 12); if (bl <= 0) return; }
  // blood: smeared over the palm and fingers, drips
  p.clip(palm, () => {
    p.ell(...S(430, 640), 95 * k, 70 * k, BLOOD, 0, 0, 360, -20);
    p.ell(...S(590, 520), 55 * k, 34 * k, BLOOD_L, 0, 0, 360, 30);
    p.ell(...S(360, 720), 45 * k, 26 * k, BLOOD_D, 0);
  });
  for (const [x, y, r] of [[420, 180, 26], [545, 150, 22], [655, 235, 20], [300, 360, 18]] as const) p.dot(...S(x, y), r * k, BLOOD);
  p.line([S(470, 760), S(475, 900)], BLOOD, 22 * k, false);
  p.line([S(600, 720), S(606, 840)], BLOOD, 16 * k, false);
  // sleeve cuff at the wrist (white coat, bloody)
  p.poly([S(330, 790), S(670, 790), S(700, 1000), S(300, 1000)], "#dfe3e7", 12);
  p.ell(...S(560, 880), 60 * k, 40 * k, BLOOD, 0);
};

/** blood print + smear left on the glass; t 0..1 = how far it has run */
export const bloodPrint = (p: Pen, t: number) => {
  const g = p.g;
  g.globalAlpha = 0.78;
  // palm print, smeared downward, finger streaks above, thumb to the right; edges broken up with dabs
  p.ell(500, 600, 150, 175, BLOOD, 0, 0, 360, -4);
  for (const [x, y, w, l, a] of [[380, 330, 46, 190, -10], [470, 290, 50, 230, -3], [560, 300, 48, 220, 4], [645, 360, 42, 170, 12]] as const) {
    g.save(); g.translate(x, y); g.rotate(rad(a)); p.ell(0, 0, w / 2, l / 2, BLOOD, 0); g.restore();
  }
  g.save(); g.translate(690, 600); g.rotate(rad(48)); p.ell(0, 0, 40, 85, BLOOD, 0); g.restore();
  g.globalAlpha = 0.5;
  for (let i = 0; i < 26; i++) p.dot(330 + rnd(31, i) * 360, 430 + rnd(32, i) * 360, 6 + rnd(33, i) * 14, BLOOD_L);
  p.ell(500, 640, 90, 90, BLOOD_D, 0);
  g.globalAlpha = 0.8;
  for (const [x, w, len] of [[430, 18, 300], [520, 14, 240], [590, 10, 170], [470, 8, 120]] as const) {
    p.line([[x, 720], [x + 3, 720 + len * t]], BLOOD_D, w, false);
    p.dot(x + 3, 720 + len * t, w * 0.75, BLOOD_D);
  }
  g.globalAlpha = 1;
};

/** the antidote cooler bag pressed to the glass: white case, syringe label, three vial silhouettes */
export const bagCU = (p: Pen) => {
  const case_: P2[] = rrect(90, 250, 910, 900, 70);
  p.gradFill(case_, "#eef2f4", "#b9c3cc", rad(-120));
  p.poly(case_, null, 14);
  p.band([[300, 250], [300, 140], [700, 140], [700, 250]], "#5a6470", 26, 6, "round");      // handle
  p.poly(rrect(110, 330, 890, 390, 20), "#2f6fa8", 8);                                       // blue band
  // label: syringe icon in a red-bordered panel
  p.poly(rrect(170, 430, 560, 700, 24), "#ffffff", 8);
  p.poly(rrect(185, 445, 545, 685, 18), null, 6);
  p.g.save(); p.g.translate(365, 565); p.g.rotate(rad(-35)); p.g.translate(-365, -565);
  p.poly([[250, 545], [430, 545], [430, 585], [250, 585]], "#cfe7f2", 7);                    // barrel
  p.stroke([[430, 565], [500, 565]], 6);                                                     // needle
  p.poly([[225, 535], [250, 535], [250, 595], [225, 595]], "#9aa6b0", 6);                    // flange
  p.stroke([[190, 565], [225, 565]], 12, "#9aa6b0");
  for (let i = 0; i < 4; i++) p.stroke([[275 + i * 35, 545], [275 + i * 35, 560]], 4);
  p.g.restore();
  p.poly(rrect(215, 470, 265, 520, 6), "#d22630", 0); p.poly([[232, 478], [248, 478], [248, 512], [232, 512]], "#ffffff", 0); p.poly([[222, 488], [258, 488], [258, 502], [222, 502]], "#ffffff", 0);
  // window with three vials
  p.poly(rrect(600, 430, 860, 840, 26), "#1d2a36", 8);
  for (let i = 0; i < 3; i++) {
    const x = 650 + i * 75;
    p.poly(rrect(x - 26, 520, x + 26, 790, 14), "#8fd0e0", 6);
    p.poly(rrect(x - 26, 640, x + 26, 790, 14), "#3fa9c4", 0);
    p.poly(rrect(x - 28, 490, x + 28, 530, 6), "#c9cfd6", 6);
  }
  // bloody prints on the case
  p.g.globalAlpha = 0.9;
  for (const [x, y, r] of [[200, 790, 40], [260, 820, 26], [820, 300, 30], [130, 600, 22]] as const) p.ell(x, y, r, r * 0.7, BLOOD, 0);
  p.g.globalAlpha = 1;
};

/** close-up of the old bite on the side of Selim's neck: scabbed tooth marks, dark veins, collar, jaw line */
export const biteCU = (p: Pen) => {
  const skin = "#e8bd98", sh = "#c4906e";
  p.poly([[0, 0], [1000, 0], [1000, 1000], [0, 1000]], skin, 0);
  p.gradFill([[0, 0], [1000, 0], [1000, 1000], [0, 1000]], skin, sh, rad(-150), 0.3);
  // jaw line (top) and ear lobe
  p.poly([[0, 0], [1000, 0], [1000, 120], [700, 230], [380, 260], [0, 200]], "#efc6a2", 0);
  p.stroke([[0, 200], [380, 260], [700, 230], [1000, 120]], 14);
  p.stroke([[160, 330], [190, 300]], 6, "#a8765a");                                         // stubble hints
  for (let i = 0; i < 40; i++) p.dot(60 + ((i * 97) % 880), 215 + ((i * 53) % 40), 4, "#9b7b66");
  // coat collar at the bottom
  p.poly([[0, 820], [420, 760], [700, 830], [1000, 760], [1000, 1000], [0, 1000]], "#e3e7ea", 14);
  p.poly([[0, 860], [420, 800], [430, 830], [0, 900]], "#3f7f86", 0);
  // veins
  const vein = (pts: P2[], w: number) => p.stroke(pts, w, VEIN);
  vein([[560, 520], [640, 470], [700, 420], [780, 400]], 9); vein([[640, 470], [660, 400]], 6);
  vein([[440, 560], [360, 600], [300, 680], [250, 700]], 9); vein([[360, 600], [330, 540]], 5);
  vein([[520, 600], [530, 690], [480, 760]], 8); vein([[580, 560], [700, 600], [760, 660]], 7);
  vein([[470, 500], [430, 420], [440, 340]], 6);
  // old bruise: mottled purple -> green -> yellow rings, irregular
  for (const [x, y, r, c] of [[505, 555, 240, "rgba(150,120,70,0.35)"], [500, 552, 185, "rgba(120,80,95,0.45)"], [512, 550, 130, "rgba(95,50,70,0.5)"]] as const) {
    const gr = p.g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, c); gr.addColorStop(1, "rgba(0,0,0,0)");
    p.g.fillStyle = gr; p.g.fillRect(x - r, y - r, 2 * r, 2 * r);
  }
  // tooth punctures: an upper arch and a lower arch facing each other (a human bite), crusted, uneven
  const marks: [number, number, number][] = [];
  for (let i = 0; i < 7; i++) { const u = i / 6, a = rad(205 + u * 130); marks.push([505 + 140 * Math.cos(a), 610 + 85 * Math.sin(a), 9 + 5 * rnd(7, i)]); }
  for (let i = 0; i < 6; i++) { const u = i / 5, a = rad(30 + u * 120); marks.push([500 + 125 * Math.cos(a), 495 + 70 * Math.sin(a), 8 + 5 * rnd(8, i)]); }
  marks.forEach(([x, y, r], i) => {
    p.ell(x, y, r * 1.35, r, "#4a1a1c", 0, 0, 360, (rnd(9, i) - 0.5) * 60);
    p.ell(x + 2, y - 2, r * 0.9, r * 0.62, SCAB, 4, 0, 360, (rnd(9, i) - 0.5) * 60);
    p.dot(x - r * 0.3, y - r * 0.25, r * 0.22, "#7a3a30");
  });
  // dried blood trail toward the collar
  p.line([[520, 640], [512, 720], [518, 800]], "#5a1012", 12, false);
  // sweat drops
  p.ell(820, 330, 14, 22, "#d6ecff", 5); p.ell(250, 440, 10, 16, "#d6ecff", 4);
};

/** Deniz's hand from the lower right on the door's thumb-turn lock (white coat sleeve); grip 0..1 */
export const lockHand = (p: Pen, grip = 1) => {
  const skin = "#f0cdae", sh = "#d6a988";
  // lock plate + thumb-turn
  p.poly(rrect(380, 300, 520, 640, 22), "#9aa3ab", 10);
  p.ell(450, 470, 52, 52, "#c7ced4", 9);
  p.g.save(); p.g.translate(450, 470); p.g.rotate(rad(-10 * grip)); p.g.translate(-450, -470);
  p.poly(rrect(432, 405, 468, 535, 14), "#e4e8eb", 8);
  p.g.restore();
  // fingers wrapped on the turn, back of the hand toward us
  const fx = 470 + 8 * (1 - grip);
  p.line([[fx + 140, 560], [fx + 20, 520], [fx - 20, 470]], skin, 58);
  p.line([[fx + 150, 610], [fx + 30, 585], [fx - 10, 545]], skin, 54);
  p.line([[fx + 120, 470], [fx + 30, 430], [fx + 10, 400]], skin, 50);
  const back = blobPts(fx + 210, 560, { a: 120, b: 100, nTop: 2.2, nBot: 2.2, egg: 0.1, asym: 0, rot: rad(-25), noise: 0.01, seed: 9 });
  p.shadedFill(back, skin, sh, rad(-120), 120); p.inkRing(back, 12, rad(60));
  for (const [a, b] of [[[fx + 160, 520], [fx + 250, 500]], [[fx + 165, 560], [fx + 260, 550]], [[fx + 165, 600], [fx + 255, 600]]] as [P2, P2][]) p.stroke([a, b], 5, "#c39272");
  // sleeve
  p.poly([[fx + 260, 470], [1000, 380], [1000, 820], [fx + 280, 680]], "#e8ebee", 12);
  p.stroke([[fx + 300, 500], [fx + 320, 660]], 6, "#b9c0c7");
};

/** soft fog puff (soft card) */
export const fogPuff = (p: Pen, seed: number) => {
  const g = p.g;
  for (let i = 0; i < 7; i++) {
    const x = 120 + rnd(seed, i) * 260, y = 150 + rnd(seed, i + 9) * 100, r = 90 + rnd(seed, i + 19) * 70;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, "rgba(255,255,255,0.32)"); gr.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 512, 400);
  }
};


// ---------------- ep02 "Kural" inserts ----------------
/** the old bite with the gauze pad half torn off (peel 0..1), tape strips, blood seeped into the gauze */
export const biteBandageCU = (p: Pen, peel = 1) => {
  biteCU(p);
  const g = p.g;
  g.save();
  // pad hinged on its right edge; peel folds it back to the right
  const x0 = 360 + 420 * peel, w = Math.max(30, 420 * (1 - peel) + 60);
  const pad: P2[] = [[x0, 380], [x0 + w, 360], [x0 + w + 20, 760], [x0 + 10, 780]];
  p.poly(pad, "#f3f1ea", 10);
  g.globalAlpha = 0.7;
  for (let i = 0; i < 9; i++) p.stroke([[x0 + 10, 410 + i * 40], [x0 + w + 10, 395 + i * 40]], 3, "#d9d5c8");
  g.globalAlpha = 0.85;
  p.ell(x0 + 40, 560, 55 * (1 - peel) + 20, 80, "#8a1c1f", 0);
  p.ell(x0 + 30, 600, 30 * (1 - peel) + 12, 40, "#5a1012", 0);
  g.globalAlpha = 1;
  // tape strips at the hinge
  for (const y of [400, 690]) p.poly([[x0 + w - 30, y], [x0 + w + 160, y - 25], [x0 + w + 170, y + 35], [x0 + w - 20, y + 60]], "#e6dcc0", 6);
  g.restore();
};

/** the empty VOX-0 vial between two fingers: glass, half-dose mark, label, a last drop */
export const vialCU = (p: Pen) => {
  const skin = "#efc6a2", sh = "#c9987a";
  // thumb + index from the lower left
  const th = blobPts(300, 760, { a: 150, b: 95, nTop: 2.2, nBot: 2.2, egg: 0.1, asym: 0, rot: rad(-30), noise: 0.01, seed: 21 });
  p.shadedFill(th, skin, sh, rad(-120), 160); p.inkRing(th, 12, rad(60));
  // vial body
  p.g.save(); p.g.translate(520, 470); p.g.rotate(rad(14)); p.g.translate(-520, -470);
  const body = rrect(420, 230, 620, 780, 60);
  p.gradFill(body, "rgba(220,240,248,0.95)", "rgba(150,190,205,0.95)", rad(-160));
  p.poly(body, null, 12);
  p.poly(rrect(405, 150, 635, 250, 18), "#9aa6b0", 10);                 // crimp cap
  p.poly(rrect(450, 110, 590, 160, 12), "#3fa9c4", 8);                  // flip top
  p.poly(rrect(430, 430, 610, 600, 10), "#ffffff", 7);                  // label
  p.g.fillStyle = "#1d2a36"; p.g.font = "bold 62px Arial Black, Arial, sans-serif"; p.g.textAlign = "center"; p.g.textBaseline = "middle";
  p.g.fillText("VOX-0", 520, 490);
  p.g.font = "bold 26px Arial, sans-serif"; p.g.fillText("1 DOZ · 10 ml", 520, 555);
  p.stroke([[440, 655], [600, 655]], 5, "#c0262e");                     // half-dose mark
  p.poly(rrect(440, 735, 600, 770, 14), "#57c6dc", 0);                  // the last drop
  p.stroke([[452, 280], [452, 700]], 10, "rgba(255,255,255,0.75)");
  p.g.restore();
  // index finger over the top
  const ix = blobPts(700, 330, { a: 170, b: 70, nTop: 2.2, nBot: 2.2, egg: 0.05, asym: 0, rot: rad(-20), noise: 0.01, seed: 22 });
  p.shadedFill(ix, skin, sh, rad(-120), 120); p.inkRing(ix, 12, rad(60));
  p.poly([[780, 380], [1000, 300], [1000, 560], [820, 520]], "#e3e7ea", 12);   // coat cuff
  p.ell(880, 470, 40, 28, BLOOD, 0);
};

/** Alex's hand holding the phone (portrait), screen lit with an incoming call; caller + label text per language */
export const phoneCU = (p: Pen, caller: string, label: string, lit = 1) => {
  const skin = "#f0cdae", sh = "#d6a988";
  const body = rrect(300, 120, 720, 900, 60);
  p.poly(body, "#16181d", 14);
  const scr = rrect(325, 160, 695, 860, 40);
  const g = p.g;
  if (lit > 0) {
    const gr = g.createLinearGradient(0, 160, 0, 860);
    gr.addColorStop(0, "#2b3f6b"); gr.addColorStop(1, "#122036");
    g.save(); p.path(scr, true); g.fillStyle = gr; g.globalAlpha = lit; g.fill(); g.restore();
    g.globalAlpha = lit;
    p.ell(510, 360, 82, 82, "#f2a65a", 6);                                   // avatar
    g.fillStyle = "#ffffff"; g.font = "bold 90px Arial Black, Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
    g.fillText(caller.slice(0, 1), 510, 366);
    g.font = "bold 64px Arial, sans-serif"; g.fillText(caller, 510, 500);
    g.font = "34px Arial, sans-serif"; g.fillStyle = "#c9d6ee"; g.fillText(label, 510, 560);
    p.ell(410, 760, 50, 50, "#e5484d", 0); p.ell(610, 760, 50, 50, "#3fd07a", 0);
    p.stroke([[392, 772], [428, 748]], 10, "#ffffff"); p.stroke([[594, 748], [628, 772]], 10, "#ffffff");
    g.globalAlpha = 1;
  } else { g.save(); p.path(scr, true); g.fillStyle = "#0b0d12"; g.fill(); g.restore(); }
  // fingers around the sides, thumb at the lower left
  for (const [x, y, a] of [[730, 360, 20], [740, 470, 10], [735, 580, 0], [720, 690, -10]] as const) {
    const f = blobPts(x, y, { a: 70, b: 42, nTop: 2.2, nBot: 2.2, egg: 0.05, asym: 0, rot: rad(a), noise: 0.01, seed: 30 + y });
    p.shadedFill(f, skin, sh, rad(-120), 60); p.inkRing(f, 10, rad(60));
  }
  const thumb = blobPts(300, 700, { a: 60, b: 130, nTop: 2.2, nBot: 2.2, egg: 0.1, asym: 0, rot: rad(-25), noise: 0.01, seed: 33 });
  p.shadedFill(thumb, skin, sh, rad(-120), 100); p.inkRing(thumb, 11, rad(60));
  const palm = blobPts(560, 960, { a: 260, b: 130, nTop: 2.2, nBot: 2.2, egg: 0.1, asym: 0, rot: 0, noise: 0.01, seed: 34 });
  p.shadedFill(palm, skin, sh, rad(-120), 200); p.inkRing(palm, 12, rad(60));
};

// ---------------- ep03 "Alarm" inserts ----------------
/** Lena's hospital ID badge clipped to her gown, seen through the glass: photo, name, role (role text per language) */
export const badgeCU = (p: Pen, role: string) => {
  const g = p.g;
  p.poly([[0, 0], [1000, 0], [1000, 1000], [0, 1000]], "#8fa4aa", 0);                  // gown
  for (let i = 0; i < 6; i++) p.stroke([[80 + i * 170, 0], [40 + i * 170, 1000]], 10, "rgba(60,80,88,0.35)");
  p.ell(700, 820, 160, 90, "#5a1a1e", 0, 0, 360, 15);                                    // dried blood
  p.poly(rrect(250, 120, 300, 330, 10), "#2b3640", 6);                                  // clip strap
  const card = rrect(170, 300, 830, 760, 36);
  p.poly(card, "#f4f6f4", 12);
  p.poly(rrect(170, 300, 830, 390, 30), "#2f6fa8", 0);
  g.fillStyle = "#ffffff"; g.font = "bold 50px Arial, sans-serif"; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillText("CORVEL GENERAL", 500, 348);
  p.poly(rrect(220, 430, 430, 700, 16), "#c9d3d8", 6);                                  // photo
  p.ell(325, 540, 62, 70, "#f0cdae", 5); p.ell(325, 500, 70, 44, "#2b2422", 0);
  p.poly([[255, 700], [395, 700], [380, 620], [270, 620]], "#9db3b9", 5);
  g.fillStyle = "#1d2a36"; g.textAlign = "left";
  g.font = "bold 92px Arial Black, Arial, sans-serif"; g.fillText("LENA", 470, 500);
  g.font = "bold 46px Arial, sans-serif"; g.fillStyle = "#2f6fa8"; g.fillText(role, 472, 585);
  for (let i = 0; i < 14; i++) p.stroke([[475 + i * 22, 650], [475 + i * 22, 700]], 6 + (i % 3) * 3, "#1d2a36");  // barcode
  g.globalAlpha = 0.85; p.ell(760, 700, 70, 40, "#7a0f16", 0, 0, 360, -20); g.globalAlpha = 1;               // bloody thumbprint
};

/** the pharmacy alarm panel on the wall with a finger approaching the red button; t 0..1 = finger travel */
export const alarmCU = (p: Pen, t: number) => {
  const skin = "#f0cdae", sh = "#d6a988";
  p.poly([[0, 0], [1000, 0], [1000, 1000], [0, 1000]], "#e9e6dc", 0);
  p.poly(rrect(200, 150, 800, 850, 40), "#d8dde2", 14);
  p.poly(rrect(240, 190, 760, 330, 24), "#1d2a36", 8);
  p.g.fillStyle = "#57e08a"; p.g.font = "bold 60px Consolas, monospace"; p.g.textAlign = "center"; p.g.textBaseline = "middle";
  p.g.fillText("ARMED  03:28", 500, 262);
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) p.poly(rrect(270 + c * 90, 380 + r * 90, 340 + c * 90, 450 + r * 90, 12), "#f4f6f8", 6);
  p.ell(640, 560, 95, 95, "#8a1016", 10);                                               // red panic button
  p.ell(640, 545, 80, 76, "#e5303a", 6);
  p.ell(615, 515, 26, 16, "rgba(255,255,255,0.5)", 0);
  p.ell(640, 720, 60, 40, "#f2b233", 6);                                               // siren light
  // index finger from the lower right
  const fx = 640 + 260 * (1 - t), fy = 560 + 300 * (1 - t);
  p.line([[fx + 300, fy + 260], [fx + 60, fy + 40], [fx + 6, fy + 4]], skin, 70);
  const back = blobPts(fx + 300, fy + 300, { a: 150, b: 120, nTop: 2.2, nBot: 2.2, egg: 0.1, asym: 0, rot: rad(-40), noise: 0.01, seed: 41 });
  p.shadedFill(back, skin, sh, rad(-120), 150); p.inkRing(back, 12, rad(60));
  p.poly([[fx + 380, fy + 330], [1100, fy + 200], [1100, 1100], [fx + 420, 1100]], "#e8ebee", 12);
};

/** the back door: painted steel door with a push bar and a glowing green exit pictogram above (no text) */
export const backDoor = (p: Pen) => {
  // design 1000 x 2200 (card w x 2.2w): emergency exit sign on top, a grey steel door with a push bar
  p.poly([[0, 0], [1000, 0], [1000, 2200], [0, 2200]], "rgba(0,0,0,0)", 0);
  p.poly(rrect(110, 300, 890, 2200, 10), "#6f7b86", 12);                                 // frame
  p.poly(rrect(150, 340, 850, 2200, 6), "#9aa6b0", 8);                                   // leaf
  p.poly(rrect(190, 1220, 810, 1300, 24), "#3a4048", 6);                                 // push bar
  p.poly(rrect(200, 420, 800, 470, 8), "#808c96", 0);
  p.poly(rrect(220, 1900, 780, 2120, 8), "#8b97a1", 0);                                  // kick plate
  p.poly(rrect(300, 40, 700, 220, 14), "#0f3d22", 8);                                   // exit sign
  p.ell(400, 92, 18, 18, "#62ff9a", 0);
  p.line([[398, 114], [414, 156], [386, 190]], "#62ff9a", 16, false); p.line([[414, 156], [444, 186]], "#62ff9a", 16, false);
  p.line([[372, 132], [424, 126], [446, 146]], "#62ff9a", 13, false);
  p.poly([[480, 112], [600, 112], [600, 168], [480, 168]], "#62ff9a", 0);
  p.poly([[600, 92], [650, 140], [600, 188]], "#62ff9a", 0);
};

// ---------------- ep05 "Bekçi": Otto, the night watchman ----------------
export const OTTO: Outfit = { jacket: "#2f3b57", pants: "#262b36", boots: "#1c1a1e", hat: "cap", cap: "#1d2638", moustache: "#6a4a30", buttons: "#d9c26a", belt: "#3a2f25", build: "stout", skin: "#f1c9a4" };
/** Otto: stout, navy coat, peaked cap, big moustache; the left hand bandaged (a brown stain seeping through when
 *  stain > 0); handUp raises the bandaged hand; whistle = the brass whistle in his mouth */
export const ottoBody = (p: Pen, opts: FrontOpts & { handUp?: number; stain?: number; whistle?: boolean }) => {
  const seed = opts.seed ?? 9, light = opts.light ?? DEF_LIGHT;
  bodyFront(p, OTTO, { ...opts, mode: opts.mode ?? "stand", wave: opts.handUp !== undefined ? opts.handUp : undefined, seed, light,
    expr: opts.whistle ? "whistle" : opts.expr });
  const G = geomOf(OTTO, seed, opts.facing ?? 0), { u, HH, chin, Ta, tcx, hc } = G;
  p.rot = null;
  const hand: [number, number] = opts.handUp !== undefined
    ? [tcx + 1.18 * Ta + 16 * u + 12 * u * opts.handUp, chin + 0.12 * HH - 0.6 * HH]
    : [tcx + (1.12 * Ta + 4 * u) + 3 * u, chin + 1.04 * HH];
  // bandage: a wrapped white mitten over the hand and wrist, a few wrap lines, the seeping stain
  const bw = 11 * u, bh = 13 * u;
  p.ell(hand[0], hand[1], bw, bh, "#f1eee6", 2.2 * u);
  for (let i = -1; i <= 1; i++) p.stroke([[hand[0] - bw * 0.9, hand[1] + i * 4 * u - 2 * u], [hand[0] + bw * 0.9, hand[1] + i * 4 * u + 2 * u]], 1.2 * u, "#b9b2a4");
  const st = opts.stain ?? 0.25;
  if (st > 0) p.ell(hand[0] + 2 * u, hand[1] + 2 * u, bw * 0.55 * st + 2 * u, bh * 0.45 * st + 2 * u, "#7a3a22", 0);
  if (opts.whistle) {
    p.poly([[300 - 5 * u, hc + 9 * u], [300 + 12 * u, hc + 8 * u], [300 + 13 * u, hc + 16 * u], [300 - 5 * u, hc + 16 * u]], "#d6b04a", 1.6 * u);
    p.stroke([[300 + 13 * u, hc + 12 * u], [300 + 22 * u, hc + 22 * u]], 1.4 * u, "#3a3020");
  }
};
/** ECU of Otto's bandaged hand (1000 x 1000): navy cuff, the wrapped mitten, a brown stain spreading through (0..1) */
export const bandageCU = (p: Pen, stain = 0.3) => {
  const cuff = blobPts(500, 1050, { a: 230, b: 260, nTop: 2.4, nBot: 2.4, egg: 0, asym: 0, rot: 0, noise: 0.01, seed: 51 });
  p.shadedFill(cuff, "#2f3b57", "#1f2840", rad(-120), 120); p.inkRing(cuff, 12, rad(60));
  const m = blobPts(500, 520, { a: 250, b: 330, nTop: 2.2, nBot: 2.6, egg: 0.12, asym: 0, rot: rad(-6), noise: 0.015, seed: 52 });
  p.shadedFill(m, "#f2efe7", "#cfc8b8", rad(-120), 120);
  const g = p.g;
  g.save(); p.path(m, true); g.clip();
  for (let i = 0; i < 9; i++) p.stroke([[220, 240 + i * 66], [780, 290 + i * 66]], 7, "#c2baa9");
  if (stain > 0) {
    const r = 60 + 190 * stain;
    const gr = g.createRadialGradient(560, 520, 0, 560, 520, r);
    gr.addColorStop(0, "rgba(96,40,24,0.95)"); gr.addColorStop(0.65, "rgba(122,58,34,0.75)"); gr.addColorStop(1, "rgba(122,58,34,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 1000, 1000);
    p.ell(560, 520, 26 * stain + 6, 20 * stain + 5, "#3b1d14", 0);
  }
  g.restore();
  p.inkRing(m, 14, rad(60));
  // a loose end of the bandage
  p.poly([[690, 760], [790, 820], [760, 860], [670, 800]], "#f2efe7", 8);
};

// ---------------- ep06 "Annemin Sesi": Mom (as an Echo, seen from behind) and Mira ----------------
export const MOM: Outfit = { jacket: "#a8475a", pants: "#3a3f52", boots: "#2a2228", hat: "hair", hair: "#3a2a22", skin: YANKI_SKIN, dress: "#4f5f82" };
/** Mom from behind: the cardigan, the dress, the back of her head with the bun (no face); tilt sways her */
export const momBack = (p: Pen, opts: { tilt?: number; headTilt?: number; seed?: number; light?: number }) => {
  const seed = opts.seed ?? 21, light = opts.light ?? DEF_LIGHT, ht = opts.headTilt ?? 0;
  bodyFront(p, MOM, { mode: "stand", expr: "neutral", blink: 1, tilt: opts.tilt ?? 0, headTilt: ht, seed, light });
  const G = geomOf(MOM, seed, 0), { u, hc, chin, H } = G;
  p.rot = [rad(ht), 300, chin, 0, 0];
  const hp = blobPts(300, hc - 2 * u, { ...H, a: H.a * 1.03, b: H.b * 1.02, seed: seed + 3 });
  p.shadedFill(hp, MOM.hair!, shade(MOM.hair!, 0.62), light, 0.5 * H.a);
  p.inkRing(hp, 3.4 * u, thickAngle(light));
  // a parting line and the bun at the crown, a few loose strands
  p.stroke([[300, hc - H.b * 0.95], [300 + 3 * u, hc - H.b * 0.2]], 1.4 * u, shade(MOM.hair!, 0.45));
  const bun = blobPts(300 + 4 * u, hc - H.b * 0.62, { a: 0.36 * H.a, b: 0.3 * H.a, nTop: 2.2, nBot: 2.2, egg: 0, asym: 0, rot: 0, noise: 0.02, seed: seed + 5 });
  p.shadedFill(bun, MOM.hair!, shade(MOM.hair!, 0.6), light, 0.2 * H.a); p.inkRing(bun, 2.6 * u, thickAngle(light));
  for (const s of [-1, 1]) p.stroke([[300 + s * 0.6 * H.a, hc + 0.2 * H.b], [300 + s * 0.68 * H.a, hc + 0.75 * H.b]], 1.2 * u, shade(MOM.hair!, 0.5));
  // the cardigan collar from behind
  p.rot = null;
  p.stroke([[300 - 0.32 * H.a, chin + 4 * u], [300, chin + 9 * u], [300 + 0.32 * H.a, chin + 4 * u]], 3 * u, shade(MOM.jacket, 0.7));
};
export const MIRA: Outfit = { jacket: "#e7a7bd", pants: "#e7a7bd", boots: "#f4f1ea", hat: "hair", hair: "#2b1d18", build: "kid", buttons: "#ffffff" };
export const miraBody = (p: Pen, opts: FrontOpts) => bodyFront(p, MIRA, { ...opts, mode: opts.mode ?? "stand", seed: opts.seed ?? 14 });

// ---------------- ep07B "Kaos" ----------------
/** Mom turned round: an Echo in her cardigan. Blank eyes, slack mouth (or open when she speaks), the bun on top */
export const momFront = (p: Pen, opts: FrontOpts & { speak?: boolean; aware?: number }) => {
  const seed = opts.seed ?? 21, ht = opts.headTilt ?? 6, light = opts.light ?? DEF_LIGHT;
  bodyFront(p, MOM, { ...opts, expr: opts.speak ? "shock" : "whistle", blink: 1, headTilt: ht, seed, light });
  const G = geomOf(MOM, seed, opts.facing ?? 0), { u, chin, hc, H } = G, fx = 300;
  p.rot = [rad(ht), 300, chin, 0, 0];
  const bun = blobPts(300, hc - H.b * 0.98, { a: 0.34 * H.a, b: 0.26 * H.a, nTop: 2.2, nBot: 2.2, egg: 0, asym: 0, rot: 0, noise: 0.02, seed: seed + 5 });
  p.shadedFill(bun, MOM.hair!, shade(MOM.hair!, 0.6), light, 0.2 * H.a); p.inkRing(bun, 2.6 * u, thickAngle(light));
  for (const s of [-1, 1]) {
    p.ell(fx + s * 13 * u, hc + 2 * u, 9 * u, 5.5 * u, "#5e6a5e", 0);
    p.ell(fx + s * 13 * u, hc, 7.5 * u, 6 * u, "#e9efe2", 2.2 * u);
    if (opts.aware) p.ell(fx + s * 13 * u - 1 * u, hc + 0.5 * u, 2.8 * u * opts.aware, 3 * u * opts.aware, "#16181c", 0);
  }
  for (let i = 0; i < 3; i++) p.stroke([[fx - 22 * u, hc + 6 * u + i * 5 * u], [fx - 30 * u, hc + 14 * u + i * 6 * u]], 1.2 * u, "#4b5a55");
  p.rot = null;
};
/** the Somna-7 box in a small hand (1000 x 1000): white carton, blue band, the name, a pharmacy sticker */
export const somnaBoxCU = (p: Pen) => {
  const skin = "#f3d2b2", sh = "#d6a988";
  p.g.save(); p.g.translate(500, 500); p.g.rotate(rad(-8)); p.g.translate(-500, -500);
  const box = rrect(200, 260, 800, 700, 14);
  p.gradFill(box, "#f6f8fa", "#d7dde3", rad(-140)); p.poly(box, null, 12);
  p.poly([[200, 260], [800, 260], [760, 200], [240, 200]], "#e9edf1", 10);          // top flap
  p.poly(rrect(200, 380, 800, 470, 0), "#3a6fc4", 0);
  const g = p.g; g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#13233f"; g.font = "bold 118px Arial Black, Arial, sans-serif"; g.fillText("SOMNA-7", 500, 320);
  g.fillStyle = "#ffffff"; g.font = "bold 40px Arial, sans-serif"; g.fillText("10 mg  ·  30", 500, 427);
  g.fillStyle = "#4a5668"; g.font = "bold 30px Arial, sans-serif"; g.fillText("CORVEL", 500, 520);
  p.poly(rrect(520, 560, 770, 660, 10), "#ffffff", 6);                              // the pharmacy sticker, green cross
  p.poly([[565, 590], [585, 590], [585, 600], [595, 600], [595, 620], [585, 620], [585, 630], [565, 630], [565, 620], [555, 620], [555, 600], [565, 600]], "#2fbf6a", 0);
  g.fillStyle = "#2a3440"; g.font = "bold 26px Arial, sans-serif"; g.fillText("Rx", 690, 610);
  p.g.restore();
  for (const [x, y, a] of [[180, 470, 10], [170, 580, 0], [185, 690, -10]] as const) {
    const f = blobPts(x, y, { a: 70, b: 46, nTop: 2.2, nBot: 2.2, egg: 0.05, asym: 0, rot: rad(a), noise: 0.01, seed: 40 + y });
    p.shadedFill(f, skin, sh, rad(-120), 60); p.inkRing(f, 10, rad(60));
  }
  const th = blobPts(820, 640, { a: 60, b: 120, nTop: 2.2, nBot: 2.2, egg: 0.1, asym: 0, rot: rad(20), noise: 0.01, seed: 44 });
  p.shadedFill(th, skin, sh, rad(-120), 100); p.inkRing(th, 11, rad(60));
  p.poly([[600, 1000], [1000, 1000], [1000, 760], [860, 740]], "#e7a7bd", 12);        // her pink pajama sleeve
};

// ---------------- ep08 "Kayıt" ----------------
export const SOLDIER: Outfit = { jacket: "#4b5a3a", pants: "#3d4433", boots: "#1c1a1e", hat: "cap", cap: "#38432c", build: "adult", belt: "#2a2a22", rifle: true, skin: "#e9c4a0" };
/** Ward's pocket voice recorder in his hand (1000 x 1000): LCD with a moving level meter while it plays, red LED */
export const recorderCU = (p: Pen, playing: boolean, t: number) => {
  const skin = "#efc6a2", sh = "#c9987a", g = p.g;
  p.g.save(); p.g.translate(500, 520); p.g.rotate(rad(6)); p.g.translate(-500, -520);
  const body = rrect(330, 120, 670, 900, 70);
  p.gradFill(body, "#3b3f48", "#1b1d23", rad(-140)); p.poly(body, null, 12);
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) p.dot(395 + c * 35, 175 + r * 28, 7, "#0d0e12");      // speaker grille
  p.dot(625, 160, 14, playing ? "#ff2a2a" : "#4a1414");                                                     // LED
  if (playing) { g.save(); g.globalAlpha = 0.35; p.dot(625, 160, 30, "#ff5a5a"); g.restore(); }
  const lcd = rrect(380, 320, 620, 520, 16);
  p.poly(lcd, "#9fc28a", 8);
  g.fillStyle = "#1d2a18"; g.textAlign = "left"; g.textBaseline = "middle"; g.font = "bold 40px 'Courier New', monospace";
  const secs = playing ? Math.floor(t) % 60 : 0;
  g.fillText(`${playing ? "▶" : "■"} 00:${String(secs).padStart(2, "0")}`, 398, 360);
  for (let i = 0; i < 9; i++) {
    const h = playing ? 18 + 70 * Math.abs(Math.sin(t * 7.3 + i * 1.7) * Math.sin(t * 2.1 + i * 0.6)) : 6;
    g.fillStyle = "#1d2a18"; g.fillRect(400 + i * 24, 500 - h, 16, h);
  }
  // buttons: rec, play, stop
  p.ell(420, 640, 34, 34, "#2b2e36", 6); p.dot(420, 640, 14, "#c0262e");
  p.ell(500, 640, 34, 34, "#2b2e36", 6); p.poly([[490, 624], [490, 656], [516, 640]], "#e8e8e8", 0);
  p.ell(580, 640, 34, 34, "#2b2e36", 6); p.poly(rrect(568, 628, 592, 652, 2), "#e8e8e8", 0);
  p.stroke([[380, 760], [620, 760]], 6, "#2a2d34"); p.stroke([[380, 800], [620, 800]], 6, "#2a2d34");
  p.g.restore();
  // his fingers round the left side, the thumb on play
  for (const [x, y, a] of [[300, 450, 10], [290, 560, 0], [300, 670, -10], [320, 780, -15]] as const) {
    const f = blobPts(x, y, { a: 62, b: 42, nTop: 2.2, nBot: 2.2, egg: 0.05, asym: 0, rot: rad(a), noise: 0.01, seed: 50 + y });
    p.shadedFill(f, skin, sh, rad(-120), 60); p.inkRing(f, 10, rad(60));
  }
  const th = blobPts(playing ? 560 : 650, playing ? 700 : 760, { a: 55, b: 120, nTop: 2.2, nBot: 2.2, egg: 0.1, asym: 0, rot: rad(-35), noise: 0.01, seed: 55 });
  p.shadedFill(th, skin, sh, rad(-120), 100); p.inkRing(th, 11, rad(60));
  p.poly([[0, 1000], [420, 1000], [380, 840], [0, 800]], "#e3e7ea", 12);   // white coat cuff
  p.ell(160, 900, 50, 30, BLOOD, 0);
};

// ---------------- ep09 "Yankı" (the sewer) ----------------
/** a small dark figure far down the tunnel: kid-sized silhouette, only two pale eyes */
export const shadowKid = (p: Pen) => {
  const o: Outfit = { jacket: "#07080c", pants: "#07080c", boots: "#07080c", hat: "hair", hair: "#050608", build: "kid", skin: "#0a0b10" };
  bodyFront(p, o, { mode: "stand", expr: "neutral", blink: 1, headTilt: 10, seed: 14 });
  const G = geomOf(o, 14, 0), { u, hc, chin } = G;
  p.rot = [rad(10), 300, chin, 0, 0];
  for (const s of [-1, 1]) p.ell(300 + s * 13 * u, hc, 6 * u, 4.5 * u, "#e9efe2", 0);
  p.rot = null;
};
/** two pale eyes glowing in the dark (soft fx card, 256 x 128) */
export const eyesGlow = (p: Pen) => {
  const g = p.g;
  for (const x of [88, 168]) {
    const gr = g.createRadialGradient(x, 64, 0, x, 64, 40); gr.addColorStop(0, "rgba(235,245,225,1)"); gr.addColorStop(0.25, "rgba(220,235,210,0.8)"); gr.addColorStop(1, "rgba(200,220,200,0)");
    g.fillStyle = gr; g.fillRect(x - 40, 24, 80, 80);
  }
};

// ---------------- ep10 "Kontrol Noktası" ----------------
/** insert: Ward's bloodied hands pushing the white antidote case forward (1000 x 1000 design) */
export const bagHandCU = (p: Pen, push: number) => {
  const skin = "#efc6a2", sh = "#c9987a", g = p.g;
  g.save(); g.translate(0, 60 * (1 - push)); g.translate(500, 520); g.rotate(rad(-5)); g.translate(-500, -520);
  p.band([[400, 250], [400, 170], [600, 170], [600, 250]], "#4a525c", 26, 9, "round");          // handle
  const body = rrect(220, 240, 780, 760, 40);
  p.gradFill(body, "#f4f6f7", "#c9d0d6", rad(-120)); p.poly(body, null, 12);
  p.stroke([[220, 330], [780, 330]], 8, "#9aa3ab");
  for (const x of [260, 740]) p.poly(rrect(x - 22, 300, x + 22, 360, 6), "#7f8890", 6);         // latches
  p.poly([[460, 420], [540, 420], [540, 480], [600, 480], [600, 560], [540, 560], [540, 620], [460, 620], [460, 560], [400, 560], [400, 480], [460, 480]], "#2fbf6a", 8);
  g.fillStyle = "#2a3036"; g.font = "bold 40px 'Courier New', monospace"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("S-7  ×3", 500, 700);
  p.ell(700, 420, 40, 22, BLOOD, 0); p.ell(300, 660, 26, 16, BLOOD, 0);
  for (const [x, y, a] of [[230, 480, 20], [215, 580, 5], [235, 680, -10], [770, 470, -20], [785, 575, -5], [765, 680, 10]] as const) {
    const f = blobPts(x, y, { a: 60, b: 40, nTop: 2.2, nBot: 2.2, egg: 0.05, asym: 0, rot: rad(a), noise: 0.01, seed: 60 + y + x });
    p.shadedFill(f, skin, sh, rad(-120), 60); p.inkRing(f, 10, rad(60));
  }
  p.poly([[0, 1000], [260, 1000], [210, 790], [0, 760]], "#e3e7ea", 12); p.poly([[1000, 1000], [740, 1000], [790, 790], [1000, 760]], "#e3e7ea", 12);
  p.ell(120, 880, 50, 30, BLOOD, 0);
  g.restore();
};

// ---------------- ep11 "Hastane" ----------------
/** Ward as an Echo: his bloody coat, grey skin, blank eyes, the head hanging to one side */
export const wardEcho = (p: Pen, sway = 0) => {
  const o: Outfit = { ...SELIM, skin: "#9aa898" }, ht = 18 + sway, seed = 3;
  bodyFront(p, o, { mode: "stand", expr: "whistle", blink: 1, headTilt: ht, seed });
  const G = geomOf(o, seed, 0), { u, chin, hc, HH, Ta, tcx } = G;
  p.poly([[tcx - 0.2 * Ta, chin + 0.05 * HH], [tcx + 0.3 * Ta, chin + 0.05 * HH], [tcx + 0.25 * Ta, chin + 0.7 * HH], [tcx - 0.1 * Ta, chin + 0.8 * HH]], BLOOD, 0);
  p.ell(tcx + 0.3 * Ta, chin + 0.1 * HH, 14 * u, 9 * u, BLOOD_D, 0);
  p.rot = [rad(ht), 300, chin, 0, 0];
  for (const s of [-1, 1]) { p.ell(300 + s * 13 * u, hc + 2 * u, 9 * u, 5.5 * u, "#5e6a5e", 0); p.ell(300 + s * 13 * u, hc, 7.5 * u, 6 * u, "#e9efe2", 2.2 * u); }
  p.rot = null;
};

// ---------------- ep12 "Koğuş" ----------------
/** insert: the note taped inside the empty cabinet, Kross's sharp handwriting (1000 x 1000) */
export const noteCU = (p: Pen, lang: string) => {
  const g = p.g;
  g.fillStyle = "#3a4048"; g.fillRect(0, 0, 1000, 1000);                                  // cabinet back
  for (const y of [180, 820]) { p.poly([[0, y], [1000, y], [1000, y + 26], [0, y + 26]], "#c9d1d6", 6); }   // empty shelves
  g.save(); g.translate(500, 500); g.rotate(rad(-4)); g.translate(-500, -500);
  const pg = rrect(230, 260, 770, 760, 6);
  p.poly(pg, "#f3efe2", 8);
  for (let y = 340; y < 740; y += 52) p.stroke([[250, y], [750, y]], 2, "#b9c6d8");
  p.poly([[440, 236], [560, 236], [560, 286], [440, 286]], "rgba(220,220,200,0.7)", 0);   // tape
  g.fillStyle = "#1c2a5a"; g.textAlign = "center"; g.textBaseline = "middle";
  g.font = "italic bold 66px 'Segoe Script', 'Brush Script MT', cursive";
  g.fillText(lang === "en" ? "I took them all." : "Hepsini aldım.", 500, 460);
  g.font = "italic bold 58px 'Segoe Script', 'Brush Script MT', cursive";
  g.fillText("H. Kross", 560, 620);
  p.stroke([[420, 660], [700, 650]], 4, "#1c2a5a");
  g.restore();
};

// ---------------- ep13 "Doz" ----------------
/** insert: the back of Otto's hand, the bandage hanging loose, two crescents of teeth marks, dark veins (1000 x 1000) */
export const handBiteCU = (p: Pen, veins = 0.5) => {
  const skin = "#e2b48e", sh = "#b8876a", g = p.g;
  const cuff = blobPts(500, 1080, { a: 260, b: 260, nTop: 2.4, nBot: 2.4, egg: 0, asym: 0, rot: 0, noise: 0.01, seed: 61 });
  p.shadedFill(cuff, "#2f3b57", "#1f2840", rad(-120), 120); p.inkRing(cuff, 12, rad(60));
  const hand = blobPts(500, 520, { a: 270, b: 330, nTop: 2.3, nBot: 2.5, egg: 0.1, asym: 0, rot: rad(-8), noise: 0.015, seed: 62 });
  p.shadedFill(hand, skin, sh, rad(-120), 110);
  g.save(); p.path(hand, true); g.clip();
  for (const [x, y] of [[330, 170], [440, 140], [550, 140], [660, 170]] as const) p.stroke([[x, y + 140], [x - 6, y]], 9, "#c79a78");   // knuckle tendons
  const n = Math.round(6 + 10 * veins);
  for (let i = 0; i < n; i++) { const a = rad(-170 + (i * 340) / n), r0 = 80, r1 = 130 + 140 * veins * (0.6 + 0.4 * Math.sin(i * 2.3)); p.stroke([[520 + Math.cos(a) * r0, 540 + Math.sin(a) * r0 * 0.8], [520 + Math.cos(a) * r1, 540 + Math.sin(a) * r1 * 0.8]], 7, VEIN); }
  p.ell(520, 540, 150, 105, "#a3405a", 0);                       // the bruise
  for (const [cy, s] of [[485, 1], [600, -1]] as const) for (let i = 0; i < 7; i++) {
    const a = rad(200 + i * 23), x = 520 + Math.cos(a) * 110, y = cy + s * Math.sin(a) * 40 * -1;
    p.ell(x, y, 15, 11, SCAB, 3); p.dot(x, y, 5, BLOOD_L);
  }
  g.restore(); p.inkRing(hand, 14, rad(60));
  // the unwound bandage hanging over the wrist, stained
  p.poly([[180, 760], [820, 720], [840, 820], [200, 870]], "#f2efe7", 10);
  p.poly([[700, 800], [820, 790], [800, 990], [690, 1000]], "#f2efe7", 10);
  p.ell(560, 790, 90, 30, "#7a3a22", 0);
};
/** insert: the open case, three VOX-0 vials in grey foam (1000 x 1000) */
export const vialsCU = (p: Pen, lift = 0) => {
  const g = p.g;
  p.poly([[0, 0], [1000, 0], [1000, 1000], [0, 1000]], "#d7dde1", 0);
  p.poly(rrect(70, 140, 930, 900, 40), "#555c62", 10);                 // foam
  for (let i = 0; i < 3; i++) {
    const x = 240 + i * 260, y = 520 - (i === 1 ? lift * 120 : 0);
    p.poly(rrect(x - 70, 250, x + 70, 820, 40), "#30363b", 0);          // slot
    const v = rrect(x - 52, y - 230, x + 52, y + 260, 30);
    p.poly(v, "rgba(220,240,235,0.9)", 9);
    p.poly(rrect(x - 44, y - 60, x + 44, y + 250, 24), "#36d184", 0);   // the green liquid
    g.save(); g.globalAlpha = 0.5; p.poly(rrect(x - 30, y - 50, x - 12, y + 220, 8), "#c9ffe2", 0); g.restore();
    p.poly(rrect(x - 58, y - 290, x + 58, y - 220, 12), "#3a5bb8", 9);  // cap
    p.poly([[x - 44, y + 40], [x + 44, y + 40], [x + 44, y + 120], [x - 44, y + 120]], "#f4f4ee", 4);
    g.fillStyle = "#1c2a5a"; g.font = "bold 30px Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("VOX-0", x, y + 80);
  }
};

// ---------------- ep14 "Direktör" ----------------
export const KROSS: Outfit = { jacket: "#2b2f3c", pants: "#2b2f3c", boots: "#141418", hat: "hair", hair: "#b8b8bc", skin: "#ecc7a8", dress: "#3a3f4e" };
/** Director Helena Kross: dark suit, silver bob, thin rectangular glasses, pistol in hand (or a hand on the desk) */
export const krossBody = (p: Pen, opts: FrontOpts & { gun?: boolean }) => {
  const seed = opts.seed ?? 41;
  bodyFront(p, KROSS, { ...opts, mode: opts.mode ?? "stand", seed, prop: opts.gun ? "pistol" : null });
  const G = geomOf(KROSS, seed, opts.facing ?? 0), { u, hc, chin, HH, Ta, tcx } = G;
  p.rot = opts.headTilt ? [rad(opts.headTilt), 300, chin, 0, 0] : null;
  for (const s of [-1, 1]) p.poly([[300 + s * 5 * u, hc - 5 * u], [300 + s * 24 * u, hc - 5 * u], [300 + s * 24 * u, hc + 6 * u], [300 + s * 5 * u, hc + 6 * u]], null, 2 * u);
  p.stroke([[300 - 5 * u, hc - 2 * u], [300 + 5 * u, hc - 2 * u]], 2 * u);
  p.rot = null;
  // white blouse collar and a name badge
  p.poly([[tcx - 0.3 * Ta, chin + 0.02 * HH], [tcx + 0.3 * Ta, chin + 0.02 * HH], [tcx, chin + 0.25 * HH]], "#eef0f2", 2 * u);
  p.poly([[tcx - 0.62 * Ta, chin + 0.3 * HH], [tcx - 0.25 * Ta, chin + 0.3 * HH], [tcx - 0.25 * Ta, chin + 0.4 * HH], [tcx - 0.62 * Ta, chin + 0.4 * HH]], "#f4f4ee", 1.5 * u);
};

/** a pistol lying on its side (1000 x 500), for a flat card on the floor */
export const pistolFloor = (p: Pen) => {
  p.poly([[560, 250], [710, 250], [770, 470], [610, 470]], "#4a5059", 14);
  p.poly([[200, 150], [740, 150], [740, 270], [200, 270]], "#666d79", 14);
  p.band([[560, 270], [480, 350], [580, 360]], "#4a5059", 18, 6, "round");
  p.band([[240, 180], [700, 180]], "#b4bcc8", 10, 0, "round");
  p.ell(200, 210, 14, 34, "#000000", 0);
};
/** insert (1000 x 1000): Mira's forearm across the frame, sleeve pushed up, a glass cut; `blue` 0..1 tints its edges */
export const armCutCU = (p: Pen, blue = 0) => {
  const skin = "#efc6a2", sh = "#c9987a", g = p.g;
  const arm: [number, number][] = [[-40, 430], [1040, 380], [1040, 640], [-40, 700]];
  p.shadedFill(arm, skin, sh, rad(-110), 140);
  g.save(); p.path(arm, true); g.clip();
  if (blue > 0) {   // the bruise spreading from the edges of the cut
    const gr = g.createRadialGradient(520, 540, 20, 520, 540, 120 + 160 * blue);
    gr.addColorStop(0, `rgba(80,70,140,${(0.75 * blue).toFixed(3)})`); gr.addColorStop(0.6, `rgba(90,90,160,${(0.4 * blue).toFixed(3)})`); gr.addColorStop(1, "rgba(90,90,160,0)");
    g.fillStyle = gr; g.fillRect(0, 300, 1000, 500);
    const n = Math.round(4 + 10 * blue);
    for (let i = 0; i < n; i++) { const a = rad(-170 + (i * 340) / n), r1 = 90 + 120 * blue * (0.6 + 0.4 * Math.sin(i * 2.1)); p.stroke([[520 + Math.cos(a) * 50, 540 + Math.sin(a) * 30], [520 + Math.cos(a) * r1, 540 + Math.sin(a) * r1 * 0.55]], 6, "#5b5a9a"); }
  }
  p.stroke([[380, 585], [470, 548], [560, 530], [660, 500]], 16, "#7a1a22");          // the cut
  p.stroke([[392, 580], [470, 552], [560, 534], [650, 505]], 6, "#d9445a");
  for (const [x, y] of [[430, 600], [600, 560], [520, 590]] as const) p.ell(x, y, 8, 18, "#b0263a", 0);   // drips
  g.restore(); p.inkRing(arm, 14, rad(60));
  // the pink sleeve pushed up on the left, her other hand gripping the wrist on the right
  const sleeve: [number, number][] = [[-40, 400], [210, 395], [240, 560], [215, 730], [-40, 730]];
  p.shadedFill(sleeve, "#e7a7bd", "#b97f95", rad(-110), 90); p.inkRing(sleeve, 12, rad(60));
  const hand = blobPts(860, 560, { a: 150, b: 190, nTop: 2.3, nBot: 2.4, egg: 0.1, asym: 0, rot: rad(10), noise: 0.015, seed: 71 });
  p.shadedFill(hand, skin, sh, rad(-120), 110); p.inkRing(hand, 13, rad(60));
  for (const y of [470, 535, 600]) p.stroke([[780, y], [860, y + 10]], 8, "#c79a78");
};
/** the Corvel FM night presenter, an Echo: seated, headphones on; `stare` 0..1 puts pupils in the blank eyes */
export const keeperBody = (p: Pen, opts: FrontOpts & { stare?: number }) => {
  const v = 4, seed = opts.seed ?? 6, ht = opts.headTilt ?? 0;
  yankiBody(p, v, { ...opts, mode: opts.mode ?? "sit", headTilt: ht, seed });
  const o = yankiOutfit(v), G = geomOf(o, seed, 0, (opts.mode ?? "sit") === "sit"), { u, hc, H, chin } = G;
  p.rot = [rad(ht), 300, chin, 0, 0];
  const pts: [number, number][] = [];
  for (let i = 0; i <= 16; i++) { const a = Math.PI + (i / 16) * Math.PI; pts.push([300 + Math.cos(a) * H.a * 1.04, hc - 6 * u + Math.sin(a) * H.b * 1.08]); }
  p.band(pts, "#2a2c32", 7 * u, 2.2 * u, "round");
  for (const s of [-1, 1]) { p.ell(300 + s * H.a * 1.0, hc + 2 * u, 11 * u, 19 * u, "#2a2c32", 2.4 * u); p.ell(300 + s * H.a * 1.0, hc + 2 * u, 5 * u, 11 * u, "#4a4e58", 0); }
  if (opts.stare) for (const s of [-1, 1]) p.ell(300 + s * 13 * u, hc + 0.5 * u, 2.8 * u * opts.stare, 3 * u * opts.stare, "#16181c", 0);
  p.rot = null;
};

/** a small VOX-0 vial on its own (falling), 300 x 600 canvas, glass catching the bulb */
export const vialSmall = (p: Pen) => {
  const body = rrect(90, 150, 210, 540, 40);
  p.gradFill(body, "rgba(225,242,250,0.97)", "rgba(140,185,200,0.97)", rad(-160)); p.poly(body, null, 10);
  p.poly(rrect(80, 90, 220, 160, 12), "#9aa6b0", 9); p.poly(rrect(105, 55, 195, 95, 10), "#3fa9c4", 7);
  p.poly(rrect(100, 300, 200, 400, 8), "#ffffff", 6);
  p.poly(rrect(100, 470, 200, 520, 14), "#57c6dc", 0);
  p.stroke([[110, 180], [110, 450]], 8, "rgba(255,255,255,0.8)");
};
/** the vial breaking on boards: glass shards flying out and a spreading blue-green puddle; 800 x 400 canvas, t 0..1 */
export const vialShards = (p: Pen, t: number) => {
  const e = 1 - (1 - t) ** 3;
  const pud = blobPts(400, 300, { a: 60 + 230 * e, b: 18 + 60 * e, nTop: 2.2, nBot: 2.2, egg: 0.05, asym: 0.1, rot: 0, noise: 0.06, seed: 31 });
  p.poly(pud, "rgba(87,198,220,0.85)", 5);
  for (let i = 0; i < 11; i++) {
    const a = rad(-170 + i * 16 + 7 * (i % 3)), d = 30 + 300 * e * (0.6 + 0.4 * ((i * 7) % 5) / 5), x = 400 + d * Math.cos(a), y = 300 + d * 0.5 * Math.sin(a) - 120 * Math.sin(Math.PI * Math.min(1, t * 1.6)) * (i % 2);
    const s = 16 + (i % 3) * 9;
    p.poly([[x - s, y + s * 0.4], [x + s * 0.3, y - s], [x + s, y + s * 0.6]], i % 4 === 0 ? "#9aa6b0" : "rgba(220,240,248,0.95)", 5);
  }
};

// ---------------- ep21 "Son Doz" ----------------
/** insert: the open bag, one VOX-0 vial left in it; a soldier's gloved hand reaches down toward it (reach 0..1); 1000 x 1000 */
export const bagVialsCU = (p: Pen, reach = 0, empty = false) => {
  const g = p.g;
  p.poly([[0, 0], [1000, 0], [1000, 1000], [0, 1000]], "#5a5040", 0);
  p.poly(rrect(60, 180, 940, 1000, 60), "#2a241c", 10);                // the bag's dark mouth
  p.poly([[40, 170], [960, 150], [980, 250], [20, 260]], "#7a6a50", 10); // the canvas flap edge
  p.poly(rrect(160, 560, 330, 900, 30), "#3a3228", 0); p.poly(rrect(680, 600, 860, 920, 30), "#3a3228", 0);   // empty foam slots
  const x = 500, y = 620;
  if (empty) p.poly(rrect(x - 85, y - 230, x + 85, y + 290, 30), "#3a3228", 0);   // the last slot, empty too
  const v = rrect(x - 60, y - 200, x + 60, y + 260, 40);
  if (!empty) {
  p.gradFill(v, "rgba(225,242,250,0.97)", "rgba(140,185,200,0.97)", rad(-160)); p.poly(v, null, 9);
  p.poly(rrect(x - 66, y - 270, x + 66, y - 195, 14), "#9aa6b0", 8); p.poly(rrect(x - 40, y - 310, x + 40, y - 268, 10), "#3fa9c4", 7);
  p.poly(rrect(x - 50, y - 30, x + 50, y + 90, 8), "#ffffff", 5);
  g.fillStyle = "#1d2a36"; g.font = "bold 34px Arial Black, Arial"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("VOX-0", x, y + 30);
  p.poly(rrect(x - 50, y + 170, x + 50, y + 240, 20), "#57c6dc", 0);
  }
  // the glove coming down from the top, open, palm up
  const gy = -160 + 330 * reach, gx = 640;
  p.poly([[gx - 80, gy - 40], [gx + 120, gy - 60], [gx + 170, -200], [gx - 40, -200]], "#4b5a3a", 12);   // the sleeve
  const gl = blobPts(gx + 20, gy + 40, { a: 150, b: 110, nTop: 2.2, nBot: 2.3, egg: 0.1, asym: 0, rot: rad(-15), noise: 0.015, seed: 81 });
  p.shadedFill(gl, "#2a2c26", "#16170f", rad(-120), 90); p.inkRing(gl, 12, rad(60));
  for (let i = 0; i < 4; i++) p.stroke([[gx - 70 + i * 45, gy + 110], [gx - 80 + i * 48, gy + 190 - Math.abs(i - 1.5) * 20]], 30, "#22241e");
};
/** insert: Mira's forearm, the sleeve pushed back: not a cut, a bite, the bruise blue (1000 x 1000) */
export const armBiteCU = (p: Pen, blue = 1) => {
  const skin = "#efc6a2", sh = "#c9987a", g = p.g;
  const arm: [number, number][] = [[-40, 430], [1040, 380], [1040, 640], [-40, 700]];
  p.shadedFill(arm, skin, sh, rad(-110), 140);
  g.save(); p.path(arm, true); g.clip();
  const gr = g.createRadialGradient(520, 540, 20, 520, 540, 140 + 180 * blue);
  gr.addColorStop(0, `rgba(80,70,140,${(0.8 * blue).toFixed(3)})`); gr.addColorStop(0.6, `rgba(90,90,160,${(0.45 * blue).toFixed(3)})`); gr.addColorStop(1, "rgba(90,90,160,0)");
  g.fillStyle = gr; g.fillRect(0, 300, 1000, 500);
  const n = Math.round(6 + 10 * blue);
  for (let i = 0; i < n; i++) { const a = rad(-170 + (i * 340) / n), r1 = 110 + 150 * blue * (0.6 + 0.4 * Math.sin(i * 2.1)); p.stroke([[520 + Math.cos(a) * 70, 540 + Math.sin(a) * 40], [520 + Math.cos(a) * r1, 540 + Math.sin(a) * r1 * 0.55]], 6, "#5b5a9a"); }
  for (const [cy, s] of [[505, 1], [580, -1]] as const) for (let i = 0; i < 7; i++) {
    const a = rad(200 + i * 23), x = 520 + Math.cos(a) * 110, y = cy + s * Math.sin(a) * 26 * -1;
    p.ell(x, y, 14, 10, SCAB, 3); p.dot(x, y, 5, BLOOD_L);
  }
  g.restore(); p.inkRing(arm, 14, rad(60));
  const sleeve: [number, number][] = [[-40, 400], [210, 395], [240, 560], [215, 730], [-40, 730]];
  p.shadedFill(sleeve, "#e7a7bd", "#b97f95", rad(-110), 90); p.inkRing(sleeve, 12, rad(60));
  const hand = blobPts(860, 560, { a: 150, b: 190, nTop: 2.3, nBot: 2.4, egg: 0.1, asym: 0, rot: rad(10), noise: 0.015, seed: 71 });
  p.shadedFill(hand, skin, sh, rad(-120), 110); p.inkRing(hand, 13, rad(60));
  for (const y of [470, 535, 600]) p.stroke([[780, y], [860, y + 10]], 8, "#c79a78");
};
/** insert: Alex's own hand, palm down, white cuff; blue veins climbing from the wrist (veins 0..1); 1000 x 1100 */
export const alexHandCU = (p: Pen, veins = 0) => {
  const skin = "#f3d2b2", sh = "#d1a888", g = p.g;
  const cuff = blobPts(500, 1080, { a: 260, b: 240, nTop: 2.4, nBot: 2.4, egg: 0, asym: 0, rot: 0, noise: 0.01, seed: 91 });
  p.shadedFill(cuff, "#eef0f1", "#c4c8cc", rad(-120), 120); p.inkRing(cuff, 12, rad(60));
  const hand = blobPts(500, 540, { a: 270, b: 330, nTop: 2.3, nBot: 2.5, egg: 0.1, asym: 0, rot: rad(-6), noise: 0.015, seed: 92 });
  p.shadedFill(hand, skin, sh, rad(-120), 110);
  g.save(); p.path(hand, true); g.clip();
  for (const [x, y] of [[330, 190], [440, 160], [550, 160], [660, 190]] as const) p.stroke([[x, y + 140], [x - 6, y]], 9, "#d4a888");
  // veins: five dark-blue lines climbing from the wrist, forking near the knuckles
  const top = 900 - 640 * veins;
  for (let i = 0; i < 5; i++) {
    const x0 = 380 + i * 60, pts: [number, number][] = [];
    for (let y = 920; y >= Math.max(top, 230); y -= 30) pts.push([x0 + 14 * Math.sin(y * 0.025 + i * 1.9) + (x0 - 500) * (920 - y) / 1400, y]);
    if (pts.length > 1) { p.stroke(pts, 9, "#3c4c9a"); const m = pts[Math.floor(pts.length * 0.6)]; if (pts.length > 8) p.stroke([m, [m[0] + (i % 2 ? 40 : -40), m[1] - 90]], 6, "#3c4c9a"); }
  }
  if (veins > 0) { const gr = g.createRadialGradient(500, 900, 30, 500, 900, 200 + 400 * veins); gr.addColorStop(0, `rgba(70,80,150,${(0.35 * veins).toFixed(3)})`); gr.addColorStop(1, "rgba(70,80,150,0)"); g.fillStyle = gr; g.fillRect(0, 0, 1000, 1100); }
  g.restore(); p.inkRing(hand, 14, rad(60));
};

/** ep22D: two hands holding on: Alex's from the left (white sleeve), Mira's smaller one from the right (pink sleeve) */
export const handsCU = (p: Pen) => {
  const skin = "#f3d2b2", sh = "#d1a888";
  // forearms
  p.stroke([[60, 1120], [250, 860], [380, 680]], 150, INK); p.stroke([[60, 1120], [250, 860], [380, 680]], 126, "#eef0f1");
  p.stroke([[960, 1130], [800, 900], [650, 720]], 116, INK); p.stroke([[960, 1130], [800, 900], [650, 720]], 94, "#e7a7bd");
  const cuffA = blobPts(330, 740, { a: 120, b: 95, nTop: 2.4, nBot: 2.4, egg: 0, asym: 0, rot: rad(-40), noise: 0.01, seed: 93 });
  p.shadedFill(cuffA, "#eef0f1", "#c4c8cc", rad(-120), 60); p.inkRing(cuffA, 12, rad(60));
  const cuffM = blobPts(690, 760, { a: 92, b: 74, nTop: 2.4, nBot: 2.4, egg: 0, asym: 0, rot: rad(40), noise: 0.01, seed: 94 });
  p.shadedFill(cuffM, "#e7a7bd", "#c07f97", rad(-120), 50); p.inkRing(cuffM, 11, rad(60));
  // Alex's hand: palm toward her, fingers curling over the back of hers
  const hA = blobPts(470, 560, { a: 190, b: 150, nTop: 2.3, nBot: 2.4, egg: 0.1, asym: 0, rot: rad(-30), noise: 0.015, seed: 95 });
  p.shadedFill(hA, skin, sh, rad(-120), 90); p.inkRing(hA, 13, rad(60));
  // Mira's hand inside it
  const hM = blobPts(580, 560, { a: 140, b: 115, nTop: 2.3, nBot: 2.4, egg: 0.1, asym: 0, rot: rad(25), noise: 0.015, seed: 96 });
  p.shadedFill(hM, skin, sh, rad(-120), 70); p.inkRing(hM, 12, rad(60));
  // Alex's fingers wrapped over her knuckles, his thumb across the top
  for (const [x, y] of [[560, 470], [600, 520], [630, 575], [645, 630]] as const) { p.stroke([[x - 90, y - 10], [x, y]], 46, INK); p.stroke([[x - 90, y - 10], [x, y]], 34, skin); }
  p.stroke([[400, 470], [520, 430], [575, 445]], 50, INK); p.stroke([[400, 470], [520, 430], [575, 445]], 38, skin);
  // her small thumb over his
  p.stroke([[650, 470], [590, 420], [540, 410]], 40, INK); p.stroke([[650, 470], [590, 420], [540, 410]], 29, skin);
};

// ---------------- death 4 "Tünel" ----------------
/** the grab in the dark: Alex's open hand reaching up-right, a grey Echo hand closing round his wrist from the right */
export const wristGrabCU = (p: Pen, grip = 1) => {
  const skin = "#f3d2b2", sh = "#d1a888", gs = YANKI_SKIN, gsh = "#7d8a7a";
  // Alex: white sleeve from the bottom left, the hand open, fingers spread toward the dark
  p.stroke([[40, 1180], [260, 900], [420, 700]], 150, INK); p.stroke([[40, 1180], [260, 900], [420, 700]], 126, "#eef0f1");
  const cuff = blobPts(380, 740, { a: 112, b: 90, nTop: 2.4, nBot: 2.4, egg: 0, asym: 0, rot: rad(-40), noise: 0.01, seed: 97 });
  p.shadedFill(cuff, "#eef0f1", "#c4c8cc", rad(-120), 60); p.inkRing(cuff, 12, rad(60));
  p.stroke([[420, 690], [520, 560]], 118, INK); p.stroke([[420, 690], [520, 560]], 96, skin);      // the bare wrist
  const palm = blobPts(560, 470, { a: 130, b: 110, nTop: 2.3, nBot: 2.4, egg: 0.1, asym: 0, rot: rad(-35), noise: 0.015, seed: 98 });
  p.shadedFill(palm, skin, sh, rad(-120), 80); p.inkRing(palm, 12, rad(60));
  for (const [x, y, ang] of [[600, 340, -70], [670, 360, -50], [720, 410, -30], [740, 480, -10], [470, 420, -150]] as const) {
    const L = 120, ex = x + Math.cos(rad(ang)) * L, ey = y + Math.sin(rad(ang)) * L * 0.9;
    p.stroke([[x, y], [ex, ey]], 46, INK); p.stroke([[x, y], [ex, ey]], 34, skin);
  }
  // the Echo hand: a grey forearm in a dark, torn sleeve from the right; long fingers wrapped over the wrist
  const k = Math.max(0, Math.min(1, grip));
  const wx = 470 + 30 * (1 - k), wy = 640;
  p.stroke([[1000, 980], [820, 810], [wx + 130, wy + 40]], 140, INK);
  p.stroke([[1000, 980], [820, 810], [wx + 130, wy + 40]], 116, gs);
  p.stroke([[1000, 1000], [860, 880]], 170, INK); p.stroke([[1000, 1000], [860, 880]], 146, "#3e4048");
  for (let i = 0; i < 5; i++) p.stroke([[860 + i * 14, 880 - i * 8], [830 + i * 10, 860 - i * 22]], 10, INK);   // frayed cuff
  const back = blobPts(wx + 90, wy + 10, { a: 120, b: 92, nTop: 2.3, nBot: 2.4, egg: 0.1, asym: 0, rot: rad(20), noise: 0.03, seed: 99 });
  p.shadedFill(back, gs, gsh, rad(-120), 70); p.inkRing(back, 13, rad(60));
  // four long fingers curling over the top of the wrist, the thumb under it
  for (let i = 0; i < 4; i++) {
    const y0 = wy - 40 + i * 34, x0 = wx + 40;
    const tip = [x0 - 150 - 30 * k + i * 8, y0 - 30 + 70 * k + i * 6];
    const pts: [number, number][] = [[x0, y0], [x0 - 70, y0 - 50 + 10 * i], [tip[0], tip[1]]];
    p.stroke(pts, 44, INK); p.stroke(pts, 32, gs);
    p.stroke([[tip[0] - 4, tip[1] + 2], [tip[0] + 8, tip[1] - 6]], 18, "#4a4436");                // dirty nail
  }
  p.stroke([[wx + 60, wy + 70], [wx - 40, wy + 90], [wx - 110, wy + 60]], 48, INK); p.stroke([[wx + 60, wy + 70], [wx - 40, wy + 90], [wx - 110, wy + 60]], 36, gs);
};

// ---------------- ep22C "Sen" ----------------
/** someone turning: `turn` 0..1 greys the skin toward the Echo tone; past 0.5 the eyes go blank (sunken sockets, white) */
const turning = (p: Pen, base: Outfit, defSeed: number, turn: number, opts: FrontOpts) => {
  const o: Outfit = { ...base, skin: mix(base.skin ?? SKIN, YANKI_SKIN, Math.min(1, turn * 1.4)) };
  const blank = turn >= 0.5, seed = opts.seed ?? defSeed, ht = opts.headTilt ?? (blank ? 8 : 0), sit = opts.mode === "sit";
  bodyFront(p, o, { ...opts, mode: opts.mode ?? "stand", seed, headTilt: ht, ...(blank ? { expr: (opts.expr === "whistle" || opts.expr === "neutral" ? opts.expr : "whistle") as Expr, blink: 1 } : {}) });
  if (!blank) return;
  const G = geomOf(o, seed, 0, sit), { u, chin, hc } = G, fx = 300;
  p.rot = [rad(ht), 300, chin, 0, 0];
  for (const s of [-1, 1]) {
    p.ell(fx + s * 13 * u, hc + 2 * u, 9 * u, 5.5 * u, "#5e6a5e", 0);
    p.ell(fx + s * 13 * u, hc, 7.5 * u, 6 * u, "#e9efe2", 2.2 * u);
  }
  p.rot = null;
};
export const miraEcho = (p: Pen, turn: number, opts: FrontOpts) => turning(p, MIRA, 14, turn, opts);
/** Otto turning (death 5): the Echo greying and blank eyes, the bandaged hand kept (stain 0..1) */
export const ottoEcho = (p: Pen, turn: number, opts: FrontOpts & { stain?: number }) => {
  turning(p, OTTO, 9, turn, opts);
  const G = geomOf(OTTO, opts.seed ?? 9, opts.facing ?? 0), { u, HH, chin, Ta, tcx } = G;
  p.rot = null;
  const hand: [number, number] = [tcx + (1.12 * Ta + 4 * u) + 3 * u, chin + 1.04 * HH];
  const bw = 11 * u, bh = 13 * u;
  p.ell(hand[0], hand[1], bw, bh, "#e3ddd0", 2.2 * u);
  for (let i = -1; i <= 1; i++) p.stroke([[hand[0] - bw * 0.9, hand[1] + i * 4 * u - 2 * u], [hand[0] + bw * 0.9, hand[1] + i * 4 * u + 2 * u]], 1.2 * u, "#b9b2a4");
  const st = opts.stain ?? 1;
  p.ell(hand[0] + 2 * u, hand[1] + 2 * u, bw * 0.55 * st + 2 * u, bh * 0.45 * st + 2 * u, "#6a2a18", 0);
};
export const alexEcho = (p: Pen, turn: number, opts: FrontOpts) => turning(p, DENIZ, 6, turn, opts);
