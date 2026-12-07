// ALTIN TOP v2 sets (added 2026-12-07 for the re-written story): the apartment street with the front steps and Leon's
// car, the closed factory gate, the rainy market with the team bus, the hotel entrance with the charity banner, the
// cemetery, the space under the bridge, the stadium gate with turnstiles, the rainy electronics window, and rooms:
// meeting room, bus interior, the Reyes kitchen, a shelter, rehab gym, press room, hotel room.
// Text on signs exists once per language (shown by the shot's lang); prop groups show only when a shot names them.
import * as THREE from "three";
import { Batch, boxGeo, quad, V, lam } from "../kapi/build";
import { ctex, rep, grass } from "../kapi/paint";
import { NOINK } from "../kapi/ink";
import type { V3 } from "../yanki/core";

export const SETS2: Record<string, { o: V3; light: string; wide: { pos: V3; look: V3; fov: number } }> = {
  street: { o: [2000, 0, 0], light: "golden", wide: { pos: [1.5, 2.2, 9], look: [0, 1.6, -2], fov: 46 } },
  factory: { o: [2000, 0, 300], light: "overcast", wide: { pos: [2, 2.4, 9], look: [0, 2.2, -6], fov: 48 } },
  market: { o: [2000, 0, 600], light: "rainday", wide: { pos: [1, 2.6, 12], look: [0, 1.4, -2], fov: 48 } },
  hotel: { o: [2400, 0, 0], light: "streetnight", wide: { pos: [1.5, 2.4, 10], look: [0, 2.4, -4], fov: 48 } },
  cemetery: { o: [2400, 0, 300], light: "overcast", wide: { pos: [3, 2.6, 9], look: [0, 0.8, -2], fov: 46 } },
  bridge: { o: [2400, 0, 600], light: "bridge", wide: { pos: [2, 2.2, 8], look: [0, 1.0, -2], fov: 48 } },
  gate: { o: [-800, 0, 160], light: "gatenight", wide: { pos: [2, 2.4, 11], look: [0, 2.4, -3], fov: 48 } },
  shopr: { o: [-1600, 0, 600], light: "streetnight", wide: { pos: [2.5, 2.2, 6.5], look: [0, 1.3, -2], fov: 48 } },
  meeting: { o: [0, 0, 1340], light: "golden_in", wide: { pos: [3, 2.4, 4.0], look: [0, 1.0, -1.5], fov: 50 } },
  bus: { o: [0, 0, 1400], light: "busday", wide: { pos: [0.2, 1.7, 5.4], look: [0, 1.2, -2], fov: 52 } },
  flat: { o: [0, 0, 1460], light: "flat", wide: { pos: [3, 2.2, 3.8], look: [0, 1.0, -1.5], fov: 50 } },
  shelter: { o: [0, 0, 1520], light: "shelter", wide: { pos: [3.2, 2.4, 4.0], look: [0, 0.6, -1.5], fov: 50 } },
  rehab: { o: [0, 0, 1580], light: "hospital", wide: { pos: [3, 2.2, 4.0], look: [0, 1.0, -1.5], fov: 50 } },
  press: { o: [0, 0, 1640], light: "press", wide: { pos: [0, 1.9, 5.0], look: [0, 1.4, -2], fov: 46 } },
  hotelroom: { o: [0, 0, 1700], light: "hotelroom", wide: { pos: [3, 2.0, 3.6], look: [0, 0.9, -1.5], fov: 50 } },
};
/** extra lamps per set: [local pos, colour, radius, inside] */
export const SETLAMPS: Record<string, [V3, V3, number, boolean][]> = {
  hotel: [[[0, 3.2, -3], [2.0, 1.6, 1.0], 9, false], [[-5, 4.5, 1], [1.4, 1.1, 0.7], 8, false], [[5, 4.5, 1], [1.4, 1.1, 0.7], 8, false]],
  shopr: [[[0, 1.8, -3], [1.2, 1.15, 1.4], 6, true], [[-4, 4.2, 0.5], [1.6, 1.1, 0.6], 8, false]],
  bridge: [[[-2.2, 0.9, -1.4], [2.4, 1.2, 0.4], 6, false]],
  gate: [[[0, 6, -2], [1.4, 1.4, 1.3], 14, false], [[-6, 4, 2], [1.2, 1.1, 0.9], 9, false], [[6, 4, 2], [1.2, 1.1, 0.9], 9, false]],
  flat: [[[0.5, 2.4, -1.2], [1.6, 1.25, 0.8], 4.5, true]],
  shelter: [[[0, 2.8, -1], [1.1, 1.1, 1.0], 6, true]],
  hotelroom: [[[-1.4, 1.4, -2.6], [1.6, 1.15, 0.7], 4, true]],
  press: [[[0, 3.4, 1.5], [1.6, 1.6, 1.6], 7, true]],
  meeting: [[[1.6, 1.8, -3.6], [1.6, 1.1, 0.6], 6, true]],
  street: [[[-4, 4.0, 0.6], [1.6, 1.15, 0.6], 8, false]],
};

