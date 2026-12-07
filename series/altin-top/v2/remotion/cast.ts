// ALTIN TOP cast table (values from the series sheets tools/main.json + cast.json) and the card painter used by the
// episode engine: bodyFront + sheet extras (shirt/tie, gold V collar, number, a painted Atlas crest, captain band,
// the Golden Orb, tears, a beard and coat patches for the street years) + lip flaps.
import type { Pen, Outfit, FrontOpts, MouthK } from "../kapi/toon";
import { person, geo, type Extra } from "./toon";

export type CastDef = { o: Outfit; x?: Extra & { beard?: string; patch?: string; crestP?: boolean; numc?: string }; seed: number; head: number };
const JERSEY = (num: string) => ({ collar: "#d9a640", num, crestP: true });
export const CAST: Record<string, CastDef> = {
  A10: { o: { jacket: "#d8433a", pants: "#2f3a5a", boots: "#f4f1ea", hat: "hair", hair: "#5a3b2a", build: "kid", buttons: "none" }, seed: 3, head: 0.98 },
  A15: { o: { jacket: "#143456", pants: "#143456", boots: "#d8433a", hat: "hair", hair: "#5a3b2a", build: "teen", buttons: "none" }, x: JERSEY("19"), seed: 3, head: 1.22 },
  A24: { o: { jacket: "#143456", pants: "#d9a640", boots: "#d8433a", hat: "hair", hair: "#5a3b2a", buttons: "none" }, x: { ...JERSEY("9"), band: "#d8433a" }, seed: 3, head: 1.45 },
  AG: { o: { jacket: "#23232e", pants: "#23232e", boots: "#0b0b10", hat: "hair", hair: "#5a3b2a", buttons: "none" }, x: { shirt: "#f4f1ea", tie: "#d8433a" }, seed: 3, head: 1.45 },
  AS: { o: { jacket: "#3a3d4a", pants: "#2a2c34", boots: "#1d1b22", hat: "hair", hair: "#5a3b2a", buttons: "none" }, x: { shirt: "#f4f1ea" }, seed: 3, head: 1.45 },   // Anton in a suit (meetings)
  A30: { o: { jacket: "#6b6256", pants: "#4a4540", boots: "#3a2e26", hat: "hair", hair: "#4a3b2e", skin: "#ecd0b6" }, x: { beard: "#4a3b2e", patch: "#8a7f6a" }, seed: 3, head: 1.45 },
  M10: { o: { jacket: "#3a6fc4", pants: "#3b3f52", boots: "#f4f1ea", hat: "hair", hair: "#c4672e", build: "kid", skin: "#f5c9a0", buttons: "none" }, seed: 7, head: 0.98 },
  M15: { o: { jacket: "#143456", pants: "#143456", boots: "#3a6fc4", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", build: "teen", buttons: "none" }, x: JERSEY("18"), seed: 7, head: 1.22 },
  M24: { o: { jacket: "#143456", pants: "#d9a640", boots: "#3a6fc4", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", buttons: "none" }, x: JERSEY("8"), seed: 7, head: 1.45 },
  MD: { o: { jacket: "#f4f1ea", pants: "#1d1b22", boots: "#1d1b22", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", buttons: "none" }, x: { collar: "#1d1b22", num: "10", numc: "#1d1b22" }, seed: 7, head: 1.45 },  // Michael at Delta FC
  MG: { o: { jacket: "#2a3550", pants: "#2a3550", boots: "#0b0b10", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", buttons: "none" }, x: { shirt: "#f4f1ea", tie: "#3a6fc4" }, seed: 7, head: 1.45 },
  MC: { o: { jacket: "#4a5a6a", pants: "#2f3440", boots: "#2e2620", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", buttons: "none" }, seed: 7, head: 1.45 },       // Michael in a coat (adult, plain)
  M30: { o: { jacket: "#57524a", pants: "#3f3b36", boots: "#2e2620", hat: "hair", hair: "#8a4a26", skin: "#e9c8ae" }, x: { beard: "#8a4a26", patch: "#8a7f6a" }, seed: 7, head: 1.45 },
  LEON: { o: { jacket: "#7a5a3a", pants: "#3d3a36", boots: "#2e2620", hat: "cap", cap: "#4a5a3a", buttons: "#d9c7a0" }, seed: 11, head: 1.45 },
  BRUNO: { o: { jacket: "#4a5a6a", pants: "#2f3440", boots: "#2e2620", hat: "hair", hair: "#2a201a", moustache: "#2a201a", build: "stout", skin: "#c99067" }, seed: 12, head: 1.4 },
  STERN: { o: { jacket: "#2f4a3a", pants: "#2f4a3a", boots: "#1d1b22", hat: "hair", hair: "#9a9a9a", moustache: "#8a8a8a", build: "stout", buttons: "none" }, seed: 13, head: 1.4 },
  DUVAL: { o: { jacket: "#5b2a6e", pants: "#5b2a6e", boots: "#1d1b22", hat: "hair", hair: "#1d1b22", buttons: "none", skin: "#f5c9a0" }, x: { shirt: "#f4f1ea", tie: "#d9a640" }, seed: 14, head: 1.45 },
  MARA: { o: { jacket: "#c8607a", pants: "#2f3440", boots: "#1d1b22", hat: "hair", hair: "#e2c27a", buttons: "none", skin: "#ffe2c2" }, seed: 15, head: 1.45 },
  RUI: { o: { jacket: "#143456", pants: "#d9a640", boots: "#1d1b22", hat: "hair", hair: "#7a7a7a", build: "stout", buttons: "none", skin: "#c99067" }, x: { ...JERSEY("4"), band: "#d9a640" }, seed: 16, head: 1.4 },
  DANI: { o: { jacket: "#143456", pants: "#d9a640", boots: "#3aa860", hat: "hair", hair: "#2a201a", build: "teen", buttons: "none", skin: "#ecd0b6" }, x: JERSEY("27"), seed: 17, head: 1.22 },
  TEO: { o: { jacket: "#e8c45a", pants: "#3b5b9a", boots: "#f4f1ea", hat: "cap", cap: "#2a7a4b", build: "kid", buttons: "none" }, seed: 18, head: 0.98 },
  TEOG: { o: { jacket: "#1d1b22", pants: "#1d1b22", boots: "#0b0b10", hat: "hair", hair: "#3a2e26", buttons: "none" }, x: { shirt: "#f4f1ea", tie: "#2a7a4b" }, seed: 18, head: 1.45 },
  KEEP: { o: { jacket: "#4a8a5a", pants: "#2f3440", boots: "#f4f1ea", hat: "hair", hair: "#2a201a", build: "kid", skin: "#c99067", buttons: "none" }, seed: 22, head: 0.98 },
  KID1: { o: { jacket: "#e8853a", pants: "#2f3440", boots: "#f4f1ea", hat: "hair", hair: "#2a201a", build: "kid", buttons: "none" }, seed: 41, head: 0.98 },
  KID2: { o: { jacket: "#9a5ac4", pants: "#3b3f52", boots: "#f4f1ea", hat: "hair", hair: "#e2c27a", build: "kid", skin: "#ffe2c2", buttons: "none" }, seed: 42, head: 0.98 },
  KID3: { o: { jacket: "#3aa8a0", pants: "#2f3a5a", boots: "#f4f1ea", hat: "cap", cap: "#d8433a", build: "kid", skin: "#c99067", buttons: "none" }, seed: 43, head: 0.98 },
  KIDT: { o: { jacket: "#143456", pants: "#143456", boots: "#d9a640", hat: "hair", hair: "#2a201a", build: "teen", buttons: "none", skin: "#c99067" }, x: JERSEY("7"), seed: 44, head: 1.22 },
  KIDT2: { o: { jacket: "#143456", pants: "#143456", boots: "#f4f1ea", hat: "hair", hair: "#e2c27a", build: "teen", buttons: "none", skin: "#ffe2c2" }, x: JERSEY("11"), seed: 45, head: 1.22 },
  ATL: { o: { jacket: "#143456", pants: "#d9a640", boots: "#1d1b22", hat: "hair", hair: "#2a201a", buttons: "none", skin: "#c99067" }, x: JERSEY("5"), seed: 46, head: 1.45 },
  ATL2: { o: { jacket: "#143456", pants: "#d9a640", boots: "#1d1b22", hat: "hair", hair: "#e2c27a", buttons: "none" }, x: JERSEY("3"), seed: 47, head: 1.45 },
  OPP: { o: { jacket: "#f4f1ea", pants: "#7a1f2e", boots: "#1d1b22", hat: "hair", hair: "#3a2e26", buttons: "none" }, x: { collar: "#7a1f2e", num: "5", numc: "#7a1f2e" }, seed: 20, head: 1.45 },
  OPPK: { o: { jacket: "#e8c45a", pants: "#1d1b22", boots: "#1d1b22", hat: "hair", hair: "#1d1b22", buttons: "none" }, x: { num: "1", numc: "#1d1b22" }, seed: 21, head: 1.45 },
  REF: { o: { jacket: "#1d1b22", pants: "#1d1b22", boots: "#1d1b22", hat: "hair", hair: "#3a2e26", buttons: "none" }, seed: 23, head: 1.45 },
  BASKAN: { o: { jacket: "#2a2c34", pants: "#2a2c34", boots: "#1d1b22", hat: "hair", hair: "#d8d8d8", buttons: "none", build: "stout" }, x: { shirt: "#f4f1ea", tie: "#143456" }, seed: 24, head: 1.4 },
  YON: { o: { jacket: "#3a3d4a", pants: "#3a3d4a", boots: "#1d1b22", hat: "hair", hair: "#3a2e26", buttons: "none" }, x: { shirt: "#f4f1ea", tie: "#7a1f2e" }, seed: 25, head: 1.45 },
  GUV: { o: { jacket: "#1d1b22", pants: "#1d1b22", boots: "#1d1b22", hat: "cap", cap: "#1d1b22", buttons: "none", build: "stout", skin: "#c99067" }, seed: 26, head: 1.4 },
  KOMSU: { o: { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#9a9a9a", buttons: "none", dress: "#7b5ac9" }, seed: 27, head: 1.45 },
  ELENA: { o: { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a", buttons: "none" }, seed: 19, head: 1.45 },
  SUN: { o: { jacket: "#1d1b22", pants: "#1d1b22", boots: "#0b0b10", hat: "hair", hair: "#b8b0a8", buttons: "none", skin: "#f1c9a4" }, x: { shirt: "#f4f1ea", tie: "#1d1b22", bow: true }, seed: 21, head: 1.45 },
  NURSE: { o: { jacket: "#e8f0f0", pants: "#e8f0f0", boots: "#f4f1ea", hat: "hair", hair: "#2a201a", buttons: "none" }, seed: 28, head: 1.45 },
  CHEF: { o: { jacket: "#f4f1ea", pants: "#3b3f52", boots: "#1d1b22", hat: "hair", hair: "#2a201a", buttons: "none", build: "stout" }, seed: 29, head: 1.4 },
  // ---- v2 cast ----
  A19: { o: { jacket: "#143456", pants: "#d9a640", boots: "#d8433a", hat: "hair", hair: "#5a3b2a", buttons: "none" }, x: JERSEY("9"), seed: 3, head: 1.45 },
  AI: { o: { jacket: "#4b1d6e", pants: "#f4f1ea", boots: "#d8433a", hat: "hair", hair: "#5a3b2a", buttons: "none" }, x: { collar: "#f4f1ea", num: "9" }, seed: 3, head: 1.45 },
  IMP: { o: { jacket: "#4b1d6e", pants: "#f4f1ea", boots: "#1d1b22", hat: "hair", hair: "#2a201a", buttons: "none", skin: "#c99067" }, x: { collar: "#f4f1ea", num: "6" }, seed: 48, head: 1.45 },
  ACOAT: { o: { jacket: "#2a2c34", pants: "#23232e", boots: "#0b0b10", hat: "hair", hair: "#5a3b2a", buttons: "none" }, x: { shirt: "#f4f1ea", tie: "#d8433a" }, seed: 3, head: 1.45 },
  M17: { o: { jacket: "#5a6a8a", pants: "#3b3f52", boots: "#5a4a3a", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", build: "teen", buttons: "none" }, seed: 7, head: 1.22 },
  MW: { o: { jacket: "#5a6a7a", pants: "#3f4a56", boots: "#3a2e26", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", buttons: "#c8c0a8" }, seed: 7, head: 1.45 },
  MK: { o: { jacket: "#ece8de", pants: "#3b3f52", boots: "#1d1b22", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", buttons: "none" }, x: { shirt: "#9ab4c8" }, seed: 7, head: 1.45 },
  MF: { o: { jacket: "#24262e", pants: "#24262e", boots: "#0b0b10", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", buttons: "none" }, x: { shirt: "#f4f1ea" }, seed: 7, head: 1.45 },
  MKIT: { o: { jacket: "#143456", pants: "#2f3440", boots: "#1d1b22", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", buttons: "none" }, x: { crestP: true, collar: "#d9a640" }, seed: 7, head: 1.45 },
  MCO: { o: { jacket: "#143456", pants: "#2f3440", boots: "#1d1b22", hat: "hair", hair: "#c4672e", skin: "#f5c9a0", buttons: "none" }, x: { crestP: true, collar: "#3a6fc4" }, seed: 7, head: 1.45 },
  CARLOS: { o: { jacket: "#7a5a3a", pants: "#3f3b36", boots: "#3a2e26", hat: "hair", hair: "#8a8a8a", moustache: "#6a6a6a", build: "stout", skin: "#ecc4a0", buttons: "#d9c7a0" }, seed: 31, head: 1.4 },
  DOC: { o: { jacket: "#f2f4f4", pants: "#3a3d4a", boots: "#1d1b22", hat: "hair", hair: "#5a5a5a", buttons: "none", skin: "#ecd0b6" }, x: { shirt: "#9ab4d8", tie: "#2a4a7a" }, seed: 32, head: 1.45 },
  WAITER: { o: { jacket: "#ece8de", pants: "#1d1b22", boots: "#1d1b22", hat: "hair", hair: "#2a201a", buttons: "none", skin: "#c99067" }, seed: 33, head: 1.45 },
  OFFI: { o: { jacket: "#143456", pants: "#143456", boots: "#1d1b22", hat: "cap", cap: "#143456", buttons: "none", skin: "#ffe2c2" }, x: { crestP: true }, seed: 34, head: 1.45 },
  SEC: { o: { jacket: "#1d1b22", pants: "#1d1b22", boots: "#0b0b10", hat: "hair", hair: "#1d1b22", buttons: "none", build: "stout", skin: "#c99067" }, x: { shirt: "#f4f1ea", tie: "#1d1b22" }, seed: 35, head: 1.4 },
  SEC2: { o: { jacket: "#1d1b22", pants: "#1d1b22", boots: "#0b0b10", hat: "hair", hair: "#3a2e26", buttons: "none", build: "stout" }, x: { shirt: "#f4f1ea", tie: "#1d1b22" }, seed: 36, head: 1.4 },
  PHOTO: { o: { jacket: "#5a5a62", pants: "#2f3440", boots: "#1d1b22", hat: "cap", cap: "#2a2c34", buttons: "none" }, seed: 37, head: 1.45 },
  PHOTO2: { o: { jacket: "#7a6a5a", pants: "#2f3440", boots: "#1d1b22", hat: "hair", hair: "#e2c27a", buttons: "none", skin: "#ffe2c2" }, seed: 38, head: 1.45 },
  MOURN: { o: { jacket: "#24262e", pants: "#24262e", boots: "#0b0b10", hat: "hair", hair: "#9a9a9a", buttons: "none", dress: "#24262e" }, seed: 39, head: 1.45 },
  MOURN2: { o: { jacket: "#2a2c34", pants: "#2a2c34", boots: "#0b0b10", hat: "hair", hair: "#3a2e26", buttons: "none" }, seed: 40, head: 1.45 },
  FAN: { o: { jacket: "#143456", pants: "#3b3f52", boots: "#1d1b22", hat: "hair", hair: "#2a201a", buttons: "none", skin: "#c99067" }, seed: 49, head: 1.45 },
  FAN2: { o: { jacket: "#d9a640", pants: "#2f3440", boots: "#1d1b22", hat: "cap", cap: "#143456", buttons: "none" }, seed: 50, head: 1.45 },
  VEND: { o: { jacket: "#8a5a34", pants: "#3b3f52", boots: "#3a2e26", hat: "cap", cap: "#d8433a", buttons: "none", build: "stout", skin: "#c99067", moustache: "#2a201a" }, seed: 51, head: 1.4 },
};

/** a small painted Atlas crest (navy shield, gold ring, a gold "A") */
const crest = (g: CanvasRenderingContext2D, x: number, y: number, s: number) => {
  g.save(); g.translate(x, y); g.scale(s / 100, s / 100);
  g.beginPath(); g.moveTo(-40, -45); g.lineTo(40, -45); g.lineTo(40, 5); g.quadraticCurveTo(40, 40, 0, 55); g.quadraticCurveTo(-40, 40, -40, 5); g.closePath();
  g.fillStyle = "#143456"; g.fill(); g.lineWidth = 8; g.strokeStyle = "#d9a640"; g.stroke();
  g.fillStyle = "#d9a640"; g.font = "800 58px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("A", 0, 2);
  g.restore();
};

export type Pose = { mode?: FrontOpts["mode"]; expr?: FrontOpts["expr"]; phase?: number; facing?: -1 | 0 | 1; wave?: number; tilt?: number; blink?: number;
  mouth?: MouthK; tears?: number; orb?: number; lift?: number; look?: number; headTilt?: number; knife?: number; crate?: number; crutch?: number; phone?: number; medal?: number; umbrella?: number };
export const drawCast = (p: Pen, k: string, s: Pose) => {
  const c = CAST[k] ?? CAST.ATL;
  const X: Extra = { ...(c.x ?? {}), crest: null, orb: s.orb, tears: s.tears };
  person(p, c.o, { seed: c.seed, mode: s.mode ?? "stand", expr: s.expr ?? "neutral", phase: s.phase ?? 0, facing: s.facing ?? 0, wave: s.wave, tilt: s.tilt,
    blink: s.blink, mouth: s.mouth, lift: s.lift, look: s.look, headTilt: s.headTilt }, X);
  const g = p.g, ex = c.x ?? {};
  const G = geo(c.o, { seed: c.seed, mode: s.mode ?? "stand", phase: s.phase ?? 0, facing: s.facing ?? 0 });
  if (ex.crestP) crest(g, G.cx - 0.5 * G.H.a, G.chin + 0.3 * G.HH, 0.42 * G.H.a);
  if (ex.beard) {   // stubble: a rough darker jaw band under the mouth
    g.save(); g.globalAlpha = 0.5; g.fillStyle = ex.beard;
    g.beginPath(); g.ellipse(G.fx, G.hc + 0.5 * G.H.b, 0.62 * G.H.a, 0.42 * G.H.b, 0, 0, Math.PI); g.fill(); g.restore();
  }
  if (ex.patch) {
    g.fillStyle = ex.patch; g.strokeStyle = "#0b0b10"; g.lineWidth = 2.5 * G.u;
    const px = G.cx - 0.55 * G.H.a, py = G.chin + 0.55 * G.HH; g.fillRect(px, py, 16 * G.u, 12 * G.u); g.strokeRect(px, py, 16 * G.u, 12 * G.u);
  }
  // ---- v2 props in hand ----
  const P2 = (pts: [number, number][], fill: string, w: number) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fillStyle = fill; g.fill(); g.lineWidth = w; g.strokeStyle = "#0b0b10"; g.lineJoin = "round"; g.stroke(); };
  const u = G.u, hx = G.cx + 0.95 * G.H.a + 18 * u;
  const arm = (hy: number) => { g.lineWidth = 5.2 * u; g.strokeStyle = c.o.jacket; g.lineCap = "round"; g.beginPath(); g.moveTo(G.cx + 0.7 * G.H.a, G.chin + 0.12 * G.HH); g.quadraticCurveTo(hx + 12 * u, G.chin + 0.3 * G.HH, hx, hy + 6 * u); g.stroke();
    g.fillStyle = c.o.skin ?? "#f1c9a4"; g.beginPath(); g.arc(hx, hy + 6 * u, 7 * u, 0, 7); g.fill(); g.lineWidth = 2 * u; g.strokeStyle = "#0b0b10"; g.stroke(); };
  if (s.knife) {   // a kitchen knife in the right hand, blade up and out, catching the light
    const hy = G.chin + (0.62 - 0.32 * s.knife) * G.HH; arm(hy);
    P2([[hx - 4 * u, hy + 2 * u], [hx + 4 * u, hy + 2 * u], [hx + 5 * u, hy + 26 * u], [hx - 5 * u, hy + 26 * u]], "#2a1e18", 1.8 * u);
    P2([[hx - 6 * u, hy], [hx + 6 * u, hy], [hx + 9 * u, hy - 56 * u], [hx + 2 * u, hy - 70 * u], [hx - 6 * u, hy - 40 * u]], "#dfe6ee", 2 * u);
    g.strokeStyle = "rgba(255,255,255,0.95)"; g.lineWidth = 2.4 * u; g.beginPath(); g.moveTo(hx + 1 * u, hy - 6 * u); g.lineTo(hx + 4 * u, hy - 58 * u); g.stroke();
    P2([[hx - 9 * u, hy - 1 * u], [hx + 9 * u, hy - 1 * u], [hx + 9 * u, hy + 3 * u], [hx - 9 * u, hy + 3 * u]], "#8a8a90", 1.4 * u);
  }
  if (s.crate) {   // a wooden fruit crate carried on the shoulder
    const cx0 = G.cx + 0.2 * G.H.a, cy0 = G.chin - 0.15 * G.HH, w = 1.5 * G.H.a, h = 0.55 * G.HH;
    P2([[cx0 - w / 2, cy0 - h], [cx0 + w / 2, cy0 - h], [cx0 + w / 2, cy0], [cx0 - w / 2, cy0]], "#b8864a", 2.4 * u);
    g.strokeStyle = "#7a5430"; g.lineWidth = 2 * u; for (const k of [0.33, 0.66]) { g.beginPath(); g.moveTo(cx0 - w / 2, cy0 - h * k); g.lineTo(cx0 + w / 2, cy0 - h * k); g.stroke(); }
    for (let i = 0; i < 4; i++) { g.fillStyle = ["#e8853a", "#d8433a", "#e8c45a", "#6aa848"][i]; g.beginPath(); g.arc(cx0 - w * 0.3 + i * w * 0.2, cy0 - h - 6 * u, 8 * u, 0, 7); g.fill(); g.lineWidth = 1.6 * u; g.strokeStyle = "#0b0b10"; g.stroke(); }
  }
  if (s.crutch) {  // two crutches from the armpits to the floor
    for (const sd of [-1, 1]) { const x0 = G.cx + sd * 0.85 * G.H.a, y0 = G.chin + 0.12 * G.HH, x1 = x0 + sd * 14 * u, y1 = 975;
      g.lineWidth = 4 * u; g.strokeStyle = "#9aa0a8"; g.lineCap = "round"; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
      g.lineWidth = 6 * u; g.strokeStyle = "#3a3d4a"; g.beginPath(); g.moveTo(x0 - 10 * u, y0); g.lineTo(x0 + 10 * u, y0); g.stroke(); }
  }
  if (s.phone) {   // a phone held at the ear (1) or in front (0.5)
    const hy = G.chin - (s.phone > 0.7 ? 0.25 : -0.3) * G.HH, px = s.phone > 0.7 ? G.cx + 0.62 * G.H.a : hx - 6 * u; arm(hy);
    P2([[px - 7 * u, hy - 16 * u], [px + 7 * u, hy - 16 * u], [px + 7 * u, hy + 12 * u], [px - 7 * u, hy + 12 * u]], "#1d1b22", 1.6 * u);
    g.fillStyle = "rgba(140,190,255,0.9)"; g.fillRect(px - 5 * u, hy - 13 * u, 10 * u, 22 * u);
  }
  if (s.medal) {   // a winner's medal held in the hand
    const hy = G.chin + 0.45 * G.HH; arm(hy);
    g.fillStyle = "#e8b84a"; g.beginPath(); g.arc(hx, hy + 18 * u, 11 * u, 0, 7); g.fill(); g.lineWidth = 2 * u; g.strokeStyle = "#0b0b10"; g.stroke();
    g.strokeStyle = "#d8433a"; g.lineWidth = 3 * u; g.beginPath(); g.moveTo(hx - 6 * u, hy + 8 * u); g.lineTo(hx - 12 * u, hy - 14 * u); g.moveTo(hx + 6 * u, hy + 8 * u); g.lineTo(hx + 12 * u, hy - 14 * u); g.stroke();
  }
  if (s.umbrella) { // an open black umbrella held over the head
    const hy = G.chin + 0.2 * G.HH; arm(hy); const top = G.hc - G.H.b * 1.9, R0 = 2.1 * G.H.a;
    g.strokeStyle = "#2a2c30"; g.lineWidth = 3 * u; g.beginPath(); g.moveTo(hx, hy + 6 * u); g.lineTo(hx - 0.6 * G.H.a, top); g.stroke();
    const ux = hx - 0.6 * G.H.a; g.beginPath(); g.moveTo(ux - R0, top + 0.3 * R0); g.quadraticCurveTo(ux, top - 0.8 * R0, ux + R0, top + 0.3 * R0);
    for (let k = 3; k >= 0; k--) { const x0 = ux - R0 + (k + 1) * (2 * R0 / 4), x1 = ux - R0 + k * (2 * R0 / 4); g.quadraticCurveTo((x0 + x1) / 2, top + 0.12 * R0, x1, top + 0.3 * R0); }
    g.closePath(); g.fillStyle = "#1d1f2a"; g.fill(); g.lineWidth = 2.6 * u; g.strokeStyle = "#0b0b10"; g.stroke();
  }
};
