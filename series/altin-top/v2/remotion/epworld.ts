// ALTIN TOP episode engine world: every set of the series in one scene (B01's gala hall + park come from World),
// posed per frame from a JSON spec (shots -> set, light, camera rig, cast with poses, ball, weather).
// Sets: gala (origin), park (x 400), academy pitch (x 1200), stadium (x -800), rooms (z 800+: office, dorm, locker,
// studio, restaurant, corridor, hospital, kitchen, car), alley (x -1600), shop street (x -1600, z 300).
import * as THREE from "three";
import { Batch, boxGeo, quad, V, lam } from "../kapi/build";
import { ctex, rep, grass } from "../kapi/paint";
import { fxCloud } from "../kapi/toon";
import { NOINK } from "../kapi/ink";
import { TONE } from "../kapi/shade";
import { CARD_U } from "../kapi/cardshade";
import { untone } from "../kapi/shade";
import { World } from "./world";
import { haloTex, type StageLamp } from "./stage";
import { drawCast, CAST, type Pose } from "./cast";
import { eyeCU } from "./toon";
import { SETS2, SETLAMPS, buildSets2, type V2Bits } from "./sets2";
import { talking, VO } from "../yanki/core";
import type { V3, Cam } from "../yanki/core";
import type { Pen } from "../kapi/toon";

// ---------------- spec types ----------------
export type CastSpec = { k: string; at: [number, number]; y?: number; to?: [number, number]; pose?: Pose; talk?: string; run?: boolean; hide?: number[] };
export type CamSpec = { t: string; who?: string[]; side?: number; d?: number; h?: number; fov?: number; push?: number; roll?: number;
  pos?: V3; look?: V3; pos2?: V3; look2?: V3 };
export type ShotSpec = { a: number; b: number; set: string; light?: string; cam: CamSpec; cast: CastSpec[]; ball?: { from: V3; to: V3; a: number; b: number; arc?: number };
  rain?: number; snow?: number; confetti?: number; flash?: number; eye?: number; tint?: string; dof?: number; mem?: boolean; crowd?: string;
  lang?: string; props?: string[]; bus?: [number, number]; car?: [number, number]; orbVis?: boolean };

// ---------------- set origins + their wide shots ----------------
export const SETS: Record<string, { o: V3; light: string; wide: { pos: V3; look: V3; fov: number } }> = {
  gala: { o: [0, 0, 0], light: "hall", wide: { pos: [3.4, 9.6, 5], look: [0, 1, -12], fov: 46 } },
  stage: { o: [0, 1.2, -16.2], light: "hall", wide: { pos: [2.5, 4.5, -6], look: [0, 1.5, -16], fov: 44 } },
  park: { o: [400, 0, 0], light: "day", wide: { pos: [-6, 16, 18], look: [-3, 0, -2], fov: 50 } },
  parkg: { o: [400, 0, 0], light: "golden", wide: { pos: [-6, 16, 18], look: [-3, 0, -2], fov: 50 } },
  parks: { o: [400, 0, 0], light: "snowday", wide: { pos: [-6, 16, 18], look: [-3, 0, -2], fov: 50 } },
  academy: { o: [1200, 0, 0], light: "rainday", wide: { pos: [0, 9, 34], look: [0, 2, 8], fov: 46 } },
  academyn: { o: [1200, 0, 0], light: "floodnight", wide: { pos: [-10, 14, 30], look: [0, 0, 0], fov: 46 } },
  stadium: { o: [-800, 0, 0], light: "stadium", wide: { pos: [0, 26, 52], look: [0, 0, 0], fov: 50 } },
  office: { o: [0, 0, 800], light: "golden_in", wide: { pos: [3, 2.6, 4.2], look: [0, 1.1, -1.5], fov: 50 } },
  dorm: { o: [0, 0, 860], light: "dorm", wide: { pos: [3, 2.4, 4.2], look: [0, 1.0, -1.5], fov: 50 } },
  locker: { o: [0, 0, 920], light: "locker", wide: { pos: [3, 2.4, 4.2], look: [0, 1.1, -1.5], fov: 50 } },
  studio: { o: [0, 0, 980], light: "studio", wide: { pos: [0, 2.6, 5.4], look: [0, 1.2, -1.5], fov: 48 } },
  restaurant: { o: [0, 0, 1040], light: "rooftop", wide: { pos: [3, 2.4, 4.2], look: [0, 1.1, -1.5], fov: 50 } },
  corridor: { o: [0, 0, 1100], light: "corridor", wide: { pos: [0.6, 1.9, 5.5], look: [0, 1.2, -3], fov: 48 } },
  hospital: { o: [0, 0, 1160], light: "hospital", wide: { pos: [0.6, 1.9, 5.5], look: [0, 1.2, -3], fov: 48 } },
  kitchen: { o: [0, 0, 1220], light: "kitchen", wide: { pos: [3, 2.4, 4.2], look: [0, 1.1, -1.5], fov: 50 } },
  car: { o: [0, 0, 1280], light: "golden_in", wide: { pos: [0.8, 1.4, 1.6], look: [-1, 1.1, -3], fov: 48 } },
  alley: { o: [-1600, 0, 0], light: "alley", wide: { pos: [2, 3.2, 9], look: [0, 1.2, -4], fov: 48 } },
  shop: { o: [-1600, 0, 300], light: "snownight", wide: { pos: [2.5, 2.4, 6], look: [0, 1.2, -2], fov: 48 } },
  black: { o: [0, -500, 0], light: "black", wide: { pos: [0, 2, 5], look: [0, 1, 0], fov: 40 } },
  ...SETS2,
};
const SO = (set: string, p: [number, number], y = 0): V3 => { const o = SETS[set].o; return [o[0] + p[0], o[1] + y, o[2] + p[1]]; };