const sign = (key: string, w: number, h: number, bg: string, fg: string, text: string, sz: number, border?: string) => ctex(key, w, h, (g) => {
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  if (border) { g.strokeStyle = border; g.lineWidth = Math.max(6, h * 0.06); g.strokeRect(4, 4, w - 8, h - 8); }
  g.fillStyle = fg; g.textAlign = "center"; g.textBaseline = "middle";
  const lines = text.split("\n");
  lines.forEach((ln, i) => { let s = sz; g.font = `800 ${s}px sans-serif`; while (g.measureText(ln).width > w * 0.9 && s > 10) { s -= 2; g.font = `800 ${s}px sans-serif`; } g.fillText(ln, w / 2, h / 2 + (i - (lines.length - 1) / 2) * sz * 1.15); });
});
const facadeT = (key: string, wall: string, win: string, lit: number) => ctex(key, 512, 512, (g, r) => {
  g.fillStyle = wall; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() > 0.5 ? "rgba(0,0,0,0.05)" : "rgba(255,255,255,0.04)"; g.fillRect(r() * 512, r() * 512, 3, 3); }
  for (let y = 40; y < 500; y += 128) for (let x = 40; x < 500; x += 128) {
    g.fillStyle = "#3a2e26"; g.fillRect(x - 6, y - 6, 60, 76);
    g.fillStyle = r() < lit ? "#ffd27a" : win; g.fillRect(x, y, 48, 64); g.fillStyle = "#3a2e26"; g.fillRect(x + 22, y, 4, 64); g.fillRect(x, y + 30, 48, 4);
  }
});
const brick = (k: string, base: [number, number, number]) => ctex("brick2" + k, 256, 256, (g, r) => {
  g.fillStyle = "#2a1e1e"; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) for (let x = (y / 16) % 2 ? -16 : 0; x < 256; x += 32) { g.fillStyle = `rgb(${base[0] + r() * 25},${base[1] + r() * 12},${base[2] + r() * 10})`; g.fillRect(x + 1, y + 1, 30, 14); }
});
const wet = () => ctex("wet2", 512, 512, (g, r) => {
  g.fillStyle = "#23262e"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3000; i++) { g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.25)"; g.fillRect(r() * 512, r() * 512, 2, 2); }
  for (let i = 0; i < 12; i++) { g.fillStyle = "rgba(130,150,200,0.22)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 30 + r() * 50, 10 + r() * 20, 0, 0, 7); g.fill(); }
});
const paving = () => ctex("paving2", 256, 256, (g, r) => {
  g.fillStyle = "#9a948a"; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 32) for (let x = 0; x < 256; x += 32) { g.fillStyle = `rgb(${140 + r() * 20},${134 + r() * 18},${124 + r() * 16})`; g.fillRect(x + 1, y + 1, 30, 30); }
});
const stripes = (k: string, a: string, c: string) => ctex("awn" + k, 256, 64, (g) => { for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? a : c; g.fillRect(i * 32, 0, 32, 64); } });
const imperiaT = () => ctex("imperiaWall", 512, 256, (g) => {
  g.fillStyle = "#2a0f40"; g.fillRect(0, 0, 512, 256);
  for (let y = 0; y < 3; y++) for (let x = 0; x < 3; x++) {
    const cx = 90 + x * 170 + (y % 2) * 40, cy = 50 + y * 80;
    g.fillStyle = "#d9a640"; g.beginPath(); g.moveTo(cx - 22, cy - 22); g.lineTo(cx + 22, cy - 22); g.lineTo(cx + 22, cy + 2); g.quadraticCurveTo(cx + 22, cy + 20, cx, cy + 28); g.quadraticCurveTo(cx - 22, cy + 20, cx - 22, cy + 2); g.closePath(); g.fill();
    g.fillStyle = "#4b1d6e"; g.font = "800 26px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("I", cx, cy);
    g.fillStyle = "#f4f1ea"; g.font = "700 18px sans-serif"; g.fillText("IMPERIA", cx, cy + 44);
  }
});
const xray = () => ctex("xray2", 256, 256, (g) => {
  g.fillStyle = "#0b1422"; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = "rgba(220,235,255,0.85)"; g.lineWidth = 16; g.lineCap = "round";
  g.beginPath(); g.moveTo(110, 10); g.lineTo(118, 150); g.stroke(); g.beginPath(); g.moveTo(150, 10); g.lineTo(146, 150); g.stroke();
  g.lineWidth = 26; g.beginPath(); g.moveTo(100, 170); g.lineTo(200, 200); g.stroke(); g.beginPath(); g.ellipse(120, 165, 30, 22, 0, 0, 7); g.stroke();
  g.strokeStyle = "#ff5a4a"; g.lineWidth = 4; g.beginPath(); g.moveTo(108, 140); g.lineTo(126, 132); g.lineTo(114, 124); g.stroke();
});
const marketWin = () => ctex("busWinMarket", 512, 160, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 160); gr.addColorStop(0, "#8a94a6"); gr.addColorStop(1, "#5a6070"); g.fillStyle = gr; g.fillRect(0, 0, 512, 160);
  for (let i = 0; i < 9; i++) { const x = i * 60 + r() * 10; g.fillStyle = i % 2 ? "#c8463a" : "#e8e2d4"; g.fillRect(x, 60, 50, 14); g.fillStyle = "#6a4a30"; g.fillRect(x + 4, 74, 42, 40); }
  for (let i = 0; i < 160; i++) { g.strokeStyle = "rgba(220,230,255,0.25)"; g.lineWidth = 1; const x = r() * 512, y = r() * 160; g.beginPath(); g.moveTo(x, y); g.lineTo(x - 4, y + 14); g.stroke(); }
});

export type V2Bits = { langM: { m: THREE.Object3D; lang: string }[]; propM: { m: THREE.Object3D; key: string }[]; bus: THREE.Group; car: THREE.Group; orbProp: THREE.Mesh };

