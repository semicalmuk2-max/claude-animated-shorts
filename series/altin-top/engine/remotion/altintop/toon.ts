// ALTIN TOP characters on the shared toon pen (kapi/toon.ts): outfits from series/altin-top/tools/main.json + cast.json,
// the extras those sheets add on top of bodyFront (white shirt V, tie, jersey V collar, number, crest, captain band,
// the Golden Orb in the hand), wet eyes for the gala close-up, and the big eye card for the eye transition.
import { bodyFront, headBlob, BUILD, INK, Pen, mix, shade, swingKid, type Outfit, type FrontOpts, type Expr } from "../kapi/toon";

export const ANTON10: Outfit = { jacket: "#d8433a", pants: "#2f3a5a", boots: "#f4f1ea", hat: "hair", hair: "#5a3b2a", build: "kid", buttons: "none" };
export const MICHAEL10: Outfit = { jacket: "#3a6fc4", pants: "#3b3f52", boots: "#f4f1ea", hat: "hair", hair: "#c4672e", build: "kid", skin: "#f5c9a0", buttons: "none" };
export const TEO10: Outfit = { jacket: "#e8c45a", pants: "#3b5b9a", boots: "#f4f1ea", hat: "cap", cap: "#2a7a4b", build: "kid", buttons: "none" };
export const KEEPER10: Outfit = { jacket: "#4a8a5a", pants: "#2f3440", boots: "#f4f1ea", hat: "hair", hair: "#2a201a", build: "kid", skin: "#c99067", buttons: "none" };
export const KIDS: Outfit[] = [
  { jacket: "#f08a2c", pants: "#3b5b9a", boots: "#f4f1ea", hat: "hair", hair: "#2a201a", build: "kid", buttons: "none" },
  { jacket: "#8a5ac4", pants: "#2f3440", boots: "#f4f1ea", hat: "hair", hair: "#6a4a2a", build: "kid", skin: "#ecd0b6", buttons: "none" },
  { jacket: "#3aa0a0", pants: "#4a4540", boots: "#f4f1ea", hat: "cap", cap: "#d8433a", build: "kid", skin: "#c99067", buttons: "none" },
  { jacket: "#e7a7bd", pants: "#3b3f52", boots: "#f4f1ea", hat: "hair", hair: "#e2c27a", build: "kid", skin: "#ffe2c2", buttons: "none" },
  { jacket: "#f4f1ea", pants: "#3b5b9a", boots: "#d8433a", hat: "hair", hair: "#1d1b22", build: "kid", skin: "#f5c9a0", buttons: "none" },
];
export const ANTON_GALA: Outfit = { jacket: "#23232e", pants: "#23232e", boots: INK, hat: "hair", hair: "#5a3b2a", buttons: "none" };
export const HOST_O: Outfit = { jacket: "#1d1b22", pants: "#1d1b22", boots: INK, hat: "hair", hair: "#b8b0a8", buttons: "none", skin: "#f1c9a4" };
/** gala guests: dark suits and gowns, a few colours */
export const GUESTS: Outfit[] = [
  { jacket: "#2b2f3c", pants: "#2b2f3c", boots: INK, hat: "hair", hair: "#2a201a", buttons: "none" },
  { jacket: "#7a2a3a", pants: "#2b2f3c", boots: INK, hat: "hair", hair: "#e2c27a", buttons: "none", dress: "#7a2a3a", skin: "#ffe2c2" },
  { jacket: "#1d1b22", pants: "#1d1b22", boots: INK, hat: "hair", hair: "#6a6a6a", buttons: "none", skin: "#f1c9a4" },
  { jacket: "#2a4a6a", pants: "#1d1b22", boots: INK, hat: "hair", hair: "#3a2a22", buttons: "none", dress: "#2a4a6a", skin: "#c99067" },
  { jacket: "#3a3040", pants: "#3a3040", boots: INK, hat: "hair", hair: "#c4672e", buttons: "none", skin: "#f5c9a0" },
  { jacket: "#c8a040", pants: "#2b2f3c", boots: INK, hat: "hair", hair: "#1d1b22", buttons: "none", dress: "#b8902e", skin: "#ecd0b6" },
  { jacket: "#26323a", pants: "#26323a", boots: INK, hat: "hair", hair: "#9a9a9a", buttons: "none", moustache: "#8a8a8a", build: "stout" },
  { jacket: "#5b2a6e", pants: "#2b2f3c", boots: INK, hat: "hair", hair: "#2a201a", buttons: "none", dress: "#5b2a6e", skin: "#f5c9a0" },
];