// ---------------- textures ----------------
const crowdTex = (k: number) => ctex("crowdStand" + k, 1024, 256, (g, r) => {
  g.fillStyle = "#1b2238"; g.fillRect(0, 0, 1024, 256);
  const cols = ["#d8433a", "#f4f1ea", "#143456", "#d9a640", "#3a6fc4", "#e8c45a", "#2a2c34", "#7a1f2e"];
  for (let row = 0; row < 8; row++) for (let i = 0; i < 46; i++) {
    const x = i * 22.3 + (row % 2) * 11 + r() * 4, y = 18 + row * 30 + r() * 3;
    g.fillStyle = cols[Math.floor(r() * (k === 1 ? 4 : cols.length))]; g.beginPath(); g.ellipse(x, y + 12, 9, 10, 0, 0, 7); g.fill();
    g.fillStyle = ["#f1c9a4", "#c99067", "#ffe2c2", "#ecd0b6"][Math.floor(r() * 4)]; g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill();
    g.strokeStyle = "#0b0b10"; g.lineWidth = 1.5; g.stroke();
  }
});
const cityTex = () => ctex("cityNight", 1024, 512, (g, r) => {
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, "#0b1030"); gr.addColorStop(0.6, "#3a2850"); gr.addColorStop(1, "#d07a40");
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 40; i++) {
    const w = 20 + r() * 50, h = 80 + r() * 280, x = r() * 1024; g.fillStyle = "#151326"; g.fillRect(x, 512 - h, w, h);
    for (let y = 512 - h + 8; y < 505; y += 14) for (let xx = x + 4; xx < x + w - 4; xx += 10) if (r() > 0.45) { g.fillStyle = r() > 0.5 ? "#ffd27a" : "#ffeebb"; g.fillRect(xx, y, 5, 7); }
  }
});
const galaScreen = () => ctex("galaScreen", 512, 288, (g) => {
  g.fillStyle = "#151a3a"; g.fillRect(0, 0, 512, 288);
  const gr = g.createRadialGradient(256, 110, 10, 256, 110, 90); gr.addColorStop(0, "#fff3c0"); gr.addColorStop(0.5, "#e6b444"); gr.addColorStop(1, "#8a5a14");
  g.fillStyle = gr; g.beginPath(); g.arc(256, 110, 70, 0, 7); g.fill();
  g.fillStyle = "#9a1c26"; g.fillRect(0, 220, 512, 68); g.fillStyle = "#d9a640"; g.fillRect(0, 218, 512, 4);
  g.fillStyle = "#1d1b22"; g.beginPath(); g.ellipse(170, 240, 16, 40, 0, 0, 7); g.fill(); g.beginPath(); g.arc(170, 190, 16, 0, 7); g.fillStyle = "#f1c9a4"; g.fill();
  g.font = "700 28px sans-serif"; g.fillStyle = "#ffffff"; g.textAlign = "center"; g.fillText("ALTIN KÜRE", 256, 40);
});
const lockerTex = () => ctex("lockers", 256, 512, (g) => {
  g.fillStyle = "#2a4a6a"; g.fillRect(0, 0, 256, 512);
  for (let x = 0; x < 256; x += 64) { g.strokeStyle = "#0b0b10"; g.lineWidth = 4; g.strokeRect(x + 2, 2, 60, 508); g.fillStyle = "#d9a640"; g.fillRect(x + 48, 230, 6, 30); for (let y = 30; y < 90; y += 10) { g.fillStyle = "#1b2a3c"; g.fillRect(x + 14, y, 36, 4); } }
});
const windowTex = (warm: string) => ctex("win" + warm, 256, 256, (g) => {
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, warm); gr.addColorStop(1, "#fff3d0"); g.fillStyle = gr; g.fillRect(0, 0, 256, 256);
  g.fillStyle = "#3a2e26"; g.fillRect(124, 0, 8, 256); g.fillRect(0, 124, 256, 8);
});
const wetAsphalt = () => ctex("wetAsphalt", 512, 512, (g, r) => {
  g.fillStyle = "#1a1d26"; g.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 3000; i++) { g.fillStyle = r() > 0.5 ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.25)"; g.fillRect(r() * 512, r() * 512, 2, 2); }
  for (let i = 0; i < 10; i++) { g.fillStyle = "rgba(120,140,190,0.25)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 30 + r() * 50, 10 + r() * 20, 0, 0, 7); g.fill(); }
});
const brickTex = () => ctex("brickDark", 256, 256, (g, r) => {
  g.fillStyle = "#2a1e1e"; g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 16) for (let x = (y / 16) % 2 ? -16 : 0; x < 256; x += 32) { g.fillStyle = `rgb(${70 + r() * 25},${36 + r() * 12},${30 + r() * 10})`; g.fillRect(x + 1, y + 1, 30, 14); }
});
const tileTex = (a: string, b: string, key: string) => ctex("tile" + key, 256, 256, (g) => {
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) { g.fillStyle = (x + y) % 2 ? a : b; g.fillRect(x * 32, y * 32, 32, 32); }
});
const pitchBig = () => ctex("pitchBig", 512, 512, (g, r) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#4f9a3c" : "#5aa846"; g.fillRect(0, i * 64, 512, 64); }
  for (let i = 0; i < 1500; i++) { g.fillStyle = r() > 0.5 ? "rgba(0,40,0,0.12)" : "rgba(200,255,160,0.08)"; g.fillRect(r() * 512, r() * 512, 2, 3); }
});
const netTex = () => ctex("goalNetE", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256); g.strokeStyle = "rgba(245,245,240,1)"; g.lineWidth = 3;
  for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
});
const ballTex = () => ctex("ballPanelsE", 256, 128, (g) => {
  g.fillStyle = "#f6f4ee"; g.fillRect(0, 0, 256, 128); g.fillStyle = "#1d1b22";
  for (const [x, y] of [[32, 30], [96, 30], [160, 30], [224, 30], [0, 95], [64, 95], [128, 95], [192, 95], [256, 95]]) { g.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2; g.lineTo(x + Math.cos(a) * 18, y + Math.sin(a) * 18); } g.fill(); }
});

// ---------------- weather / confetti (camera-attached point clouds) ----------------
const makeCloud = (n: number, col: THREE.Color, size: number, seed: number) => {
  const pos = new Float32Array(n * 3); let s = seed;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < n; i++) { pos[i * 3] = r(); pos[i * 3 + 1] = r(); pos[i * 3 + 2] = r(); }
  const g = new THREE.BufferGeometry(); g.setAttribute("seed", new THREE.BufferAttribute(pos, 3)); g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  const m = new THREE.PointsMaterial({ color: col, size, sizeAttenuation: true, transparent: true, opacity: 0.85, depthWrite: false, fog: false });
  const p = new THREE.Points(g, m); p.frustumCulled = false; p.layers.set(NOINK); return p;
};

// ---------------- the world ----------------
export class EpWorld extends World {
  private eball: THREE.Mesh;
  private rainP: THREE.Points; private snowP: THREE.Points; private confP: THREE.Points;
  private rainL: THREE.LineSegments;
  private emis: THREE.Mesh[] = [];
  private v2!: V2Bits;