export function buildSets2(R: THREE.Group, b: Batch, glow: (w: number, h: number, p: V3, ry: number, col: THREE.Color, map?: THREE.Texture) => THREE.Mesh,
  halo: (p: V3, s: number, col: THREE.Color) => void, roomFn: (key: string, wall: string, floor: THREE.Texture | string, W?: number, D?: number, H?: number) => V3): V2Bits {
  const langM: V2Bits["langM"] = [], propM: V2Bits["propM"] = [];
  const W = (o: V3, x: number, y: number, z: number) => V(o[0] + x, o[1] + y, o[2] + z);
  const ground = (o: V3, w: number, d: number, key: string, mat: () => { color?: string; map?: THREE.Texture }) =>
    b.add(quad(W(o, -w, 0, d), W(o, w, 0, d), W(o, w, 0, -d), W(o, -w, 0, -d), 4, 4), lam(key, mat));
  const wallF = (o: V3, x0: number, x1: number, z: number, y0: number, y1: number, key: string, mat: () => { color?: string; map?: THREE.Texture }) =>
    b.add(quad(W(o, x0, y0, z), W(o, x1, y0, z), W(o, x1, y1, z), W(o, x0, y1, z), 2, 2), lam(key, mat));
  const box = (o: V3, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, key: string, col: string) => b.add(boxGeo(W(o, x0, y0, z0), W(o, x1, y1, z1)), lam(key, () => ({ color: col })));
  /** a text plane per language */
  const langSign = (o: V3, p: V3, w: number, h: number, ry: number, tex: (lg: string) => THREE.Texture, emissive = 1.1, prop?: string) => {
    for (const lg of ["tr", "en"]) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex(lg), color: new THREE.Color(emissive, emissive, emissive), transparent: true, alphaTest: 0.05 }));
      m.position.set(o[0] + p[0], o[1] + p[1], o[2] + p[2]); m.rotation.y = ry; m.layers.set(NOINK); R.add(m); langM.push({ m, lang: lg });
      if (prop) propM.push({ m, key: prop });
    }
  };
  const propGroup = (key: string) => { const g = new THREE.Group(); R.add(g); propM.push({ m: g, key }); return g; };
  const mesh = (geo: THREE.BufferGeometry, mat: THREE.Material, p: V3, parent: THREE.Object3D = R) => { const m = new THREE.Mesh(geo, mat); m.position.set(...p); m.castShadow = true; parent.add(m); return m; };
  const L = (key: string, col: string) => lam(key, () => ({ color: col }));

  // ================= STREET (apartment front, steps, Leon's car, a lamp post; Michael's window up left) =================
  let o = SETS2.street.o;
  ground(o, 60, 60, "stRoad2", () => ({ map: rep(wet(), 20, 20) }));
  b.add(quad(W(o, -30, 0.02, 3), W(o, 30, 0.02, 3), W(o, 30, 0.02, -2), W(o, -30, 0.02, -2), 20, 2), lam("stPave2", () => ({ map: rep(paving(), 20, 2) })));
  const fac = lam("stFacade2", () => ({ map: rep(facadeT("aptFacade", "#c8a88a", "#4a5a7a", 0.35), 6, 3) }));
  // facade at z=-2 with a hole for Michael's window (x -5..-3.6, y 3.4..4.8)
  for (const [x0, x1, y0, y1] of [[-24, -5, 0, 12], [-3.6, 24, 0, 12], [-5, -3.6, 0, 3.4], [-5, -3.6, 4.8, 12]] as const)
    b.add(quad(W(o, x0, y0, -2), W(o, x1, y0, -2), W(o, x1, y1, -2), W(o, x0, y1, -2), (x1 - x0) / 8, (y1 - y0) / 4), fac);
  box(o, -5.6, 3.3, -3.2, -3.0, 3.4, -1.9, "stSill", "#8a7a6a");
  box(o, -6, 0, -6, -2.6, 8, -5.8, "stRoomBack", "#3a3040");   // the room behind Michael's window
  box(o, -6, 3.3, -6, -2.6, 3.32, -2, "stRoomFloor", "#5a4a40");
  glow(0.9, 0.7, [o[0] - 4.3, o[1] + 4.4, o[2] - 5.75], 0, new THREE.Color(0.9, 0.75, 0.5));
  // entrance door + three steps + railing
  glow(1.6, 2.3, [o[0], o[1] + 1.15 + 0.51, o[2] - 1.98], 0, new THREE.Color(0.55, 0.45, 0.35));
  for (let i = 0; i < 3; i++) box(o, -1.6, 0, -2 + i * 0.4, 1.6, 0.51 - i * 0.17, -2 + (i + 1) * 0.4, "stStep2", "#a89a8a");
  for (const s of [-1, 1]) box(o, s * 1.65 - 0.03, 0, -2, s * 1.65 + 0.03, 1.4, -0.8, "stRail2", "#2a2c30");
  box(o, -4.08, 0, 0.42, -3.92, 4.2, 0.58, "stLamp2", "#2a2c30");
  const lb = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2.2, 1.0) })); lb.position.set(o[0] - 4, 4.2, o[2] + 0.5); R.add(lb); halo([o[0] - 4, 4.2, o[2] + 0.5], 3, new THREE.Color(1.3, 0.9, 0.45));
  for (const x of [-14, 10, 16]) { box(o, x - 2.1, 0.3, 7.2, x + 2.1, 1.0, 8.8, "parked" + x, ["#8a3a3a", "#3a6a5a", "#6a6a7a"][Math.abs(x) % 3]); box(o, x - 1.2, 1.0, 7.4, x + 1.2, 1.6, 8.6, "parkedTop" + x, "#2a2c34"); }
  // Leon's car (navy, Atlas crest on the door) — a mover
  const car = new THREE.Group(); R.add(car);
  const navy = L("carNavy", "#143456"), tyre = L("tyre", "#141418"), glass = new THREE.MeshBasicMaterial({ color: new THREE.Color(0.18, 0.22, 0.3) });
  mesh(new THREE.BoxGeometry(4.4, 0.75, 1.8), navy, [0, 0.65, 0], car); mesh(new THREE.BoxGeometry(2.4, 0.62, 1.66), glass, [-0.2, 1.33, 0], car);
  for (const [x, z] of [[-1.4, -0.92], [1.4, -0.92], [-1.4, 0.92], [1.4, 0.92]]) { const w = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.2, 16), tyre, [x, 0.34, z], car); w.rotation.x = Math.PI / 2; }
  const crestT = ctex("carCrest", 128, 128, (g) => { g.translate(64, 64); g.beginPath(); g.moveTo(-40, -45); g.lineTo(40, -45); g.lineTo(40, 5); g.quadraticCurveTo(40, 40, 0, 55); g.quadraticCurveTo(-40, 40, -40, 5); g.closePath(); g.fillStyle = "#143456"; g.fill(); g.lineWidth = 8; g.strokeStyle = "#d9a640"; g.stroke(); g.fillStyle = "#d9a640"; g.font = "800 58px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("A", 0, 2); });
  const cc = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.62), new THREE.MeshBasicMaterial({ map: crestT, transparent: true, alphaTest: 0.1 })); cc.position.set(0.2, 0.7, 0.91); cc.layers.set(NOINK); car.add(cc);
  propM.push({ m: car, key: "car" });

  // ================= FACTORY (closed gate, chain, the sign, brick hall with a chimney) =================
  o = SETS2.factory.o;
  ground(o, 60, 60, "fcGround", () => ({ map: rep(wet(), 18, 18) }));
  b.add(quad(W(o, -40, 0, -14), W(o, 40, 0, -14), W(o, 40, 11, -14), W(o, -40, 11, -14), 12, 3), lam("fcHall", () => ({ map: rep(brick("fc", [110, 60, 46]), 12, 3) })));
  for (let x = -18; x <= 18; x += 3.2) glow(1.8, 1.2, [o[0] + x, o[1] + 7.4, o[2] - 13.95], 0, new THREE.Color(0.22, 0.24, 0.28));
  box(o, 12, 0, -18, 14, 22, -16, "fcChimney", "#6a3a2e");
  const ironF = L("fcIron", "#2a2e36");
  for (let x = -24; x <= 24; x += 0.5) if (Math.abs(x) > 3.1) box(o, x - 0.03, 0, -6.03, x + 0.03, 2.6, -5.97, "fcBar", "#2a2e36");
  b.add(boxGeo(W(o, -24, 2.5, -6.05), W(o, 24, 2.6, -5.95)), ironF);
  for (const s of [-1, 1]) { box(o, s * 3.2 - 0.3, 0, -6.3, s * 3.2 + 0.3, 3.4, -5.7, "fcPier", "#7a7470"); for (let x = 0.2; x < 3.0; x += 0.4) box(o, s * x - 0.03, 0, -6.03, s * x + 0.03, 2.8, -5.97, "fcGateBar", "#2a2e36"); box(o, s * 3.0, 1.2, -6.06, 0, 1.28, -5.94, "fcGateRail", "#2a2e36"); }
  for (let i = 0; i < 9; i++) { const c = mesh(new THREE.TorusGeometry(0.07, 0.022, 6, 10), L("chain", "#8a8a90"), [o[0] - 0.45 + i * 0.11, 1.5 - Math.sin(i / 8 * Math.PI) * 0.18, o[2] - 5.9]); c.rotation.y = i % 2 ? Math.PI / 2 : 0; }
  box(o, -0.18, 1.18, -5.92, 0.18, 1.46, -5.82, "padlock", "#b8902e");
  langSign(o, [0, 2.0, -5.88], 2.6, 0.9, 0, (lg) => sign("fcSign" + lg, 512, 176, "#e8e0c8", "#9a1c26", lg === "tr" ? "FABRİKA\nKAPANMIŞTIR" : "FACTORY\nCLOSED", 66, "#9a1c26"), 1.0);

  // ================= MARKET (stalls with striped awnings, crate stacks, a tea awning, the road; the team bus) =================
  o = SETS2.market.o;
  ground(o, 60, 60, "mkRoad", () => ({ map: rep(wet(), 18, 18) }));
  b.add(quad(W(o, -40, 0.02, 1.5), W(o, 40, 0.02, 1.5), W(o, 40, 0.02, -8), W(o, -40, 0.02, -8), 24, 3), lam("mkPave", () => ({ map: rep(paving(), 24, 3) })));
  b.add(quad(W(o, -40, 0, -9), W(o, 40, 0, -9), W(o, 40, 9, -9), W(o, -40, 9, -9), 10, 2), lam("mkBack", () => ({ map: rep(facadeT("mkFacade", "#b0a090", "#3a4a5a", 0.1), 10, 2) })));
  const stall = (x: number, k: number) => {
    box(o, x - 1.4, 0.75, -4.2, x + 1.4, 0.85, -3.0, "mkTable", "#8a5a34");
    for (const dx of [-1.35, 1.35]) for (const dz of [-4.15, -3.05]) box(o, x + dx - 0.04, 0, dz - 0.04, x + dx + 0.04, 2.3, dz + 0.04, "mkPole", "#3a3d4a");
    const aw = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.7), lam("mkAwn" + (k % 3), () => ({ map: stripes(String(k % 3), ["#c8463a", "#2a6a9a", "#3a8a5a"][k % 3], "#ece6d8") })));
    aw.position.set(o[0] + x, 2.25, o[2] - 3.55); aw.rotation.x = -Math.PI / 2 + 0.25; aw.material.side = THREE.DoubleSide; R.add(aw);
    for (let i = 0; i < 5; i++) { box(o, x - 1.2 + i * 0.5, 0.85, -3.9, x - 0.85 + i * 0.5, 1.1, -3.3, "mkCrateT", "#b8864a"); const fr = mesh(new THREE.SphereGeometry(0.16, 8, 6), L("fruit" + (i % 4), ["#e8853a", "#d8433a", "#e8c45a", "#6aa848"][i % 4]), [o[0] + x - 1.02 + i * 0.5, 1.15, o[2] - 3.6]); fr.scale.set(1, 0.6, 1); }
  };
  [-9, -5.5, 2.5, 6, 9.5].forEach((x, k) => stall(x, k));
  for (const [x, z, n] of [[-1.8, -1.2, 3], [-1.1, -1.4, 2], [11.6, -2.2, 4], [-12, -1.6, 3]]) for (let i = 0; i < n; i++) box(o, x - 0.35, i * 0.32, z - 0.25, x + 0.35, i * 0.32 + 0.3, z + 0.25, "mkCrate", "#b8864a");
  // the tea awning (A3): a green awning over two stools and a small table
  const teaAw = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 2.2), lam("mkTea", () => ({ map: stripes("tea", "#2a7a4b", "#ece6d8") }))); teaAw.position.set(o[0] - 2.2, 2.4, o[2] - 6.6); teaAw.rotation.x = -Math.PI / 2 + 0.2; teaAw.material.side = THREE.DoubleSide; R.add(teaAw);
  box(o, -2.5, 0, -7.0, -1.9, 0.62, -6.4, "mkTeaTable", "#6a4a30");
  langSign(o, [0, 5.2, -8.95], 4.4, 1.0, 0, (lg) => sign("mkSign" + lg, 512, 116, "#2a2c34", "#ffd27a", lg === "tr" ? "SEMT PAZARI" : "STREET MARKET", 70), 1.1);
  // the Atlas team bus (a mover): open windows on the near (+z) side, Anton visible inside
  const bus = new THREE.Group(); R.add(bus);
  const bN = L("busNavy", "#143456"), bG = L("busGold", "#d9a640"), bIn = L("busInside", "#1d2232");
  mesh(new THREE.BoxGeometry(11, 1.0, 2.5), bN, [0, 0.85, 0], bus); mesh(new THREE.BoxGeometry(11, 0.5, 2.5), bN, [0, 2.7, 0], bus);
  mesh(new THREE.BoxGeometry(11, 0.12, 0.04), bG, [0, 1.25, 1.26], bus);
  for (let x = -5.4; x <= 5.4; x += 1.8) mesh(new THREE.BoxGeometry(0.16, 1.1, 0.12), bN, [x, 1.9, 1.19], bus);
  mesh(new THREE.BoxGeometry(11, 1.1, 0.1), bIn, [0, 1.9, -1.15], bus); mesh(new THREE.BoxGeometry(0.1, 1.1, 2.5), bN, [5.45, 1.9, 0], bus); mesh(new THREE.BoxGeometry(0.1, 1.1, 2.5), bN, [-5.45, 1.9, 0], bus);
  mesh(new THREE.BoxGeometry(11, 0.08, 2.4), bIn, [0, 1.38, 0], bus);
  for (const [x, z] of [[-3.6, -1.2], [3.6, -1.2], [-3.6, 1.2], [3.6, 1.2]]) { const w = mesh(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 18), tyre, [x, 0.5, z], bus); w.rotation.x = Math.PI / 2; }
  const bc = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), new THREE.MeshBasicMaterial({ map: crestT, transparent: true, alphaTest: 0.1 })); bc.position.set(-2.4, 0.85, 1.27); bc.layers.set(NOINK); bus.add(bc);
  const bt = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.6), new THREE.MeshBasicMaterial({ map: sign("busText", 512, 96, "#143456", "#d9a640", "ATLAS SK", 70), transparent: true })); bt.position.set(0.6, 0.85, 1.27); bt.layers.set(NOINK); bus.add(bt);
  propM.push({ m: bus, key: "bus" });

  // ================= HOTEL entrance (night, rain: lit doors, canopy, the charity banner, barriers, a black car) =================
  o = SETS2.hotel.o;
  ground(o, 60, 60, "htRoad", () => ({ map: rep(wet(), 18, 18) }));
  b.add(quad(W(o, -30, 0, -5), W(o, 30, 0, -5), W(o, 30, 16, -5), W(o, -30, 16, -5), 10, 4), lam("htFacade", () => ({ map: rep(facadeT("htFac", "#8a7a6a", "#2a3040", 0.75), 10, 4) })));
  glow(4.4, 2.8, [o[0], o[1] + 1.4, o[2] - 4.95], 0, new THREE.Color(2.0, 1.6, 1.0));
  box(o, -3.2, 3.0, -5, 3.2, 3.15, -1.6, "htCanopy", "#1d1b22");
  for (const s of [-1, 1]) box(o, s * 3.0 - 0.06, 0, -1.7, s * 3.0 + 0.06, 3.0, -1.58, "htPost", "#d9a640");
  langSign(o, [0, 4.6, -4.9], 7.2, 1.3, 0, (lg) => sign("htBanner" + lg, 1024, 184, "#143456", "#f3d27a", lg === "tr" ? "ANTON CRISTON VAKFI · YARDIM GECESİ" : "ANTON CRISTON FOUNDATION · CHARITY NIGHT", 64, "#d9a640"), 1.2);
  b.add(quad(W(o, -1.2, 0.015, 2), W(o, 1.2, 0.015, 2), W(o, 1.2, 0.015, -4.9), W(o, -1.2, 0.015, -4.9)), L("htCarpet", "#9a1c26"));
  for (const s of [-1, 1]) for (let z = -3.8; z <= 2.2; z += 1.2) { box(o, s * 1.9 - 0.03, 0, z, s * 1.9 + 0.03, 1.0, z + 1.0, "htBarL", "#b8bcc4"); box(o, s * 1.9 - 0.03, 0.95, z, s * 1.9 + 0.03, 1.0, z + 1.1, "htBarT", "#b8bcc4"); }
  box(o, 2.6, 0.3, 4.2, 7.0, 1.0, 6.0, "htCar", "#141418"); box(o, 3.4, 1.0, 4.4, 6.0, 1.55, 5.8, "htCarTop", "#22242c");

  // ================= CEMETERY (grey rain: rows of headstones, a fresh grave with CARLOS REYES, bare trees, a fence) =================
  o = SETS2.cemetery.o;
  ground(o, 80, 80, "cmGrass", () => ({ map: rep(grass(), 30, 30) }));
  for (let r = 0; r < 4; r++) for (let i = -5; i <= 5; i++) { if (r === 1 && i === 0) continue; const x = i * 2.2 + (r % 2) * 0.6, z = -3 - r * 3; box(o, x - 0.4, 0, z - 0.12, x + 0.4, 0.9 + ((i + r) % 3) * 0.12, z + 0.12, "cmStone" + ((i + r) % 2), (i + r) % 2 ? "#8a8a8e" : "#9a968e"); }
  const gs = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.7), new THREE.MeshBasicMaterial({ map: sign("cmName", 256, 200, "#8e8c86", "#2a2a2e", "CARLOS\nREYES", 52), color: new THREE.Color(0.9, 0.9, 0.9) }));
  box(o, -0.5, 0, -6.15, 0.5, 1.1, -5.9, "cmStoneNew", "#8e8c86"); gs.position.set(o[0], 0.68, o[2] - 5.88); R.add(gs);
  b.add(quad(W(o, -0.7, 0.03, -3.6), W(o, 0.7, 0.03, -3.6), W(o, 0.7, 0.03, -5.8), W(o, -0.7, 0.03, -5.8)), L("cmSoil", "#4a3426"));
  for (const [x, z] of [[-8, -10], [7, -12], [-12, -4], [11, -5]]) { box(o, x - 0.2, 0, z - 0.2, x + 0.2, 5, z + 0.2, "cmTrunk", "#3a2e26"); for (const [dx, dy, rz] of [[0.8, 4, -0.6], [-0.7, 3.4, 0.7], [0.3, 4.6, -0.2]]) { const br = mesh(new THREE.BoxGeometry(0.1, 2.2, 0.1), L("cmBranch", "#3a2e26"), [o[0] + x + dx * 0.6, dy, o[2] + z]); br.rotation.z = rz; } }
  for (let x = -24; x <= 24; x += 0.6) box(o, x - 0.025, 0, -16.02, x + 0.025, 1.6, -15.98, "cmFence", "#2a2e36");

  // ================= UNDER THE BRIDGE (concrete deck overhead, pillars, cardboard, a fire barrel, the canal edge) =================
  o = SETS2.bridge.o;
  ground(o, 60, 60, "brGround", () => ({ map: rep(wet(), 18, 18) }));
  box(o, -14, 4.2, -8, 14, 5.0, 6, "brDeck", "#6a6660");
  for (const x of [-6, 6]) box(o, x - 0.6, 0, -7, x + 0.6, 4.2, -5.8, "brPillar", "#7a7670");
  b.add(quad(W(o, -14, 0, -7.5), W(o, 14, 0, -7.5), W(o, 14, 4.2, -7.5), W(o, -14, 4.2, -7.5), 6, 2), lam("brWall", () => ({ map: rep(brick("br", [90, 84, 78]), 6, 2) })));
  b.add(quad(W(o, -30, 0.01, 9), W(o, 30, 0.01, 9), W(o, 30, 0.01, 7), W(o, -30, 0.01, 7)), L("brCanal", "#142030"));
  for (const [x, z, r] of [[-1.4, -3.0, 0.2], [-0.4, -3.4, -0.1], [0.8, -3.1, 0.4]]) { const c = mesh(new THREE.BoxGeometry(1.1, 0.06, 1.8), L("brCard", "#a8804a"), [o[0] + x, 0.03, o[2] + z]); c.rotation.y = r; }
  const barrel = mesh(new THREE.CylinderGeometry(0.32, 0.3, 0.8, 14), L("brBarrel", "#5a3a2a"), [o[0] - 2.2, 0.4, o[2] - 1.4]);
  const fire = new THREE.Mesh(new THREE.SphereGeometry(0.26, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.0, 1.4, 0.4) })); fire.position.set(o[0] - 2.2, 0.85, o[2] - 1.4); fire.scale.set(1, 0.6, 1); R.add(fire); halo([o[0] - 2.2, 1.0, o[2] - 1.4], 2.6, new THREE.Color(1.6, 0.7, 0.2)); void barrel;

  // ================= STADIUM GATE (night: concrete facade, GATE 3 sign, turnstiles, floodlight glow over the wall) =================
  o = SETS2.gate.o;
  ground(o, 60, 40, "gtGround", () => ({ map: rep(paving(), 30, 20) }));
  b.add(quad(W(o, -30, 0, -4), W(o, 30, 0, -4), W(o, 30, 10, -4), W(o, -30, 10, -4), 10, 3), L("gtWall", "#8a8a8e"));
  for (let x = -24; x <= 24; x += 4) box(o, x - 0.3, 0, -4, x + 0.3, 10, -3.6, "gtRib", "#6a6a70");
  langSign(o, [0, 4.6, -3.55], 3.0, 1.0, 0, (lg) => sign("gtSign" + lg, 384, 128, "#143456", "#f4f1ea", lg === "tr" ? "KAPI 3" : "GATE 3", 80, "#d9a640"), 1.2);
  glow(3.6, 3.0, [o[0], o[1] + 1.5, o[2] - 3.55], 0, new THREE.Color(1.0, 0.95, 0.85));
  for (let i = -2; i <= 2; i++) { box(o, i * 0.9 - 0.12, 0, -2.6, i * 0.9 + 0.12, 1.0, -1.8, "gtTurn", "#b8bcc4"); box(o, i * 0.9 - 0.4, 0.92, -2.24, i * 0.9 + 0.4, 0.96, -2.16, "gtArm", "#d9a640"); }
  for (const x of [-14, 14]) { glow(5, 2, [o[0] + x, 14, o[2] - 14], 0, new THREE.Color(3, 2.9, 2.6)); halo([o[0] + x, 14, o[2] - 13], 18, new THREE.Color(1.2, 1.15, 1.0)); }

  // ================= RAINY ELECTRONICS WINDOW (the gala on five TVs, sign per language) =================
  o = SETS2.shopr.o;
  ground(o, 40, 40, "shrRoad", () => ({ map: rep(wet(), 14, 14) }));
  b.add(quad(W(o, -12, 0, -4), W(o, 12, 0, -4), W(o, 12, 7, -4), W(o, -12, 7, -4), 6, 2), lam("shrFacade", () => ({ map: rep(brick("shr", [76, 40, 34]), 6, 2) })));
  glow(5.2, 2.4, [o[0], o[1] + 1.6, o[2] - 3.95], 0, new THREE.Color(0.4, 0.38, 0.36));
  const gscr = ctex("galaScreen2", 512, 288, (g) => {
    g.fillStyle = "#151a3a"; g.fillRect(0, 0, 512, 288);
    const gr = g.createRadialGradient(256, 110, 10, 256, 110, 90); gr.addColorStop(0, "#fff3c0"); gr.addColorStop(0.5, "#e6b444"); gr.addColorStop(1, "#8a5a14");
    g.fillStyle = gr; g.beginPath(); g.arc(256, 110, 70, 0, 7); g.fill(); g.fillStyle = "#9a1c26"; g.fillRect(0, 220, 512, 68); g.fillStyle = "#d9a640"; g.fillRect(0, 218, 512, 4);
    g.fillStyle = "#23232e"; g.beginPath(); g.ellipse(170, 240, 16, 40, 0, 0, 7); g.fill(); g.beginPath(); g.arc(170, 190, 16, 0, 7); g.fillStyle = "#f1c9a4"; g.fill();
  });
  for (const [x, y, w] of [[-1.6, 1.9, 1.5], [0.2, 1.9, 1.7], [1.9, 1.9, 1.3], [-0.7, 0.9, 1.1], [1.1, 0.9, 1.1]]) { glow(w, w * 0.56, [o[0] + x, y, o[2] - 3.9], 0, new THREE.Color(1.6, 1.6, 1.6), gscr).layers.set(NOINK); halo([o[0] + x, y, o[2] - 3.7], w * 1.6, new THREE.Color(0.5, 0.45, 0.6)); }
  langSign(o, [0, 3.2, -3.92], 5.6, 0.6, 0, (lg) => sign("shrSign" + lg, 512, 64, "#1a1020", "#ff8a5a", lg === "tr" ? "ELEKTRONİK" : "ELECTRONICS", 40), 2.0);

  // ================= ROOMS =================
  const wood = L("deskWood2", "#7a4a2a"), dark = L("darkProp2", "#2a2c34"), white = L("whiteProp2", "#ece8de");
  // meeting room: long table, chairs, Weber's name plate, a door ajar on the right, a window
  o = roomFn("meeting", "#c8bca8", "#6a5a4a", 5, 4, 3.2);
  b.add(boxGeo(W(o, -2.0, 0.72, -2.2), W(o, 2.0, 0.8, -1.0)), wood);
  for (const x of [-1.9, 1.9]) b.add(boxGeo(W(o, x - 0.05, 0, -2.1), W(o, x + 0.05, 0.72, -1.1)), wood);
  for (const x of [-1.4, 0, 1.4]) b.add(boxGeo(W(o, x - 0.3, 0, -3.0), W(o, x + 0.3, 1.1, -2.6)), L("mtChair", "#2a2228"));
  langSign(o, [-0.2, 0.92, -0.98], 0.9, 0.22, 0, (lg) => sign("plate" + lg, 512, 128, "#d9a640", "#1d1b22", lg === "tr" ? "PAUL WEBER · Sportif Direktör" : "PAUL WEBER · Sporting Director", 44), 1.0);
  box(o, -0.25, 0.8, -0.97, 0.25, 0.92, -0.95, "plateBase", "#3a2e26");
  glow(2.2, 1.6, [o[0] + 1.6, 1.7, o[2] - 3.98], 0, new THREE.Color(1.9, 1.5, 0.9));
  const door = mesh(new THREE.BoxGeometry(1.0, 2.1, 0.06), L("mtDoor", "#6a4a30"), [o[0] + 4.55, 1.05, o[2] + 1.8]); door.rotation.y = 0.7;
  // bus interior: two seat rows, windows on the left wall onto the rainy market, the aisle
  o = roomFn("bus", "#2a3044", "#3a3d4a", 1.5, 6, 2.4);
  for (let z = -5; z <= 4; z += 1.1) for (const x of [-1.0, 1.0]) { b.add(boxGeo(W(o, x - 0.42, 0.42, z - 0.25), W(o, x + 0.42, 0.55, z + 0.25)), L("busSeat", "#3a5a9a")); b.add(boxGeo(W(o, x - 0.42, 0.55, z + 0.2), W(o, x + 0.42, 1.2, z + 0.3)), L("busSeatB", "#2f4a80")); }
  for (let z = -5.2; z <= 4.4; z += 1.8) glow(1.6, 0.9, [o[0] - 1.48, 1.55, o[2] + z], Math.PI / 2, new THREE.Color(1.1, 1.1, 1.15), marketWin()).layers.set(NOINK);
  for (let z = -5.2; z <= 4.4; z += 1.8) glow(1.6, 0.9, [o[0] + 1.48, 1.55, o[2] + z], -Math.PI / 2, new THREE.Color(0.9, 0.92, 1.0), marketWin()).layers.set(NOINK);
  // the Reyes kitchen: table with bills, window, a door with the eviction notice, two bags, a hanging lamp
  o = roomFn("flat", "#b8a07a", tileTex2("#c8b8a0", "#b8a890", "flat"), 4, 3.5, 2.8);
  b.add(boxGeo(W(o, -0.8, 0.72, -1.9), W(o, 0.8, 0.78, -1.0)), wood);
  for (const x of [-0.75, 0.75]) b.add(boxGeo(W(o, x - 0.04, 0, -1.85), W(o, x + 0.04, 0.72, -1.05)), wood);
  for (const [x, z, r] of [[-0.3, -1.5, 0.2], [0.1, -1.3, -0.3], [0.35, -1.6, 0.5]]) { const pp = mesh(new THREE.PlaneGeometry(0.22, 0.3), white, [o[0] + x, 0.785, o[2] + z]); pp.rotation.set(-Math.PI / 2, 0, r); }
  glow(1.2, 1.0, [o[0] - 1.6, 1.6, o[2] - 3.48], 0, new THREE.Color(0.9, 0.95, 1.1));
  box(o, 3.0, 0, -3.48, 4.0, 2.1, -3.42, "flatDoor", "#6a4a30");
  const notice = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.56), white); notice.position.set(o[0] + 3.5, 1.5, o[2] - 3.4); R.add(notice); propM.push({ m: notice, key: "notice" });
  const bags = propGroup("bags"); for (const x of [2.4, 2.9]) mesh(new THREE.BoxGeometry(0.45, 0.4, 0.3), L("bag", x > 2.5 ? "#3a5a7a" : "#6a3a3a"), [o[0] + x, 0.2, o[2] - 2.6], bags);
  // shelter: rows of cots with grey blankets, high small windows
  o = roomFn("shelter", "#8a8e98", "#5a5a5e", 6, 4, 3.4);
  for (let x = -5; x <= 5; x += 1.4) for (const z of [-3.2, -0.6]) { b.add(boxGeo(W(o, x - 0.4, 0.35, z - 0.95), W(o, x + 0.4, 0.45, z + 0.95)), L("cot", "#6a7080")); b.add(boxGeo(W(o, x - 0.42, 0.45, z - 0.3), W(o, x + 0.42, 0.52, z + 0.95)), L("blanket", "#7a6a5a")); }
  for (let x = -4.5; x <= 4.5; x += 3) glow(1.0, 0.4, [o[0] + x, 2.9, o[2] - 3.98], 0, new THREE.Color(0.5, 0.55, 0.7));
  // rehab gym: blue mats, parallel bars, one plastic chair (empty or Anton's)
  o = roomFn("rehab", "#d8e0e4", "#a8b0b4", 5, 4, 3.2);
  b.add(quad(W(o, -3, 0.01, 1), W(o, 1, 0.01, 1), W(o, 1, 0.01, -3), W(o, -3, 0.01, -3)), L("mat", "#3a6a9a"));
  for (const z of [-2.2, -1.2]) { b.add(boxGeo(W(o, -2.6, 0.95, z - 0.03), W(o, 0.6, 1.0, z + 0.03)), L("bar", "#b8bcc4")); for (const x of [-2.5, 0.5]) b.add(boxGeo(W(o, x - 0.03, 0, z - 0.03), W(o, x + 0.03, 1.0, z + 0.03)), L("bar", "#b8bcc4")); }
  b.add(boxGeo(W(o, 1.6, 0.42, -1.6), W(o, 2.1, 0.47, -1.1)), L("chairP", "#d8433a")); b.add(boxGeo(W(o, 2.05, 0.47, -1.6), W(o, 2.1, 0.95, -1.1)), L("chairP", "#d8433a"));
  for (const [x, z] of [[1.65, -1.55], [2.05, -1.55], [1.65, -1.15], [2.05, -1.15]]) b.add(boxGeo(W(o, x - 0.02, 0, z - 0.02), W(o, x + 0.02, 0.42, z + 0.02)), dark);
  glow(2.4, 1.4, [o[0] - 1, 1.8, o[2] - 3.98], 0, new THREE.Color(1.3, 1.35, 1.4));
  // press room: Imperia sponsor wall, a table with mics
  o = roomFn("press", "#1d1b22", "#2a2c34", 5, 4, 3.6);
  glow(8, 3.4, [o[0], 1.7, o[2] - 3.95], 0, new THREE.Color(1.15, 1.15, 1.15), (() => { const t = imperiaT(); t.wrapS = THREE.RepeatWrapping; t.repeat.set(2, 1); return t; })()).layers.set(NOINK);
  b.add(boxGeo(W(o, -1.8, 0.72, -2.2), W(o, 1.8, 0.8, -1.4)), L("pressTable", "#3a2a4a"));
  b.add(boxGeo(W(o, -1.8, 0, -1.42), W(o, 1.8, 0.72, -1.4)), L("pressSkirt", "#4b1d6e"));
  for (const x of [-0.3, 0, 0.3]) b.add(boxGeo(W(o, x - 0.02, 0.8, -1.6), W(o, x + 0.02, 1.15, -1.56)), dark);
  // hotel room: bed, a desk with the Golden Orb, a night window
  o = roomFn("hotelroom", "#3a3040", "#4a3a3a", 4, 3.5, 2.8);
  b.add(boxGeo(W(o, 0.4, 0, -3.4), W(o, 2.6, 0.5, -1.2)), L("bed", "#e8e2d4")); b.add(boxGeo(W(o, 0.4, 0.5, -3.4), W(o, 2.6, 1.1, -3.3)), L("bedHead", "#5a3a2a"));
  b.add(boxGeo(W(o, -2.2, 0.74, -3.3), W(o, -0.8, 0.8, -2.6)), wood);
  for (const x of [-2.15, -0.85]) b.add(boxGeo(W(o, x - 0.03, 0, -3.25), W(o, x + 0.03, 0.74, -2.65)), wood);
  const orbProp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 20, 14), new THREE.MeshLambertMaterial({ color: new THREE.Color(1.6, 1.15, 0.35), emissive: new THREE.Color(0.35, 0.22, 0.04) })); orbProp.position.set(o[0] - 1.5, 1.0, o[2] - 2.95); R.add(orbProp);
  box(o, -1.62, 0.8, -3.07, -1.38, 0.86, -2.83, "orbBase", "#3a2e26");
  glow(2.4, 1.6, [o[0] - 0.4, 1.6, o[2] - 3.48], 0, new THREE.Color(1.1, 1.1, 1.1), ctex("cityNight2", 512, 256, (g, r) => { g.fillStyle = "#0b1030"; g.fillRect(0, 0, 512, 256); for (let i = 0; i < 30; i++) { const w = 20 + r() * 40, h = 60 + r() * 160, x = r() * 512; g.fillStyle = "#151326"; g.fillRect(x, 256 - h, w, h); for (let y = 256 - h + 6; y < 250; y += 12) for (let xx = x + 4; xx < x + w - 4; xx += 9) if (r() > 0.5) { g.fillStyle = "#ffd27a"; g.fillRect(xx, y, 4, 6); } } })).layers.set(NOINK);

  // ================= props on existing sets =================
  // the S5 foundation sign at the park, the hospital x-ray light box and wall TV
  langSign([400, 0, 0], [5.5, 1.6, -13.5], 3.0, 1.0, -0.3, (lg) => sign("fdSign" + lg, 768, 256, "#143456", "#f3d27a", lg === "tr" ? "ANTON CRISTON VAKFI\nÇocuk Futbol Okulu" : "ANTON CRISTON FOUNDATION\nKids' Football School", 54, "#d9a640"), 1.15, "school");
  const ho: V3 = [0, 0, 1160];
  glow(1.0, 1.0, [ho[0] - 2.46, 1.7, ho[2] - 3.0], Math.PI / 2, new THREE.Color(1.3, 1.4, 1.6), xray()).layers.set(NOINK);
  glow(1.2, 0.7, [ho[0] + 2.46, 2.0, ho[2] - 2.4], -Math.PI / 2, new THREE.Color(1.5, 1.5, 1.5), gscr).layers.set(NOINK);
  return { langM, propM, bus, car, orbProp };
}
const tileTex2 = (a: string, c: string, key: string) => ctex("tile2" + key, 256, 256, (g) => { for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? a : c; g.fillRect(x * 32, y * 32, 32, 32); } });