export type Extra = { shirt?: string; tie?: string; bow?: boolean; collar?: string; num?: string; crest?: HTMLImageElement | null; band?: string; orb?: number; tears?: number };

/** body geometry bodyFront uses (so extras land on the chest / chin / hand) */
export const geo = (o: Outfit, opts: FrontOpts) => {
  const { phase = 0, mode = "march", facing = 0, seed = 1 } = opts;
  const Bd = BUILD[o.build ?? "adult"], H = headBlob(seed, Bd.a, facing), HH = 2 * H.b, u = (2 * H.a) / 100, two = Math.PI * 2;
  const tall = (1 + Bd.torso + Bd.legs) * HH, sole = 975;
  const bob = mode === "march" ? 0.025 * tall * Math.cos(2 * two * phase) : mode === "stroll" ? 0.015 * tall * Math.cos(2 * two * phase) : 0;
  const torsoBot = mode === "sit" ? sole - 0.2 * HH : sole - Bd.legs * HH + bob;
  const chin = torsoBot - Bd.torso * HH, hc = chin - H.b;
  return { H, HH, u, chin, hc, torsoBot, cx: 300 + 3 * u * facing, fx: 300 + 7 * u * facing };
};

/** bodyFront + the sheet extras */
export const person = (p: Pen, o: Outfit, opts: FrontOpts, X: Extra = {}) => {
  bodyFront(p, o, opts);
  const { H, HH, u, chin, hc, cx, fx } = geo(o, opts);
  const g = p.g;
  const P = (pts: [number, number][], fill: string | null, w: number) => {
    g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (w) { g.lineWidth = w; g.strokeStyle = INK; g.lineJoin = "round"; g.stroke(); }
  };
  if (X.shirt) P([[cx - 16 * u, chin - 2 * u], [cx + 16 * u, chin - 2 * u], [cx, chin + 26 * u]], X.shirt, 1.6 * u);
  if (X.tie && !X.bow) P([[cx - 4 * u, chin + 2 * u], [cx + 4 * u, chin + 2 * u], [cx + 6 * u, chin + 44 * u], [cx, chin + 52 * u], [cx - 6 * u, chin + 44 * u]], X.tie, 1.6 * u);
  if (X.tie && X.bow) { P([[cx, chin + 6 * u], [cx - 13 * u, chin], [cx - 13 * u, chin + 12 * u]], X.tie, 1.6 * u); P([[cx, chin + 6 * u], [cx + 13 * u, chin], [cx + 13 * u, chin + 12 * u]], X.tie, 1.6 * u); }
  if (X.collar) { g.lineWidth = 5 * u; g.strokeStyle = X.collar; g.lineCap = "round"; g.beginPath(); g.moveTo(cx - 20 * u, chin + 1 * u); g.lineTo(cx, chin + 18 * u); g.lineTo(cx + 20 * u, chin + 1 * u); g.stroke(); }
  if (X.num) {
    g.font = `700 ${36 * u}px sans-serif`; g.textAlign = "center"; g.lineWidth = 2.2 * u; g.strokeStyle = INK; g.fillStyle = "#d9a640";
    g.strokeText(X.num, cx, chin + 0.62 * HH); g.fillText(X.num, cx, chin + 0.62 * HH); g.textAlign = "left";
  }
  if (X.crest) g.drawImage(X.crest, cx - 0.62 * H.a, chin + 0.06 * HH, 0.34 * H.a, 0.34 * H.a * 1.145);
  if (X.band) P([[cx - 0.62 * H.a, chin + 0.32 * HH], [cx - 0.42 * H.a, chin + 0.32 * HH], [cx - 0.42 * H.a, chin + 0.44 * HH], [cx - 0.62 * H.a, chin + 0.44 * HH]], X.band, 1.4 * u);
  if (X.orb) {   // the Golden Orb held up in the right hand (orb = 1 held high, 0.5 at the chest)
    const lift = X.orb, ox = cx + 0.95 * H.a + 18 * u, oy = chin + 0.55 * HH - lift * 0.45 * HH;
    g.lineWidth = 5.2 * u; g.strokeStyle = mix("#23232e", INK, 0.5); g.lineCap = "round";
    g.beginPath(); g.moveTo(cx + 0.7 * H.a, chin + 0.12 * HH); g.quadraticCurveTo(ox + 12 * u, chin + 0.3 * HH, ox, oy + 30 * u); g.stroke();
    P([[ox - 12 * u, oy + 20 * u], [ox + 12 * u, oy + 20 * u], [ox + 16 * u, oy + 40 * u], [ox - 16 * u, oy + 40 * u]], "#3a2e26", 2.2 * u);
    const gr = g.createRadialGradient(ox - 8 * u, oy - 8 * u, 2 * u, ox, oy, 24 * u);
    gr.addColorStop(0, "#fff1b8"); gr.addColorStop(0.45, "#e8b84a"); gr.addColorStop(1, "#a8761e");
    g.fillStyle = gr; g.beginPath(); g.arc(ox, oy, 22 * u, 0, 7); g.fill(); g.lineWidth = 3 * u; g.strokeStyle = INK; g.stroke();
    g.fillStyle = "#fff8dc"; g.beginPath(); g.arc(ox - 8 * u, oy - 8 * u, 5 * u, 0, 7); g.fill();
    p.dot(ox, oy + 30 * u, 5.5 * u);
  }
  if (X.tears) {   // wet eyes: a bright line on each lower lid, one tear on the cheek
    for (const side of [-1, 1]) {
      const x = fx + side * 13 * u;
      g.lineWidth = 2.4 * u; g.strokeStyle = "rgba(170,220,255,0.95)"; g.beginPath(); g.ellipse(x, hc + 5.5 * u, 6.5 * u, 2.2 * u, 0, 0.1, Math.PI - 0.1); g.stroke();
    }
    const tx = fx + 15 * u, ty = hc + 10 * u + X.tears * 14 * u;
    g.fillStyle = "#cfeaff"; g.beginPath(); g.moveTo(tx, ty - 6 * u); g.quadraticCurveTo(tx + 4 * u, ty + 1 * u, tx, ty + 4 * u); g.quadraticCurveTo(tx - 4 * u, ty + 1 * u, tx, ty - 6 * u); g.fill();
    g.lineWidth = 1.2 * u; g.strokeStyle = INK; g.stroke();
  }
};