  constructor() {
    super();
    const R = this.root, b = new Batch();
    const hm = haloTex();
    const halo = (p: V3, s: number, col: THREE.Color) => { const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: hm, color: col, fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending })); sp.position.set(...p); sp.scale.setScalar(s); sp.layers.set(NOINK); R.add(sp); };
    const glow = (w: number, h: number, p: V3, ry: number, col: THREE.Color, map?: THREE.Texture) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: col, map, fog: false })); m.position.set(...p); m.rotation.y = ry; R.add(m); return m; };
    const chalk = lam("chalkLineE", () => ({ color: "#f4f2ea" }));
    const pitch = (o: V3, W: number, L: number, key: string) => {
      b.add(quad(V(o[0] - W - 4, 0.004, o[2] + L + 4), V(o[0] + W + 4, 0.004, o[2] + L + 4), V(o[0] + W + 4, 0.004, o[2] - L - 4), V(o[0] - W - 4, 0.004, o[2] - L - 4), 4, 6), lam(key, () => ({ map: rep(pitchBig(), 4, 6) })));
      const lw = 0.1, cy = 0.012;
      const line = (x0: number, z0: number, x1: number, z1: number) => { const dx = x1 - x0, dz = z1 - z0, Ln = Math.hypot(dx, dz), nx = (-dz / Ln) * lw / 2, nz = (dx / Ln) * lw / 2;
        b.add(quad(V(o[0] + x0 - nx, cy, o[2] + z0 - nz), V(o[0] + x0 + nx, cy, o[2] + z0 + nz), V(o[0] + x1 + nx, cy, o[2] + z1 + nz), V(o[0] + x1 - nx, cy, o[2] + z1 - nz)), chalk); };
      line(-W, -L, -W, L); line(W, -L, W, L); line(-W, -L, W, -L); line(-W, L, W, L); line(-W, 0, W, 0);
      for (let i = 0; i < 48; i++) { const a0 = (i / 48) * 6.283, a1 = ((i + 1) / 48) * 6.283, r = W * 0.27; line(Math.cos(a0) * r, Math.sin(a0) * r, Math.cos(a1) * r, Math.sin(a1) * r); }
      for (const s of [-1, 1]) { const bw = W * 0.6, bd = L * 0.3; line(-bw, s * L, -bw, s * (L - bd)); line(bw, s * L, bw, s * (L - bd)); line(-bw, s * (L - bd), bw, s * (L - bd)); line(-0.5, s * (L - bd * 0.7), 0.5, s * (L - bd * 0.7)); }
      const post = lam("goalPostE", () => ({ color: "#f6f6f2" })), GW = 3.66, GH = 2.44, T = 0.08;
      const net = new THREE.MeshBasicMaterial({ map: rep(netTex(), 14, 6), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, color: new THREE.Color(0.9, 0.9, 0.88) });
      for (const s of [-1, 1]) {
        const z = o[2] + s * L;
        for (const x of [-GW, GW]) b.add(boxGeo(V(o[0] + x - T, 0, z - T), V(o[0] + x + T, GH, z + T)), post);
        b.add(boxGeo(V(o[0] - GW - T, GH - T, z - T), V(o[0] + GW + T, GH + T, z + T)), post);
        const n = new THREE.Mesh(new THREE.PlaneGeometry(2 * GW, Math.hypot(GH, 1.6)), net); n.position.set(o[0], GH / 2, z + s * 0.8); n.rotation.x = s * Math.atan2(1.6, GH); n.layers.set(NOINK); R.add(n);
      }
    };

    // ================= ACADEMY (x 1200): pitch, fence, iron gate with the crest, floodlight masts, the dorm block =================
    const AO = SETS.academy.o;
    b.add(quad(V(AO[0] - 150, 0, 150), V(AO[0] + 150, 0, 150), V(AO[0] + 150, 0, -150), V(AO[0] - 150, 0, -150), 60, 60), lam("acGrass", () => ({ map: rep(grass(), 60, 60) })));
    pitch(AO, 20, 30, "acPitch");
    const iron = lam("ironE", () => ({ color: "#20242c" }));
    for (let x = -26; x <= 26; x += 1.2) b.add(boxGeo(V(AO[0] + x - 0.04, 0, AO[2] + 36 - 0.04), V(AO[0] + x + 0.04, 2.4, AO[2] + 36 + 0.04)), iron);
    b.add(boxGeo(V(AO[0] - 26, 2.3, AO[2] + 35.95), V(AO[0] + 26, 2.4, AO[2] + 36.05)), iron);
    for (const s of [-1, 1]) b.add(boxGeo(V(AO[0] + s * 3.2 - 0.3, 0, AO[2] + 35.7), V(AO[0] + s * 3.2 + 0.3, 4.2, AO[2] + 36.3)), lam("gatePier", () => ({ color: "#6a6460" })));
    b.add(boxGeo(V(AO[0] - 3.4, 4.0, AO[2] + 35.8), V(AO[0] + 3.4, 4.4, AO[2] + 36.2)), iron);
    const crestT = ctex("atlasCrestBig", 512, 512, (g) => {
      g.clearRect(0, 0, 512, 512); g.translate(256, 256);
      g.beginPath(); g.moveTo(-170, -190); g.lineTo(170, -190); g.lineTo(170, 20); g.quadraticCurveTo(170, 170, 0, 235); g.quadraticCurveTo(-170, 170, -170, 20); g.closePath();
      g.fillStyle = "#143456"; g.fill(); g.lineWidth = 26; g.strokeStyle = "#d9a640"; g.stroke();
      g.fillStyle = "#d9a640"; g.font = "800 230px sans-serif"; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText("A", 0, 0);
      g.font = "700 46px sans-serif"; g.fillText("ATLAS", 0, 150);
    });
    const crestM = new THREE.MeshBasicMaterial({ map: crestT, transparent: true, alphaTest: 0.1 });
    const cr = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.2), crestM); cr.position.set(AO[0], 5.6, AO[2] + 36.2); R.add(cr);
    for (const [x, z] of [[-24, -32], [24, -32], [-24, 32], [24, 32]]) {
      b.add(boxGeo(V(AO[0] + x - 0.25, 0, AO[2] + z - 0.25), V(AO[0] + x + 0.25, 18, AO[2] + z + 0.25)), iron);
      const pan = new THREE.Mesh(new THREE.BoxGeometry(3, 1.6, 0.3), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.2, 0.2, 0.22) })); pan.position.set(AO[0] + x, 18.6, AO[2] + z); pan.lookAt(AO[0], 0, AO[2]); R.add(pan); this.emis.push(pan);
    }
    // the dorm block behind the far goal, window grid
    const dorm = new THREE.Mesh(new THREE.BoxGeometry(40, 10, 8), lam("dormBlock", () => ({ color: "#b8a890" }))); dorm.position.set(AO[0], 5, AO[2] - 48); dorm.castShadow = true; R.add(dorm);
    for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) { const w = glow(1.6, 1.4, [AO[0] - 16.5 + i * 3, 3 + j * 3.6, AO[2] - 43.95], 0, new THREE.Color(1.6, 1.3, 0.7)); w.layers.set(NOINK); }

    // ================= STADIUM (x -800): pitch, stands with painted crowds, floodlight towers =================
    const SOo = SETS.stadium.o;
    pitch(SOo, 22, 34, "stPitch");
    const stand = (cx: number, cz: number, w: number, ry: number, k: number) => {
      const g = new THREE.Group(); g.position.set(SOo[0] + cx, 0, SOo[2] + cz); g.rotation.y = ry; R.add(g);
      for (let t = 0; t < 3; t++) {
        const tier = new THREE.Mesh(new THREE.PlaneGeometry(w, 8), new THREE.MeshLambertMaterial({ map: rep(crowdTex(k), w / 14, 1) }));
        tier.position.set(0, 2.5 + t * 4.6 + 2, -t * 5.2 - 2.5); tier.rotation.x = -0.72; g.add(tier); tier.layers.set(NOINK);
      }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w + 2, 0.4, 10), lam("stRoof", () => ({ color: "#2a2c34" }))); roof.position.set(0, 18, -12); g.add(roof);
      const back = new THREE.Mesh(new THREE.PlaneGeometry(w + 2, 20), lam("stBack", () => ({ color: "#1b1d26" }))); back.position.set(0, 10, -18); g.add(back);
      const ad = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.9), new THREE.MeshBasicMaterial({ map: ctex("adBoard" + k, 1024, 64, (q) => { q.fillStyle = "#143456"; q.fillRect(0, 0, 1024, 64); q.fillStyle = "#d9a640"; q.font = "700 44px sans-serif"; for (let x = 20; x < 1024; x += 260) q.fillText("ATLAS SK", x, 48); }), color: new THREE.Color(1.3, 1.3, 1.3) }));
      ad.position.set(0, 0.45, 2.2); g.add(ad);
    };
    stand(0, -44, 70, 0, 0); stand(0, 44, 70, Math.PI, 1); stand(-32, 0, 96, Math.PI / 2, 2); stand(32, 0, 96, -Math.PI / 2, 3);
    for (const [x, z] of [[-34, -46], [34, -46], [-34, 46], [34, 46]]) {
      b.add(boxGeo(V(SOo[0] + x - 0.4, 0, SOo[2] + z - 0.4), V(SOo[0] + x + 0.4, 30, SOo[2] + z + 0.4)), iron);
      const pan = new THREE.Mesh(new THREE.BoxGeometry(6, 3, 0.4), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3.9, 3.6) })); pan.position.set(SOo[0] + x, 31, SOo[2] + z); pan.lookAt(SOo[0], 0, SOo[2]); R.add(pan);
      halo([SOo[0] + x, 31, SOo[2] + z], 16, new THREE.Color(1.4, 1.35, 1.2));
    }
    // ================= ROOMS (z 800 +): one box each, props per kind =================
    const room = (key: string, wall: string, floor: THREE.Texture | string, W = 5, D = 4, H = 3.2) => {
      const o = SETS[key].o;
      const fm = typeof floor === "string" ? lam("rf" + key, () => ({ color: floor })) : lam("rf" + key, () => ({ map: rep(floor, W / 1.5, D / 1.5) }));
      b.add(quad(V(o[0] - W, 0, o[2] + D), V(o[0] + W, 0, o[2] + D), V(o[0] + W, 0, o[2] - D), V(o[0] - W, 0, o[2] - D), 2, 2), fm);
      const wm = lam("rw" + key, () => ({ color: wall }));
      b.add(quad(V(o[0] - W, 0, o[2] - D), V(o[0] + W, 0, o[2] - D), V(o[0] + W, H, o[2] - D), V(o[0] - W, H, o[2] - D), 3, 2), wm);
      b.add(quad(V(o[0] - W, 0, o[2] + D), V(o[0] - W, 0, o[2] - D), V(o[0] - W, H, o[2] - D), V(o[0] - W, H, o[2] + D), 3, 2), wm);
      b.add(quad(V(o[0] + W, 0, o[2] - D), V(o[0] + W, 0, o[2] + D), V(o[0] + W, H, o[2] + D), V(o[0] + W, H, o[2] - D), 3, 2), wm);
      b.add(quad(V(o[0] - W, H, o[2] + D), V(o[0] + W, H, o[2] + D), V(o[0] + W, H, o[2] - D), V(o[0] - W, H, o[2] - D)), lam("rc" + key, () => ({ color: "#d8d0c0" })));
      return o;
    };
    const wood = lam("deskWood", () => ({ color: "#7a4a2a" })), dark = lam("darkProp", () => ({ color: "#2a2c34" })), white = lam("whiteProp", () => ({ color: "#ece8de" }));
    // office: desk, contract + pen, chair, window (golden), frosted door, trophy shelf
    let o = room("office", "#c8b48a", tileTex("#8a5a34", "#7a4e2e", "office"));
    b.add(boxGeo(V(o[0] - 1.2, 0.72, o[2] - 1.9), V(o[0] + 1.2, 0.8, o[2] - 1.1)), wood);
    for (const x of [-1.1, 1.1]) b.add(boxGeo(V(o[0] + x - 0.05, 0, o[2] - 1.85), V(o[0] + x + 0.05, 0.72, o[2] - 1.15)), wood);
    b.add(boxGeo(V(o[0] - 0.25, 0.8, o[2] - 1.5), V(o[0] + 0.05, 0.805, o[2] - 1.12)), white);
    b.add(boxGeo(V(o[0] + 0.15, 0.805, o[2] - 1.4), V(o[0] + 0.19, 0.82, o[2] - 1.15)), lam("penGold", () => ({ color: "#d9a640" })));
    b.add(boxGeo(V(o[0] - 0.3, 0, o[2] - 2.6), V(o[0] + 0.3, 1.2, o[2] - 2.3)), lam("chairLeather", () => ({ color: "#3a2228" })));
    glow(2.2, 1.6, [o[0] + 1.6, 1.7, o[2] - 3.98], 0, new THREE.Color(1.9, 1.5, 0.9), windowTex("#f0a050")).layers.set(NOINK);
    glow(1.0, 2.1, [o[0] - 4.98, 1.05, o[2] + 1.0], Math.PI / 2, new THREE.Color(0.8, 0.85, 0.9)).layers.set(NOINK);
    b.add(boxGeo(V(o[0] - 3.5, 1.5, o[2] - 3.95), V(o[0] - 1.8, 1.55, o[2] - 3.6)), wood);
    for (let i = 0; i < 3; i++) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.12, 0.4, 10), lam("trophy", () => ({ color: "#d9a640" }))); c.position.set(o[0] - 3.2 + i * 0.5, 1.75, o[2] - 3.75); R.add(c); }
    // dorm: two bunks, window, lamp
    o = room("dorm", "#8aa0b8", "#5a4a40");
    for (const x of [-2.6, 2.6]) { for (const y of [0.45, 1.6]) b.add(boxGeo(V(o[0] + x - 0.5, y, o[2] - 3.8), V(o[0] + x + 0.5, y + 0.22, o[2] - 1.8)), lam("bunk", () => ({ color: "#e8e2d4" }))); for (const z of [-3.8, -1.8]) b.add(boxGeo(V(o[0] + x - 0.55, 0, o[2] + z - 0.05), V(o[0] + x - 0.45, 2.0, o[2] + z + 0.05)), iron); }
    glow(1.4, 1.3, [o[0], 1.8, o[2] - 3.98], 0, new THREE.Color(1.6, 1.5, 1.2), windowTex("#6a8ac0")).layers.set(NOINK);
    // locker room: lockers, bench, ice bucket
    o = room("locker", "#d8dcd8", tileTex("#c8ccc8", "#b8bcb8", "locker"));
    const lk = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 2.4), new THREE.MeshLambertMaterial({ map: rep(lockerTex(), 9.6 / 1.6, 1) })); lk.position.set(o[0], 1.2, o[2] - 3.95); R.add(lk);
    b.add(boxGeo(V(o[0] - 3, 0.42, o[2] - 3.2), V(o[0] + 3, 0.5, o[2] - 2.8)), wood);
    // studio: two armchairs, a low table, a big screen with the gala, LED strips
    o = room("studio", "#1d2246", "#2a2c34", 6, 4.5, 4);
    for (const x of [-1.1, 1.1]) b.add(boxGeo(V(o[0] + x - 0.45, 0, o[2] - 1.6), V(o[0] + x + 0.45, 0.55, o[2] - 0.9)), lam("armchair", () => ({ color: "#a83a3a" })));
    glow(4.2, 2.36, [o[0], 2.2, o[2] - 4.45], 0, new THREE.Color(1.3, 1.3, 1.3), galaScreen()).layers.set(NOINK);
    for (const x of [-5.5, 5.5]) glow(0.12, 3.6, [o[0] + x, 1.9, o[2] - 4.4], 0, new THREE.Color(0.6, 1.2, 3.2)).layers.set(NOINK);
    // rooftop restaurant: glass wall onto the city, a table for two
    o = room("restaurant", "#3a3040", "#4a3a30");
    glow(10, 3.2, [o[0], 1.6, o[2] - 3.97], 0, new THREE.Color(1.15, 1.15, 1.15), cityTex()).layers.set(NOINK);
    const tb = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.6, 0.06, 24), white); tb.position.set(o[0], 0.75, o[2] - 1.3); R.add(tb);
    b.add(boxGeo(V(o[0] - 0.05, 0, o[2] - 1.35), V(o[0] + 0.05, 0.72, o[2] - 1.25)), dark);
    const cnd = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(3, 2, 0.8) })); cnd.position.set(o[0] + 0.1, 0.85, o[2] - 1.3); R.add(cnd); halo([o[0] + 0.1, 0.88, o[2] - 1.3], 0.6, new THREE.Color(1.2, 0.8, 0.4));
    // corridor: long hall with doors and a squad-list board
    o = room("corridor", "#c8c0a8", "#6a6a6a", 2, 8, 3);
    for (let z = -6; z <= 6; z += 3) b.add(boxGeo(V(o[0] - 1.98, 0, o[2] + z - 0.45), V(o[0] - 1.9, 2.1, o[2] + z + 0.45)), lam("doorWood", () => ({ color: "#6a4a30" })));
    glow(1.2, 0.9, [o[0] + 1.97, 1.5, o[2] - 1], -Math.PI / 2, new THREE.Color(1.1, 1.1, 1.05), ctex("squadList", 256, 192, (g) => { g.fillStyle = "#f4f1ea"; g.fillRect(0, 0, 256, 192); g.fillStyle = "#143456"; g.font = "700 22px sans-serif"; g.fillText("KADRO / SQUAD", 40, 30); g.font = "16px sans-serif"; for (let i = 0; i < 9; i++) g.fillText(["1 Moretti", "4 Rui", "7 Sol", "8 —", "9 Criston", "11 Berg", "14 Pinto", "19 Varga", "27 Dani"][i], 40, 56 + i * 15); }));
    // hospital: white corridor, a bed
    o = room("hospital", "#e8eef0", tileTex("#e0e6e8", "#d0d8da", "hosp"), 2.5, 6, 3);
    b.add(boxGeo(V(o[0] + 0.6, 0.5, o[2] - 3.5), V(o[0] + 2.2, 0.7, o[2] - 1.5)), white);
    for (let z = -5; z <= 5; z += 2.5) glow(1.2, 0.25, [o[0], 2.98, o[2] + z], 0, new THREE.Color(2.4, 2.5, 2.6)).rotation.x = Math.PI / 2;
    // kitchen: counter, a small old TV on it
    o = room("kitchen", "#b8a888", tileTex("#e8e0d0", "#c8b8a0", "kitchen"));
    b.add(boxGeo(V(o[0] - 4, 0, o[2] - 3.9), V(o[0] + 4, 0.9, o[2] - 3.2)), lam("counter", () => ({ color: "#8a8a8a" })));
    b.add(boxGeo(V(o[0] + 1.2, 0.9, o[2] - 3.8), V(o[0] + 1.8, 1.35, o[2] - 3.4)), dark);
    glow(0.5, 0.36, [o[0] + 1.5, 1.12, o[2] - 3.39], 0, new THREE.Color(1.4, 1.4, 1.4), galaScreen()).layers.set(NOINK);
    // car interior: seat back, window frame onto the (golden) park
    o = room("car", "#2a2c34", "#1d1b22", 2, 2, 1.6);
    glow(3.2, 1.0, [o[0] - 1.98, 1.15, o[2] - 0.4], Math.PI / 2, new THREE.Color(1.3, 1.1, 0.8), ctex("carWindowPark", 512, 160, (g, r) => { g.fillStyle = "#f0b870"; g.fillRect(0, 0, 512, 160); g.fillStyle = "#6aa848"; g.fillRect(0, 100, 512, 60); for (let i = 0; i < 8; i++) { g.fillStyle = "#3f7a34"; g.beginPath(); g.arc(r() * 512, 90, 22 + r() * 16, 0, 7); g.fill(); } g.fillStyle = "#3a6fc4"; g.fillRect(300, 112, 10, 22); g.fillStyle = "#f5c9a0"; g.beginPath(); g.arc(305, 106, 7, 0, 7); g.fill(); g.fillStyle = "#c4672e"; g.fillRect(298, 98, 14, 5); g.fillStyle = "#fff"; g.beginPath(); g.arc(318, 132, 4, 0, 7); g.fill(); })).layers.set(NOINK);

    // ================= ALLEY (x -1600): wet asphalt, brick walls, a dumpster, cardboard, a street lamp, the gala sign far off =================
    const AL = SETS.alley.o;
    b.add(quad(V(AL[0] - 4, 0, AL[2] + 14), V(AL[0] + 4, 0, AL[2] + 14), V(AL[0] + 4, 0, AL[2] - 30), V(AL[0] - 4, 0, AL[2] - 30), 2, 8), lam("asphaltWet", () => ({ map: rep(wetAsphalt(), 2, 8) })));
    for (const s of [-1, 1]) b.add(quad(V(AL[0] + s * 4, 0, AL[2] + (s < 0 ? 14 : -30)), V(AL[0] + s * 4, 0, AL[2] + (s < 0 ? -30 : 14)), V(AL[0] + s * 4, 12, AL[2] + (s < 0 ? -30 : 14)), V(AL[0] + s * 4, 12, AL[2] + (s < 0 ? 14 : -30)), 8, 3), lam("brickA", () => ({ map: rep(brickTex(), 8, 3) })));
    b.add(boxGeo(V(AL[0] + 2.2, 0, AL[2] - 3), V(AL[0] + 3.9, 1.4, AL[2] - 1)), lam("dumpster", () => ({ color: "#2a5a3a" })));
    for (const [x, z, r] of [[-3.2, -1.6, 0.2], [-2.6, -0.6, -0.3], [-3.4, 0.4, 0.5]]) { const c = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.5, 0.7), lam("cardboard", () => ({ color: "#a8804a" }))); c.position.set(AL[0] + x, 0.25, AL[2] + z); c.rotation.y = r; R.add(c); }
    b.add(boxGeo(V(AL[0] - 3.7, 0, AL[2] - 6.1), V(AL[0] - 3.55, 4.5, AL[2] - 5.95)), iron);
    const lampB = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(3.2, 2.2, 1.0) })); lampB.position.set(AL[0] - 3.2, 4.5, AL[2] - 6); R.add(lampB); halo([AL[0] - 3.2, 4.5, AL[2] - 6], 3, new THREE.Color(1.4, 0.9, 0.45));
    glow(6, 1.6, [AL[0], 7, AL[2] - 29.9], 0, new THREE.Color(3, 2.2, 1.0), ctex("galaSign", 512, 128, (g) => { g.fillStyle = "#1a0a10"; g.fillRect(0, 0, 512, 128); g.fillStyle = "#ffd27a"; g.font = "800 70px sans-serif"; g.textAlign = "center"; g.fillText("ALTIN KÜRE", 256, 92); })).layers.set(NOINK);
    halo([AL[0], 7, AL[2] - 29], 12, new THREE.Color(1.0, 0.7, 0.3));
    // ================= SHOP STREET (x -1600, z 300): the electronics window with TVs showing the gala, snowy pavement =================
    const SH = SETS.shop.o;
    b.add(quad(V(SH[0] - 10, 0, SH[2] + 10), V(SH[0] + 10, 0, SH[2] + 10), V(SH[0] + 10, 0, SH[2] - 4), V(SH[0] - 10, 0, SH[2] - 4), 4, 3), lam("snowPave", () => ({ color: "#dfe6ee" })));
    b.add(quad(V(SH[0] - 10, 0, SH[2] - 4), V(SH[0] + 10, 0, SH[2] - 4), V(SH[0] + 10, 6, SH[2] - 4), V(SH[0] - 10, 6, SH[2] - 4), 6, 2), lam("shopFacade", () => ({ map: rep(brickTex(), 6, 2) })));
    glow(5.2, 2.4, [SH[0], 1.6, SH[2] - 3.95], 0, new THREE.Color(0.45, 0.42, 0.38));
    for (const [x, y, w] of [[-1.6, 1.9, 1.5], [0.2, 1.9, 1.7], [1.9, 1.9, 1.3], [-0.7, 0.9, 1.1], [1.1, 0.9, 1.1]]) { glow(w, w * 0.56, [SH[0] + x, y, SH[2] - 3.9], 0, new THREE.Color(1.6, 1.6, 1.6), galaScreen()).layers.set(NOINK); halo([SH[0] + x, y, SH[2] - 3.7], w * 1.6, new THREE.Color(0.5, 0.45, 0.6)); }
    glow(5.6, 0.6, [SH[0], 3.2, SH[2] - 3.93], 0, new THREE.Color(2.4, 1.0, 0.6), ctex("shopSign", 512, 64, (g) => { g.fillStyle = "#1a1020"; g.fillRect(0, 0, 512, 64); g.fillStyle = "#ff8a5a"; g.font = "700 40px sans-serif"; g.textAlign = "center"; g.fillText("ELEKTRONİK", 256, 48); })).layers.set(NOINK);

    this.v2 = buildSets2(R, b, glow, halo, room);
    // the ball, weather clouds
    this.eball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 20, 14), lam("ballE", () => ({ map: ballTex() }))); this.eball.castShadow = true; R.add(this.eball);
    this.rainP = makeCloud(1, new THREE.Color(0.7, 0.75, 0.85), 0.02, 5); R.add(this.rainP); this.rainP.visible = false;
    const rn = 2600, rpos = new Float32Array(rn * 6); const rg = new THREE.BufferGeometry(); rg.setAttribute("position", new THREE.BufferAttribute(rpos, 3));
    this.rainL = new THREE.LineSegments(rg, new THREE.LineBasicMaterial({ color: new THREE.Color(0.75, 0.8, 0.95), transparent: true, opacity: 0.45, fog: false, depthWrite: false })); this.rainL.frustumCulled = false; this.rainL.layers.set(NOINK); R.add(this.rainL);
    this.snowP = makeCloud(2200, new THREE.Color(1.3, 1.3, 1.35), 0.05, 9); R.add(this.snowP);
    this.confP = makeCloud(2600, new THREE.Color(1.6, 1.3, 0.5), 0.07, 13); R.add(this.confP);
    const cc = new Float32Array(2600 * 3); const pal = [[1.6, 1.25, 0.4], [1.5, 1.5, 1.5], [0.3, 0.45, 1.2], [1.6, 0.35, 0.3]];
    for (let i = 0; i < 2600; i++) { const c = pal[i % 4]; cc[i * 3] = c[0]; cc[i * 3 + 1] = c[1]; cc[i * 3 + 2] = c[2]; }
    this.confP.geometry.setAttribute("color", new THREE.BufferAttribute(cc, 3)); (this.confP.material as THREE.PointsMaterial).vertexColors = true; (this.confP.material as THREE.PointsMaterial).color.set(1, 1, 1);
    b.build(R);
  }

  // ---------------- light presets ----------------
  private skyC(c: [string, string, string, string]) { const m = this.sky.material as THREE.ShaderMaterial; c.forEach((h, i) => (m.uniforms["c" + i].value = untone(h))); }
  private applyLight(kind: string) {
    const T = (lit: V3, sh: V3, lift: V3, sat: number, amb: V3, fog: string, fn: number, ff: number) => {
      TONE.uLitCol.value.set(...lit); TONE.uShadeCol.value.set(...sh); TONE.uShadeLift.value.set(...lift); TONE.uSat.value = sat; CARD_U.uAmb.value.set(...amb);
      untone(fog, this.fog.color); this.fog.near = fn; this.fog.far = ff; this.moonDisc.visible = false;
    };
    switch (kind) {
      case "day": this.day(260); break;
      case "golden": this.day(260); T([1.7, 1.25, 0.8], [0.3, 0.22, 0.3], [0.08, 0.05, 0.08], 1.1, [1.0, 0.86, 0.72], "#f0c890", 40, 260); this.skyC(["#ffd8a0", "#f0b070", "#a080b0", "#5a5a9a"]); break;
      case "snowday": this.day(200); T([1.4, 1.35, 1.3], [0.36, 0.38, 0.46], [0.12, 0.13, 0.16], 0.85, [0.95, 0.95, 1.0], "#dfe6ee", 20, 160); this.skyC(["#f0e0c8", "#d8d8e0", "#b0bcd0", "#90a0c0"]); break;
      case "rainday": this.day(120); T([0.95, 1.0, 1.05], [0.25, 0.27, 0.33], [0.08, 0.09, 0.12], 0.8, [0.78, 0.8, 0.86], "#8a96a8", 15, 120); this.skyC(["#9aa4b4", "#8a94a6", "#6a7486", "#4a5466"]); break;
      case "floodnight": T([0.9, 0.95, 1.0], [0.08, 0.09, 0.16], [0.02, 0.03, 0.06], 1.0, [0.62, 0.64, 0.72], "#0b1022", 40, 200); this.skyC(["#1a2240", "#121a34", "#0b1024", "#05070f"]); break;
      case "stadium": T([1.05, 1.05, 1.1], [0.12, 0.13, 0.22], [0.03, 0.035, 0.07], 1.08, [0.86, 0.86, 0.92], "#0b1022", 60, 260); this.skyC(["#1a2240", "#121a34", "#0b1024", "#05070f"]); break;
      case "hall": this.nightHall(); break;
      case "golden_in": T([1.25, 0.95, 0.65], [0.2, 0.15, 0.18], [0.06, 0.04, 0.05], 1.05, [0.88, 0.76, 0.64], "#3a2a20", 20, 80); break;
      case "dorm": T([0.55, 0.6, 0.85], [0.08, 0.08, 0.16], [0.03, 0.03, 0.07], 0.95, [0.5, 0.52, 0.7], "#101428", 20, 80); break;
      case "locker": case "corridor": case "hospital": T([1.15, 1.15, 1.12], [0.3, 0.3, 0.34], [0.1, 0.1, 0.12], 0.95, [0.9, 0.9, 0.92], "#808080", 20, 80); break;
      case "studio": T([0.9, 0.85, 1.0], [0.12, 0.1, 0.2], [0.04, 0.03, 0.08], 1.05, [0.78, 0.74, 0.86], "#0b0a18", 20, 80); break;
      case "rooftop": T([1.0, 0.72, 0.55], [0.12, 0.08, 0.16], [0.04, 0.03, 0.06], 1.05, [0.74, 0.6, 0.56], "#20142a", 20, 80); break;
      case "kitchen": T([1.1, 1.0, 0.82], [0.24, 0.2, 0.18], [0.08, 0.07, 0.06], 0.95, [0.86, 0.8, 0.7], "#605040", 20, 80); break;
      case "alley": T([0.5, 0.48, 0.55], [0.05, 0.05, 0.1], [0.02, 0.02, 0.05], 0.9, [0.44, 0.42, 0.5], "#0a0c16", 8, 40); this.skyC(["#1a1a2a", "#101020", "#080812", "#020206"]); break;
      case "snownight": T([0.75, 0.75, 0.9], [0.1, 0.11, 0.2], [0.04, 0.05, 0.09], 0.85, [0.62, 0.62, 0.74], "#1a2034", 10, 50); this.skyC(["#2a3048", "#1a2034", "#10142a", "#06080f"]); break;
      case "overcast": this.day(120); T([0.9, 0.92, 0.98], [0.26, 0.27, 0.32], [0.09, 0.09, 0.11], 0.7, [0.76, 0.78, 0.84], "#8e96a4", 15, 120); this.skyC(["#a4aab6", "#8e96a6", "#727a8a", "#525a6a"]); break;
      case "streetnight": T([0.72, 0.7, 0.82], [0.08, 0.08, 0.15], [0.03, 0.03, 0.06], 0.95, [0.56, 0.56, 0.68], "#0c1020", 12, 70); this.skyC(["#1c2034", "#141a2c", "#0b1020", "#04060c"]); break;
      case "bridge": T([0.62, 0.52, 0.48], [0.06, 0.06, 0.1], [0.03, 0.02, 0.04], 0.85, [0.48, 0.44, 0.46], "#0a0c14", 8, 45); this.skyC(["#1a1a2a", "#101020", "#080812", "#020206"]); break;
      case "gatenight": T([0.95, 0.95, 1.0], [0.1, 0.11, 0.2], [0.03, 0.035, 0.07], 1.0, [0.76, 0.76, 0.84], "#0b1022", 30, 160); this.skyC(["#1a2240", "#121a34", "#0b1024", "#05070f"]); break;
      case "busday": T([1.0, 1.02, 1.06], [0.28, 0.3, 0.36], [0.09, 0.1, 0.12], 0.85, [0.8, 0.82, 0.88], "#8a96a8", 15, 80); break;
      case "flat": T([0.98, 0.84, 0.66], [0.17, 0.14, 0.15], [0.06, 0.05, 0.05], 0.95, [0.74, 0.66, 0.58], "#302418", 15, 60); break;
      case "shelter": T([0.72, 0.74, 0.82], [0.11, 0.11, 0.17], [0.04, 0.04, 0.07], 0.8, [0.58, 0.6, 0.68], "#141824", 15, 60); break;
      case "hotelroom": T([0.82, 0.72, 0.66], [0.1, 0.08, 0.14], [0.04, 0.03, 0.05], 0.95, [0.62, 0.56, 0.58], "#141020", 15, 60); break;
      case "press": T([1.15, 1.12, 1.15], [0.2, 0.16, 0.26], [0.07, 0.05, 0.09], 1.05, [0.88, 0.84, 0.92], "#1a1424", 20, 80); break;
      case "memory": this.day(200); T([1.3, 1.15, 0.9], [0.32, 0.28, 0.26], [0.12, 0.1, 0.08], 0.45, [0.95, 0.88, 0.78], "#e0d0b0", 30, 200); this.skyC(["#f0e0c0", "#e0d0b0", "#c8b898", "#a89878"]); break;
      default: this.nightHall();
    }
  }

  // ---------------- per-frame pose ----------------
  updateShot(s: ShotSpec, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const lf = f - s.a, n = Math.max(1, s.b - s.a), u = Math.min(1, lf / n);
    const C = this.camFor(s, f, lf, u);
    const light = s.light ?? SETS[s.set].light;
    const outdoorNight = ["stadium", "floodnight", "alley", "snownight", "streetnight", "bridge", "gatenight"].includes(light);
    const focus = this.begin(C, f, cam, scene, light === "golden" ? [-0.7, 0.35, 0.3] : outdoorNight ? [0.2, 1, 0.3] : [0.62, 0.72, 0.32]);
    this.applyLight(light);
    const lamps: StageLamp[] = [];
    const o = SETS[s.set].o;
    if (light === "stadium") for (const [x, z] of [[-34, -46], [34, -46], [-34, 46], [34, 46]]) lamps.push({ pos: [o[0] + x * 0.6, 20, o[2] + z * 0.6], col: [1.4, 1.4, 1.35], r: 70, inside: false });
    if (light === "floodnight") for (const [x, z] of [[-24, -32], [24, -32], [-24, 32], [24, 32]]) lamps.push({ pos: [o[0] + x, 16, o[2] + z], col: [1.2, 1.2, 1.15], r: 50, inside: false });
    if (light === "alley") lamps.push({ pos: [o[0] - 3.2, 4.4, o[2] - 6], col: [2.2, 1.5, 0.8], r: 9, inside: false }, { pos: [o[0], 6, o[2] - 26], col: [1.6, 1.1, 0.5], r: 14, inside: false });
    if (light === "snownight") lamps.push({ pos: [o[0], 1.8, o[2] - 3], col: [1.2, 1.15, 1.4], r: 6, inside: true });
    if (light === "studio") lamps.push({ pos: [o[0], 3.5, o[2] + 1], col: [1.4, 1.3, 1.2], r: 7, inside: true }, { pos: [o[0], 2.2, o[2] - 4], col: [0.6, 0.6, 1.4], r: 6, inside: true });
    if (light === "rooftop") lamps.push({ pos: [o[0] + 0.1, 1.0, o[2] - 1.3], col: [1.6, 1.0, 0.5], r: 3.5, inside: true });
    if (light === "dorm") lamps.push({ pos: [o[0], 1.8, o[2] - 3.5], col: [0.9, 0.85, 0.7], r: 4, inside: true });
    if (light === "golden_in") lamps.push({ pos: [o[0] + 1.6, 1.8, o[2] - 3.6], col: [1.6, 1.1, 0.6], r: 6, inside: true });
    if (light === "hall") lamps.push({ pos: [0, 9.8, -4], col: [2.0, 1.55, 1.0], r: 26, inside: true }, { pos: [0.4, 6.2, -16.2], col: [2.6, 2.3, 1.9], r: 8.5, inside: true }, { pos: [0, 5, -19.5], col: [1.6, 1.15, 0.5], r: 9, inside: true });
    for (const [lp, col, r, inside] of SETLAMPS[s.set] ?? []) lamps.push({ pos: [o[0] + lp[0], o[1] + lp[1], o[2] + lp[2]], col, r, inside });
    this.lamps(lamps, () => 1);
    // v2: per-language signs, named prop groups, the bus / car movers
    const lg = s.lang ?? "tr";
    for (const L of this.v2.langM) L.m.visible = L.lang === lg;
    for (const P of this.v2.propM) { const L = this.v2.langM.find((q) => q.m === P.m); P.m.visible = !!s.props?.includes(P.key) && (!L || L.lang === lg); }
    const mv = (span: [number, number] | undefined) => { if (!span) return 0; const uu = Math.min(1, lf / Math.max(1, n * 0.85)); const sm = uu * uu * (3 - 2 * uu); return span[0] + (span[1] - span[0]) * sm; };
    if (s.bus) this.v2.bus.position.set(o[0] + mv(s.bus), 0, o[2] + 4);
    if (s.car) this.v2.car.position.set(o[0] + mv(s.car), 0, o[2] + 5.4);
    this.v2.orbProp.visible = s.orbVis !== false;
    this.ball.visible = false; this.spot.visible = false;
    if (s.set === "gala" || s.set === "stage") this.guests(f, s.crowd === "up" ? -1e9 : 1e9, 1e9);
    this.tiltK = 0.85;
    // stadium/academy floodlight panels glow only at night
    for (const m of this.emis) (m.material as THREE.MeshBasicMaterial).color.setScalar(light === "floodnight" ? 4 : 0.25);
    // cast
    for (const c of s.cast) {
      if (c.hide && f >= s.a + c.hide[0] && f < s.a + c.hide[1]) continue;
      const p0 = c.at, p1 = c.to ?? c.at, uu = c.to ? Math.min(1, lf / Math.max(1, n * 0.85)) : 0;
      const sm = uu * uu * (3 - 2 * uu);
      const at = SO(s.set, [p0[0] + (p1[0] - p0[0]) * sm, p0[1] + (p1[1] - p0[1]) * sm], c.y ?? 0);
      // keep non-subjects from blocking a close shot: drop anyone much nearer the lens than the framed subject
      if (s.cam.who && !s.cam.who.includes(c.k) && !["wide", "move"].includes(s.cam.t)) {
        const dc = Math.hypot(at[0] - C.pos[0], at[2] - C.pos[2]), dl = Math.hypot(C.look[0] - C.pos[0], C.look[2] - C.pos[2]);
        if (dc < dl * 0.9) continue;
      }
      const moving = !!c.to && uu < 1;
      const pose: Pose = { ...(c.pose ?? {}) };
      if (moving) { pose.mode = c.run ? "march" : "stroll"; pose.phase = Math.round((lf * (c.run ? 0.075 : 0.045)) % 1 * 16) / 16; if (c.run) pose.tilt = pose.tilt ?? -5; }
      const tk = c.talk ?? c.k;
      if (talking(tk)) {
        const open = Math.floor(f / 3) % 2 === 0, wide = Math.floor(f / 3) % 3;
        if (open) pose.mouth = ["furious", "stern"].includes(String(pose.expr)) ? "teeth" : wide === 0 ? "O" : "grin";
      }
      const bl = Math.floor(f + CAST[c.k]?.seed * 37) % 97; pose.blink = bl < 4 ? [0.5, 1, 1, 0.5][bl] : 0;
      const key = `${c.k}|${JSON.stringify(pose)}`;
      if (pose.mode === "sit" && c.y === undefined) at[1] += 0;
      this.person(key, at, (p: Pen) => drawCast(p, c.k, pose), { blob: pose.mode !== "sit" });
    }
    if (s.eye) this.camIns("eyeCU", 1.0, 0.85 * Math.exp(Math.log(9) * Math.min(1, Math.max(0, (lf - 8) / Math.max(1, n - 8))) ** 2), 0, 0, (p) => eyeCU(p), 2048);
    // ball
    this.eball.visible = !!s.ball;
    if (s.ball) {
      const B = s.ball, k = Math.min(1, Math.max(0, (lf - B.a) / Math.max(1, B.b - B.a)));
      const pf = B.from, pt = B.to, arc = (B.arc ?? 0) * 4 * k * (1 - k);
      this.eball.position.set(o[0] + pf[0] + (pt[0] - pf[0]) * k, pf[1] + (pt[1] - pf[1]) * k + arc, o[2] + pf[2] + (pt[2] - pf[2]) * k);
      this.eball.rotation.set(-lf * 0.4, 0, 0.3);
    }
    // weather + confetti (fill a box around the camera; deterministic in f)
    this.weather(s, f, cam);
    // clouds for outdoor day sets
    if (["day", "golden", "rainday", "snowday", "memory", "overcast"].includes(light)) for (let i = 0; i < 6; i++) {
      this.fx.push({ key: `cloud${i % 3}`, cw: 600, ch: 300, draw: (p: Pen) => fxCloud(p, i), x: o[0] - 150 + i * 55, y: 55 + (i % 2) * 18, z: o[2] - 170 + (i % 3) * 30, w: 46, h: 23, soft: true });
    }
    this.realise();
    return focus;
  }

  private weather(s: ShotSpec, f: number, cam: THREE.PerspectiveCamera) {
    const cp = cam.position, fw = new THREE.Vector3(); cam.getWorldDirection(fw);
    const cx = cp.x + fw.x * 6, cy = cp.y, cz = cp.z + fw.z * 6, B = 12;
    const fill = (pts: THREE.Points, on: number | undefined, fall: number, drift: number) => {
      pts.visible = !!on; if (!on) return;
      const sd = pts.geometry.getAttribute("seed") as THREE.BufferAttribute, pa = pts.geometry.getAttribute("position") as THREE.BufferAttribute;
      const t = f / 30, N = Math.floor(sd.count * Math.min(1, on));
      for (let i = 0; i < sd.count; i++) {
        if (i >= N) { pa.setXYZ(i, 0, -999, 0); continue; }
        const sx = sd.getX(i), sy = sd.getY(i), sz = sd.getZ(i);
        const y = ((sy * 14 - t * fall) % 14 + 14) % 14;
        pa.setXYZ(i, cx + (sx - 0.5) * 2 * B + Math.sin(t * 1.3 + sx * 40) * drift, cy - 6 + y, cz + (sz - 0.5) * 2 * B + Math.cos(t * 1.1 + sz * 30) * drift);
      }
      pa.needsUpdate = true;
    };
    fill(this.snowP, s.snow, 1.2, 0.4);
    fill(this.confP, s.confetti, 1.6, 0.8);
    this.rainL.visible = !!s.rain;
    if (s.rain) {
      const pa = this.rainL.geometry.getAttribute("position") as THREE.BufferAttribute, n = pa.count / 2, t = f / 30;
      let sd = 77;
      const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
      for (let i = 0; i < n; i++) {
        const x = cx + (r() - 0.5) * 2 * B, z = cz + (r() - 0.5) * 2 * B, y = cy - 6 + (((r() * 14 - t * 16) % 14) + 14) % 14;
        pa.setXYZ(i * 2, x, y, z); pa.setXYZ(i * 2 + 1, x + 0.03, y - 0.45, z);
      }
      pa.needsUpdate = true;
    }
  }

  // ---------------- camera rigs ----------------
  private head(set: string, c: CastSpec | undefined, lf: number, n: number): V3 {
    if (!c) return SO(set, [0, 0], 1.2);
    const uu = c.to ? Math.min(1, lf / Math.max(1, n * 0.85)) : 0, sm = uu * uu * (3 - 2 * uu);
    const p0 = c.at, p1 = c.to ?? c.at;
    const h = (CAST[c.k]?.head ?? 1.45) * (c.pose?.mode === "sit" ? 0.68 : 1) + (c.y ?? 0);
    return SO(set, [p0[0] + (p1[0] - p0[0]) * sm, p0[1] + (p1[1] - p0[1]) * sm], h);
  }
  private camFor(s: ShotSpec, f: number, lf: number, u: number): Cam {
    const C = s.cam, n = Math.max(1, s.b - s.a), set = s.set, o = SETS[set].o;
    const find = (k: string) => s.cast.find((c) => c.k === k);
    const glide = (x: number) => x * x * x * (x * (x * 6 - 15) + 10);
    const push = 1 - (C.push ?? 0.05) * glide(u);
    const side = C.side ?? 1, roll = C.roll ?? 0.02 * side;
    const W = (p: V3): V3 => [o[0] + p[0], o[1] + p[1], o[2] + p[2]];
    const L = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
    const away = (look: V3, dir: V3, d: number, up: number): Cam => {
      const len = Math.hypot(dir[0], dir[2]) || 1;
      return { pos: [look[0] + (dir[0] / len) * d * push, look[1] + up, look[2] + (dir[2] / len) * d * push], look, fov: C.fov ?? 40, roll };
    };
    switch (C.t) {
      case "wide": { const w = SETS[set].wide; const p = C.pos ? W(C.pos) : W(w.pos), l = C.look ? W(C.look) : W(w.look);
        const p2 = C.pos2 ? W(C.pos2) : L(p, l, 0.12), l2 = C.look2 ? W(C.look2) : l;
        return { pos: L(p, p2, glide(u)), look: L(l, l2, glide(u)), fov: C.fov ?? w.fov, roll }; }
      case "move": return { pos: L(W(C.pos!), W(C.pos2 ?? C.pos!), glide(u)), look: L(W(C.look!), W(C.look2 ?? C.look!), glide(u)), fov: C.fov ?? 44, roll };
      case "single": { const h = this.head(set, find(C.who![0]), lf, n); return away([h[0], h[1] - 0.04, h[2]], [0.35 * side, 0, 1], C.d ?? 1.7, C.h ?? 0.02); }
      case "low": { const h = this.head(set, find(C.who![0]), lf, n); const c = away([h[0], h[1] - 0.15, h[2]], [0.45 * side, 0, 1], C.d ?? 2.4, 0); c.pos[1] = o[1] + (C.h ?? 0.45); c.fov = C.fov ?? 46; return c; }
      case "high": { const h = this.head(set, find(C.who![0]), lf, n); return away(h, [0.4 * side, 0, 1], C.d ?? 4.5, C.h ?? 4.2); }
      case "two": case "group": {
        const hs = (C.who ?? []).map((k) => this.head(set, find(k), lf, n)); if (!hs.length) hs.push(SO(set, [0, 0], 1.2));
        const m: V3 = [0, 0, 0]; hs.forEach((h) => { m[0] += h[0] / hs.length; m[1] += h[1] / hs.length; m[2] += h[2] / hs.length; });
        let span = 0; for (const a of hs) for (const b2 of hs) span = Math.max(span, Math.hypot(a[0] - b2[0], a[2] - b2[2]));
        let dir: V3 = [0.25 * side, 0, 1];
        if (hs.length === 2) { const dx = hs[1][0] - hs[0][0], dz = hs[1][2] - hs[0][2]; dir = [-dz, 0, dx];
          const wp = W(SETS[set].wide.pos); if (dir[0] * (wp[0] - m[0]) + dir[2] * (wp[2] - m[2]) < 0) dir = [dz, 0, -dx];   // the open side of the set
          const ln = Math.hypot(dir[0], dir[2]) || 1; dir = [dir[0] / ln + 0.25 * side, 0, dir[2] / ln]; }
        // portrait frame: keep every head inside the horizontal field (subjects spread across the view direction)
        const dl = Math.hypot(dir[0], dir[2]) || 1, ux = dir[2] / dl, uz = -dir[0] / dl;
        let half = 0; for (const h of hs) half = Math.max(half, Math.abs((h[0] - m[0]) * ux + (h[2] - m[2]) * uz));
        const tanH = Math.tan(((C.fov ?? 40) * Math.PI) / 360) * (9 / 16);
        const dMin = (half + 0.45) / tanH;
        return away([m[0], m[1] - 0.12, m[2]], dir, Math.max(C.d ?? Math.max(2.4, span * 1.25 + 1.6), dMin), C.h ?? 0.2);
      }
      case "ots": {   // over A's shoulder onto B
        const a = this.head(set, find(C.who![0]), lf, n), b = this.head(set, find(C.who![1]), lf, n);
        const dx = a[0] - b[0], dz = a[2] - b[2], L2 = Math.hypot(dx, dz) || 1, px = -dz / L2, pz = dx / L2;
        return { pos: [a[0] + (dx / L2) * 0.85 * push + px * 0.42 * side, a[1] + 0.08, a[2] + (dz / L2) * 0.85 * push + pz * 0.42 * side], look: [b[0], b[1] - 0.05, b[2]], fov: C.fov ?? 38, roll };
      }
      case "track": { const h = this.head(set, find(C.who![0]), lf, n); return { pos: [h[0] + 1.0 * side, o[1] + (C.h ?? 0.7), h[2] + (C.d ?? 3.0)], look: [h[0] - 0.1 * side, h[1] - 0.4, h[2] - 3], fov: C.fov ?? 46, roll: 0.06 * side }; }
      case "eye": return { pos: [0, 50, 0], look: [0, 50, -1], fov: 40, roll: 0 };
      default: { const w = SETS[set].wide; return { pos: W(w.pos), look: W(w.look), fov: w.fov, roll: 0 }; }
    }
  }
}
export { VO };