export const antonGalaDraw = (p: Pen, opts: FrontOpts, orb: number, tears = 0) =>
  person(p, ANTON_GALA, { seed: 3, ...opts }, { shirt: "#f4f1ea", tie: "#d8433a", orb, tears });
export const hostDraw = (p: Pen, opts: FrontOpts, orb: number) =>
  person(p, HOST_O, { seed: 21, ...opts }, { shirt: "#f4f1ea", tie: "#1d1b22", bow: true, orb });
export const guestDraw = (p: Pen, v: number, opts: FrontOpts) => {
  const o = GUESTS[v % GUESTS.length];
  person(p, o, { seed: 30 + v, ...opts }, o.dress ? {} : { shirt: "#f4f1ea", tie: v % 3 === 0 ? "#1d1b22" : shade(o.jacket, 0.6), bow: v % 3 === 0 });
};
export const kidDraw = (p: Pen, o: Outfit, seed: number, opts: FrontOpts) => person(p, o, { seed, ...opts });
export { swingKid };
export type { Expr };

// ---------------- the eye card (1000 x 1000 design, pupil at the centre) ----------------
/** one big cartoon eye: lids, lashes, brown iris with fibres, black pupil (radius 72), one highlight (the one place the
 *  no-highlight rule is broken on purpose), a tear on the lower lid. */
export const eyeCU = (p: Pen) => {
  const g = p.g, cx = 500, cy = 500;
  g.fillStyle = "#e8b48e"; g.fillRect(0, 0, 1000, 1000);
  const sk = g.createRadialGradient(500, 420, 100, 500, 500, 720); sk.addColorStop(0, "#f2c7a2"); sk.addColorStop(1, "#c98e6c");
  g.fillStyle = sk; g.fillRect(0, 0, 1000, 1000);
  // brow shadow
  g.fillStyle = "rgba(120,70,50,0.25)"; g.beginPath(); g.ellipse(500, 170, 520, 120, 0, 0, 7); g.fill();
  // the almond: white with a soft shadow under the upper lid
  const almond = () => { g.beginPath(); g.moveTo(40, 520); g.bezierCurveTo(230, 190, 770, 190, 960, 520); g.bezierCurveTo(770, 800, 230, 800, 40, 520); g.closePath(); };
  g.save(); almond(); g.clip();
  g.fillStyle = "#fbf6f0"; g.fillRect(0, 0, 1000, 1000);
  const ir = 250;
  const iris = g.createRadialGradient(cx, cy, 40, cx, cy, ir);
  iris.addColorStop(0, "#3a200f"); iris.addColorStop(0.32, "#7a4a22"); iris.addColorStop(0.75, "#a8692e"); iris.addColorStop(1, "#4a2a14");
  g.fillStyle = iris; g.beginPath(); g.arc(cx, cy, ir, 0, 7); g.fill();
  for (let i = 0; i < 160; i++) {   // fibres
    const a = (i / 160) * Math.PI * 2 + Math.sin(i * 7.3) * 0.02, r0 = 90 + (i % 5) * 6, r1 = ir - 10 - (i % 7) * 8;
    g.strokeStyle = i % 3 ? "rgba(60,30,10,0.35)" : "rgba(230,170,90,0.35)"; g.lineWidth = i % 3 ? 3 : 2;
    g.beginPath(); g.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0); g.lineTo(cx + Math.cos(a + 0.05) * r1, cy + Math.sin(a + 0.05) * r1); g.stroke();
  }
  g.lineWidth = 12; g.strokeStyle = "#2a160a"; g.beginPath(); g.arc(cx, cy, ir, 0, 7); g.stroke();
  g.fillStyle = "#050304"; g.beginPath(); g.arc(cx, cy, 72, 0, 7); g.fill();
  g.fillStyle = "rgba(255,255,255,0.95)"; g.beginPath(); g.ellipse(cx - 95, cy - 100, 38, 30, -0.5, 0, 7); g.fill();
  g.fillStyle = "rgba(255,255,255,0.5)"; g.beginPath(); g.arc(cx + 70, cy + 80, 12, 0, 7); g.fill();
  // tear film along the lower lid
  g.fillStyle = "rgba(190,230,255,0.55)"; g.beginPath(); g.moveTo(120, 600); g.bezierCurveTo(300, 760, 700, 760, 880, 600); g.bezierCurveTo(700, 720, 300, 720, 120, 600); g.fill();
  const lidSh = g.createLinearGradient(0, 230, 0, 420); lidSh.addColorStop(0, "rgba(70,40,40,0.45)"); lidSh.addColorStop(1, "rgba(70,40,40,0)");
  g.fillStyle = lidSh; g.fillRect(0, 0, 1000, 1000);
  g.restore();
  // lid lines (plum ink, thick top), lashes, crease
  g.strokeStyle = INK; g.lineCap = "round";
  g.lineWidth = 22; g.beginPath(); g.moveTo(40, 520); g.bezierCurveTo(230, 190, 770, 190, 960, 520); g.stroke();
  g.lineWidth = 9; g.beginPath(); g.moveTo(60, 530); g.bezierCurveTo(230, 795, 770, 795, 940, 530); g.stroke();
  g.lineWidth = 7; g.beginPath(); g.moveTo(130, 330); g.bezierCurveTo(300, 120, 700, 120, 880, 330); g.stroke();
  for (let i = 0; i < 9; i++) {
    const t = 0.15 + i * 0.09, x = 40 + 920 * t, y = 520 - Math.sin(Math.PI * t) * 250;
    g.lineWidth = 9; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + (t - 0.5) * 60, y - 40, x + (t - 0.5) * 110, y - 62); g.stroke();
  }
  // the tear
  g.fillStyle = "#d6efff"; g.beginPath(); g.moveTo(700, 735); g.quadraticCurveTo(735, 800, 700, 830); g.quadraticCurveTo(665, 800, 700, 735); g.fill();
  g.lineWidth = 5; g.stroke();
  g.fillStyle = "#ffffff"; g.beginPath(); g.ellipse(690, 795, 7, 12, 0, 0, 7); g.fill();
};

/** chalk board face, 512 x 384: "4 - 4" in chalk */
export const boardDraw = (g: CanvasRenderingContext2D) => {
  g.fillStyle = "#24302a"; g.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(255,255,255,${0.015 + (i % 5) * 0.006})`; g.fillRect((i * 97) % 512, (i * 53) % 384, 30 + (i % 7) * 6, 2); }
  g.strokeStyle = "#7a5a34"; g.lineWidth = 22; g.strokeRect(0, 0, 512, 384);
  g.fillStyle = "#f4f1e6"; g.font = "bold 190px 'Comic Sans MS', 'Segoe Print', cursive"; g.textAlign = "center"; g.textBaseline = "middle";
  g.save(); g.translate(256, 205); g.rotate(-0.04); g.fillText("4 - 4", 0, 0); g.restore();
  g.strokeStyle = "rgba(244,241,230,0.85)"; g.lineWidth = 7; g.lineCap = "round";
  for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(70 + k * 18, 52); g.lineTo(74 + k * 18, 96); g.stroke(); }
  for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(370 + k * 18, 52); g.lineTo(374 + k * 18, 96); g.stroke(); }
};
