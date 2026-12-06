// ALTIN TOP B01 world: the gala hall (origin, night interior, chandelier + stage spot) and the park (x = 400, day:
// mini pitch with two kid goals, chalk board 4-4, swings, slide, bench, trees, houses far off). Cards: Anton (gala
// and 10), Michael 10, Teo, the keeper, other park kids, the host, ~140 seated guests who stand for the applause.
import * as THREE from "three";
import { Batch, boxGeo, quad, V, lam } from "../kapi/build";
import { ctex, rep, grass } from "../kapi/paint";
import { fxCloud } from "../kapi/toon";
import { NOINK } from "../kapi/ink";
import { Stage, haloTex, type StageLamp } from "./stage";
import {
  camAt, isPark, antonGala, SEAT, ANTON_STAGE, HOST, PODIUM, CHANDELIER, STAGE_Y, STAGE_Z0, BACK_Z, STAIRS_Z0, STAND, HAND_ORB,
  X0, P, GOAL_Z, BOARD, SWING, SLIDE, antonPark, michaelPark, teoPark, keeperPark, ballAt, runPhase, tp, talking, clamp01, smooth,
  EYE_D, eyeW, FREEZE, type V3,
} from "./story";
import { antonGalaDraw, hostDraw, guestDraw, kidDraw, person, eyeCU, boardDraw, swingKid, ANTON10, MICHAEL10, TEO10, KEEPER10, KIDS } from "./toon";
import type { Pen } from "../kapi/toon";

const PW = 6, PL = 10.5;   // pitch half width / half length (m)

// ---------------- textures ----------------
const woodFloor = () => ctex("galaFloor", 512, 512, (g, r) => {
  g.fillStyle = "#5a3424"; g.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) for (let x = (y / 32) % 2 ? -64 : 0; x < 512; x += 128) {
    g.fillStyle = `rgb(${86 + r() * 20},${50 + r() * 12},${34 + r() * 8})`; g.fillRect(x + 1, y + 1, 126, 30);
    g.fillStyle = "#2a160e"; g.fillRect(x, y, 128, 1.5); g.fillRect(x, y, 1.5, 32);
  }
});
const carpet = () => ctex("galaCarpet", 256, 256, (g, r) => {
  g.fillStyle = "#9a1c26"; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = r() > 0.5 ? "rgba(60,0,10,0.18)" : "rgba(255,120,120,0.08)"; g.fillRect(r() * 256, r() * 256, 2, 2); }
  g.fillStyle = "#d9a640"; g.fillRect(0, 0, 10, 256); g.fillRect(246, 0, 10, 256);
});
const drape = () => ctex("galaDrape", 256, 512, (g) => {
  for (let x = 0; x < 256; x++) { const k = 0.55 + 0.45 * Math.cos((x / 256) * Math.PI * 8); g.fillStyle = `rgb(${Math.round(120 * k + 30)},${Math.round(14 * k + 6)},${Math.round(26 * k + 10)})`; g.fillRect(x, 0, 1, 512); }
});
const emblem = () => ctex("galaOrbEmblem", 1024, 1024, (g) => {
  g.clearRect(0, 0, 1024, 1024);
  for (let i = 0; i < 24; i++) { g.strokeStyle = `rgba(255,214,120,${0.25 - i * 0.008})`; g.lineWidth = 6; g.beginPath(); const a = (i / 24) * Math.PI * 2; g.moveTo(512 + Math.cos(a) * 300, 512 + Math.sin(a) * 300); g.lineTo(512 + Math.cos(a) * 500, 512 + Math.sin(a) * 500); g.stroke(); }
  const gr = g.createRadialGradient(440, 420, 30, 512, 512, 290); gr.addColorStop(0, "#fff3c0"); gr.addColorStop(0.5, "#e6b444"); gr.addColorStop(1, "#8a5a14");
  g.fillStyle = gr; g.beginPath(); g.arc(512, 512, 280, 0, 7); g.fill();
  g.lineWidth = 18; g.strokeStyle = "#241726"; g.stroke();
  g.lineWidth = 10; g.strokeStyle = "rgba(90,50,10,0.6)"; g.beginPath(); g.ellipse(512, 512, 280, 90, 0, 0, 7); g.stroke(); g.beginPath(); g.ellipse(512, 512, 95, 280, 0, 0, 7); g.stroke();
  g.lineWidth = 14; g.strokeStyle = "#d9a640"; g.beginPath(); g.arc(512, 512, 330, 0, 7); g.stroke();
});
const pitchTex = () => ctex("pitchMow", 512, 512, (g, r) => {
  for (let i = 0; i < 8; i++) { g.fillStyle = i % 2 ? "#6fae48" : "#7cbd52"; g.fillRect(0, i * 64, 512, 64); }
  g.lineCap = "round";
  for (let i = 0; i < 2200; i++) { const x = r() * 512, y = r() * 512; g.strokeStyle = r() > 0.5 ? "#5f9c3d" : "#93cf64"; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 3, y - 4 - r() * 6); g.stroke(); }
  for (let i = 0; i < 14; i++) { g.fillStyle = "rgba(160,130,80,0.35)"; g.beginPath(); g.ellipse(r() * 512, r() * 512, 20 + r() * 30, 10 + r() * 14, r() * 3, 0, 7); g.fill(); }
});
const netTex = () => ctex("goalNet", 256, 256, (g) => {
  g.clearRect(0, 0, 256, 256); g.strokeStyle = "rgba(245,245,240,1)"; g.lineWidth = 3;
  for (let i = 0; i <= 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); g.beginPath(); g.moveTo(0, i); g.lineTo(256, i); g.stroke(); }
});
const ballTex = () => ctex("ballPanels", 512, 256, (g) => {
  g.fillStyle = "#f6f4ee"; g.fillRect(0, 0, 512, 256);
  g.fillStyle = "#1d1b22";
  const pent = (x: number, y: number, r: number) => { g.beginPath(); for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i / 5) * Math.PI * 2; g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r); } g.closePath(); g.fill(); };
  for (const [x, y] of [[64, 60], [192, 60], [320, 60], [448, 60], [0, 190], [128, 190], [256, 190], [384, 190], [512, 190]]) pent(x, y, 36);
  g.fillStyle = "#1d1b22"; g.fillRect(0, 0, 512, 10); g.fillRect(0, 246, 512, 10);
});
const facadeTex = (k: number) => ctex("parkFacade" + k, 256, 256, (g) => {
  const wall = ["#e8d2b0", "#d8a888", "#c8d0b8", "#f0e0c0", "#d4b4a0"][k % 5];
  g.fillStyle = wall; g.fillRect(0, 0, 256, 256);
  for (let y = 30; y < 230; y += 70) for (let x = 24; x < 240; x += 64) { g.fillStyle = "#5a7aa8"; g.fillRect(x, y, 34, 42); g.fillStyle = "#3a2e26"; g.fillRect(x - 3, y + 42, 40, 5); }
});

// ---------------- the world ----------------
export class World extends Stage {
  protected ball: THREE.Mesh;
  protected spot: THREE.Mesh;
  private chand: THREE.Group;
  private lampsGala: StageLamp[];
  private ballRoll = 0;
  private lastBallF = -1;

  constructor() {
    super();
    const R = this.root, b = new Batch();
    // ================= GALA =================
    const HW = 13, FRONT = 12, CEIL = 13.5;
    b.add(quad(V(-HW, 0, FRONT), V(HW, 0, FRONT), V(HW, 0, BACK_Z), V(-HW, 0, BACK_Z), 9, 11), lam("galaFloor", () => ({ map: rep(woodFloor(), 9, 11) })));
    b.add(quad(V(-1.1, 0.01, FRONT), V(1.1, 0.01, FRONT), V(1.1, 0.01, STAIRS_Z0), V(-1.1, 0.01, STAIRS_Z0), 1, 10), lam("galaCarpet", () => ({ map: rep(carpet(), 1, 10) })));
    const wall = lam("galaWall", () => ({ color: "#1d2246" })), trim = lam("galaGold", () => ({ color: "#c8963a" }));
    for (const x of [-HW, HW]) b.add(quad(V(x, 0, x < 0 ? FRONT : BACK_Z), V(x, 0, x < 0 ? BACK_Z : FRONT), V(x, CEIL, x < 0 ? BACK_Z : FRONT), V(x, CEIL, x < 0 ? FRONT : BACK_Z), 4, 2), wall);
    b.add(quad(V(HW, 0, FRONT), V(-HW, 0, FRONT), V(-HW, CEIL, FRONT), V(HW, CEIL, FRONT), 4, 2), wall);
    b.add(quad(V(-HW, CEIL, FRONT), V(HW, CEIL, FRONT), V(HW, CEIL, BACK_Z), V(-HW, CEIL, BACK_Z)), lam("galaCeil", () => ({ color: "#2a2238" })));
    for (let z = BACK_Z + 4; z < FRONT; z += 5) for (const x of [-HW + 0.2, HW - 0.6]) b.add(boxGeo(V(x, 0, z - 0.25), V(x + 0.4, CEIL, z + 0.25)), trim);
    // the stage, its gold lip, the stairs, the backdrop
    b.add(boxGeo(V(-9, 0, BACK_Z), V(9, STAGE_Y, STAGE_Z0)), lam("stageFront", () => ({ color: "#2a1a1e" })));
    b.add(boxGeo(V(-9, STAGE_Y - 0.12, STAGE_Z0 - 0.05), V(9, STAGE_Y, STAGE_Z0 + 0.06)), trim);
    b.add(quad(V(-9, STAGE_Y + 0.005, STAGE_Z0), V(9, STAGE_Y + 0.005, STAGE_Z0), V(9, STAGE_Y + 0.005, BACK_Z), V(-9, STAGE_Y + 0.005, BACK_Z), 6, 3), lam("stageTop", () => ({ color: "#17121a" })));
    const steps = 4, sd = (STAGE_Z0 - STAIRS_Z0) / steps;
    for (let i = 0; i < steps; i++) b.add(boxGeo(V(-1.5, 0, STAIRS_Z0 + sd * (i + 1)), V(1.5, (STAGE_Y * (i + 1)) / steps, STAIRS_Z0 + sd * i)), lam("stairCarpet", () => ({ color: "#9a1c26" })));
    b.add(quad(V(-HW, 0, BACK_Z + 0.05), V(HW, 0, BACK_Z + 0.05), V(HW, CEIL, BACK_Z + 0.05), V(-HW, CEIL, BACK_Z + 0.05)), lam("backdrop", () => ({ color: "#151a3a" })));
    for (const s of [-1, 1]) b.add(boxGeo(V(s < 0 ? -HW : 7.2, 0, BACK_Z + 0.1), V(s < 0 ? -7.2 : HW, CEIL, BACK_Z + 0.5)), lam("drape", () => ({ map: rep(drape(), 3, 1) })));
    b.add(boxGeo(V(-9.2, 9.6, BACK_Z + 0.1), V(9.2, 10.4, BACK_Z + 0.6)), lam("drapeTop", () => ({ map: rep(drape(), 8, 0.3) })));
    const emb = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 6.4), new THREE.MeshBasicMaterial({ map: emblem(), transparent: true, alphaTest: 0.05, color: new THREE.Color(1.25, 1.15, 0.95), fog: false }));
    emb.position.set(0, 5.8, BACK_Z + 0.12); R.add(emb);
    // podium
    b.add(boxGeo(V(PODIUM[0] - 0.35, STAGE_Y, PODIUM[2] - 0.25), V(PODIUM[0] + 0.35, STAGE_Y + 1.1, PODIUM[2] + 0.25)), lam("podium", () => ({ color: "#3a2228" })));
    b.add(boxGeo(V(PODIUM[0] - 0.3, STAGE_Y + 0.55, PODIUM[2] + 0.25), V(PODIUM[0] + 0.3, STAGE_Y + 0.85, PODIUM[2] + 0.27)), trim);
    // seat rows: velvet chairs behind every seat position
    const velvet = lam("velvet", () => ({ color: "#6a1a2c" }));
    for (const [x, z] of this.seats()) {
      b.add(boxGeo(V(x - 0.3, 0, z + 0.05), V(x + 0.3, 0.44, z + 0.5)), velvet);
      b.add(boxGeo(V(x - 0.3, 0.44, z + 0.42), V(x + 0.3, 1.05, z + 0.55)), velvet);
    }
    // round tables at the sides with gold lamps
    for (const [x, z] of [[-9.5, -6], [9.5, -6], [-9.5, 0], [9.5, 0], [-9.5, 6], [9.5, 6]]) {
      const t = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.08, 24), lam("tableTop", () => ({ color: "#f1ece2" }))); t.position.set(x, 0.75, z); R.add(t);
      b.add(boxGeo(V(x - 0.08, 0, z - 0.08), V(x + 0.08, 0.72, z + 0.08)), trim);
    }
    // the chandelier: gold rings, three tiers of HDR bulbs, crystal drops, halos
    this.chand = new THREE.Group(); this.chand.position.set(...CHANDELIER); R.add(this.chand);
    const gold = lam("chandGold", () => ({ color: "#d9a640" }));
    for (const [r, y] of [[2.2, 0], [1.5, 0.7], [0.8, 1.3]]) { const tor = new THREE.Mesh(new THREE.TorusGeometry(r, 0.06, 8, 48), gold); tor.rotation.x = Math.PI / 2; tor.position.y = y; this.chand.add(tor); }
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, CEIL - CHANDELIER[1], 6), gold); rod.position.y = (CEIL - CHANDELIER[1]) / 2; this.chand.add(rod);
    const bulbM = new THREE.MeshBasicMaterial({ color: new THREE.Color(3.4, 2.7, 1.7) }), crys = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 1.4, 1.3) });
    const hm = haloTex();
    for (const [r, y, n] of [[2.2, 0.12, 18], [1.5, 0.82, 12], [0.8, 1.42, 8]]) for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const bl = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), bulbM); bl.position.set(Math.cos(a) * r, y, Math.sin(a) * r); this.chand.add(bl);
      const dr = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.22, 6), crys); dr.rotation.x = Math.PI; dr.position.set(Math.cos(a + 0.1) * r, y - 0.28, Math.sin(a + 0.1) * r); this.chand.add(dr);
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: hm, color: new THREE.Color(1.3, 1.0, 0.6), fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending }));
      sp.position.copy(bl.position); sp.scale.setScalar(0.9); sp.layers.set(NOINK); this.chand.add(sp);
    }
    // the stage spot: a soft additive cone from the rig down onto Anton
    this.spot = new THREE.Mesh(new THREE.ConeGeometry(1.25, 10, 32, 1, true), new THREE.MeshBasicMaterial({ color: new THREE.Color(0.075, 0.066, 0.05), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false }));
    this.spot.layers.set(NOINK); R.add(this.spot);
    this.lampsGala = [
      { pos: [CHANDELIER[0], CHANDELIER[1] - 0.4, CHANDELIER[2]], col: [2.0, 1.55, 1.0], r: 26, inside: true },
      { pos: [0, 6, -16], col: [2.8, 2.5, 2.0], r: 8.5, inside: true },
      { pos: [-12, 4, -12], col: [1.1, 0.7, 0.4], r: 8, inside: true }, { pos: [12, 4, -12], col: [1.1, 0.7, 0.4], r: 8, inside: true },
      { pos: [-12, 4, 2], col: [1.0, 0.65, 0.38], r: 8, inside: true }, { pos: [12, 4, 2], col: [1.0, 0.65, 0.38], r: 8, inside: true },
      { pos: [0, 5, BACK_Z + 1.5], col: [1.6, 1.15, 0.5], r: 9, inside: true },
      { pos: [0, 1.6, STAGE_Z0 + 0.6], col: [1.3, 1.05, 0.8], r: 5.5, inside: true },
    ];
    for (const l of this.lampsGala.slice(2, 6)) {   // sconces
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: hm, color: new THREE.Color(1.6, 1.0, 0.5), fog: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending }));
      sp.position.set(l.pos[0] * 0.98, l.pos[1], l.pos[2]); sp.scale.setScalar(1.6); sp.layers.set(NOINK); R.add(sp);
      const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), bulbM); bulb.position.set(l.pos[0] * 0.98, l.pos[1], l.pos[2]); R.add(bulb);
    }

    // ================= PARK =================
    b.add(quad(V(X0 - 120, 0, 120), V(X0 + 120, 0, 120), V(X0 + 120, 0, -120), V(X0 - 120, 0, -120), 60, 60), lam("parkGrass", () => ({ map: rep(grass(), 60, 60) })));
    b.add(quad(V(X0 - PW - 1, 0.006, PL + 1.5), V(X0 + PW + 1, 0.006, PL + 1.5), V(X0 + PW + 1, 0.006, -PL - 1.5), V(X0 - PW - 1, 0.006, -PL - 1.5), 2, 3), lam("pitchMow", () => ({ map: rep(pitchTex(), 2, 3) })));
    const chalk = lam("chalkLine", () => ({ color: "#f4f2ea" })), lw = 0.07, cy = 0.014;
    const line = (x0: number, z0: number, x1: number, z1: number) => {
      const dx = x1 - x0, dz = z1 - z0, L = Math.hypot(dx, dz), nx = (-dz / L) * lw / 2, nz = (dx / L) * lw / 2;
      b.add(quad(V(X0 + x0 - nx, cy, z0 - nz), V(X0 + x0 + nx, cy, z0 + nz), V(X0 + x1 + nx, cy, z1 + nz), V(X0 + x1 - nx, cy, z1 - nz)), chalk);
    };
    line(-PW, -PL, -PW, PL); line(PW, -PL, PW, PL); line(-PW, -PL, PW, -PL); line(-PW, PL, PW, PL); line(-PW, 0, PW, 0);
    for (let i = 0; i < 40; i++) { const a0 = (i / 40) * Math.PI * 2, a1 = ((i + 1) / 40) * Math.PI * 2; line(Math.cos(a0) * 2, Math.sin(a0) * 2, Math.cos(a1) * 2, Math.sin(a1) * 2); }
    for (const s of [-1, 1]) { line(-2.5, s * PL, -2.5, s * (PL - 2.2)); line(2.5, s * PL, 2.5, s * (PL - 2.2)); line(-2.5, s * (PL - 2.2), 2.5, s * (PL - 2.2)); }
    // two kid goals with nets
    const post = lam("goalPost", () => ({ color: "#f6f6f2" }));
    const net = new THREE.MeshBasicMaterial({ map: netTex(), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, color: new THREE.Color(0.85, 0.85, 0.82) });
    for (const s of [-1, 1]) {
      const z = s * GOAL_Z, back = z + s * 1.0, GW = 1.5, GH = 1.3, T = 0.07;
      for (const x of [-GW, GW]) b.add(boxGeo(V(X0 + x - T, 0, z - T), V(X0 + x + T, GH, z + T)), post);
      b.add(boxGeo(V(X0 - GW - T, GH - T, z - T), V(X0 + GW + T, GH + T, z + T)), post);
      for (const x of [-GW, GW]) b.add(boxGeo(V(X0 + x - 0.03, 0, Math.min(z, back) - 0.03), V(X0 + x + 0.03, 0.06, Math.max(z, back) + 0.03)), post);
      const mk = (w: number, h: number, px: number, py: number, pz: number, ry: number, rx = 0) => {
        const t = rep(netTex(), w / 0.25, h / 0.25); const m = net.clone(); m.map = t;
        const n = new THREE.Mesh(new THREE.PlaneGeometry(w, h), m); n.position.set(px, py, pz); n.rotation.set(rx, ry, 0); n.layers.set(NOINK); R.add(n);
      };
      mk(2 * GW, Math.hypot(GH, 1.0), X0, GH / 2, z + s * 0.5, 0, s * Math.atan2(1.0, GH));
      for (const x of [-GW, GW]) {
        const sh = new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(1.0, 0), new THREE.Vector2(0, GH)]);
        const t = rep(netTex(), 4, 5); const m = net.clone(); m.map = t;
        const n = new THREE.Mesh(new THREE.ShapeGeometry(sh), m); n.position.set(X0 + x, 0, z); n.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; n.layers.set(NOINK); R.add(n);
      }
    }
    // chalk board on its easel, facing the pitch-side camera
    const bt = new THREE.CanvasTexture((() => { const c = document.createElement("canvas"); c.width = 512; c.height = 384; boardDraw(c.getContext("2d")!); return c; })());
    bt.colorSpace = THREE.SRGBColorSpace; bt.anisotropy = 8;
    const yaw = Math.atan2(11.4 - 8.2, 1.6 - BOARD[2]);
    const easel = new THREE.Group(); easel.position.set(...BOARD); easel.rotation.y = yaw; R.add(easel);
    const face = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.69), new THREE.MeshBasicMaterial({ map: bt })); face.position.set(0, 1.0, 0.04); face.rotation.x = -0.12; easel.add(face);
    const frameW = lam("easelWood", () => ({ color: "#8a5a34" }));
    const bk = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.75, 0.04), frameW); bk.position.set(0, 1.0, 0.0); bk.rotation.x = -0.12; easel.add(bk);
    for (const [x, rz] of [[-0.38, 0.08], [0.38, -0.08]]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.5, 0.05), frameW); l.position.set(x, 0.72, 0.08); l.rotation.set(-0.12, 0, rz); easel.add(l); }
    const bl = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.5, 0.05), frameW); bl.position.set(0, 0.7, -0.32); bl.rotation.x = 0.3; easel.add(bl);
    // swing set: A-frames at each end of a top bar running along z; two plank seats
    const steel = lam("swingSteel", () => ({ color: "#3a6fc4" })), BAR = 2.62, SL = 3.6;
    const tube = (a: THREE.Vector3, c: THREE.Vector3, r: number, mat: THREE.Material) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, a.distanceTo(c), 8), mat); m.position.copy(a.clone().add(c).multiplyScalar(0.5)); m.lookAt(c); m.rotateX(Math.PI / 2); R.add(m);
    };
    for (const s of [-1, 1]) for (const k of [-1, 1]) tube(V(SWING[0] + k * 1.2, 0, SWING[2] + s * SL / 2), V(SWING[0], BAR, SWING[2] + s * SL / 2), 0.06, steel);
    tube(V(SWING[0], BAR, SWING[2] - SL / 2 - 0.1), V(SWING[0], BAR, SWING[2] + SL / 2 + 0.1), 0.07, steel);
    const rope = lam("swingRope", () => ({ color: "#a07a4c" }));
    for (const dz of [0.65]) for (const e of [-0.22, 0.22]) tube(V(SWING[0], BAR, SWING[2] + dz + e), V(SWING[0], 0.55, SWING[2] + dz + e), 0.015, rope);
    b.add(boxGeo(V(SWING[0] - 0.12, 0.5, SWING[2] + 0.4), V(SWING[0] + 0.12, 0.55, SWING[2] + 0.9)), lam("swingSeat", () => ({ color: "#b5653f" })));
    // slide: ladder tower, platform, chute
    const red = lam("slideRed", () => ({ color: "#d8433a" })), yel = lam("slideYel", () => ({ color: "#e8c45a" }));
    for (const [dx, dz] of [[-0.5, -0.5], [0.5, -0.5], [-0.5, 0.5], [0.5, 0.5]]) b.add(boxGeo(V(SLIDE[0] + dx - 0.05, 0, SLIDE[2] + dz - 0.05), V(SLIDE[0] + dx + 0.05, 1.9, SLIDE[2] + dz + 0.05)), yel);
    b.add(boxGeo(V(SLIDE[0] - 0.55, 1.5, SLIDE[2] - 0.55), V(SLIDE[0] + 0.55, 1.6, SLIDE[2] + 0.55)), red);
    for (let i = 0; i < 5; i++) b.add(boxGeo(V(SLIDE[0] - 0.4, 0.3 * (i + 1), SLIDE[2] - 0.62), V(SLIDE[0] + 0.4, 0.3 * (i + 1) + 0.05, SLIDE[2] - 0.56)), yel);
    const chute = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.08, 3.0), red); chute.position.set(SLIDE[0], 0.85, SLIDE[2] + 1.85); chute.rotation.x = 0.52; R.add(chute);
    for (const s of [-1, 1]) { const rl = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 3.0), yel); rl.position.set(SLIDE[0] + s * 0.36, 0.95, SLIDE[2] + 1.85); rl.rotation.x = 0.52; R.add(rl); }
    // bench by the pitch, a bin
    const wood = lam("benchWood", () => ({ color: "#9a6a3a" })), iron = lam("benchIron", () => ({ color: "#2a2c30" }));
    const BX = X0 + 9.5, BZ = 4.5;
    b.add(boxGeo(V(BX - 0.25, 0.42, BZ - 1.0), V(BX + 0.2, 0.48, BZ + 1.0)), wood);
    b.add(boxGeo(V(BX + 0.18, 0.5, BZ - 1.0), V(BX + 0.24, 0.85, BZ + 1.0)), wood);
    for (const z of [-0.85, 0.85]) b.add(boxGeo(V(BX - 0.22, 0, BZ + z - 0.04), V(BX + 0.22, 0.42, BZ + z + 0.04)), iron);
    // trees in a ring, houses far off
    const trunk = lam("trunk", () => ({ color: "#6a4a30" }));
    const leaf = [lam("leafA", () => ({ color: "#4f8a38" })), lam("leafB", () => ({ color: "#5e9a40" })), lam("leafC", () => ({ color: "#3f7a34" }))];
    for (let i = 0; i < 34; i++) {
      const a = (i / 34) * Math.PI * 2 + Math.sin(i * 3.7) * 0.08, rr = 24 + ((i * 37) % 17);
      const x = X0 + Math.cos(a) * rr, z = Math.sin(a) * rr * 0.95, h = 3.4 + ((i * 13) % 7) * 0.35;
      if (Math.abs(x - X0) < 12 && Math.abs(z) < 16) continue;
      b.add(boxGeo(V(x - 0.18, 0, z - 0.18), V(x + 0.18, h * 0.55, z + 0.18)), trunk);
      for (let k = 0; k < 3; k++) { const s = new THREE.Mesh(new THREE.SphereGeometry(1.5 + 0.4 * ((i + k) % 3), 12, 10), leaf[(i + k) % 3]); s.position.set(x + (k - 1) * 0.8, h * 0.62 + (k === 1 ? 0.9 : 0.2), z + ((k * 7) % 3 - 1) * 0.5); s.castShadow = true; s.receiveShadow = true; R.add(s); }
    }
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2 + 0.2, rr = 62 + (i % 3) * 8, x = X0 + Math.cos(a) * rr, z = Math.sin(a) * rr, w = 7 + (i % 4), h = 7 + (i % 3) * 2.2;
      const yawH = -a + Math.PI / 2;
      const hb = new THREE.Mesh(new THREE.BoxGeometry(w, h, 6), lam("parkHouse" + (i % 5), () => ({ map: rep(facadeTex(i % 5), w / 4, h / 4) }))); hb.position.set(x, h / 2, z); hb.rotation.y = yawH; hb.castShadow = true; hb.receiveShadow = true; R.add(hb);
      const rf = new THREE.Mesh(new THREE.ConeGeometry(Math.hypot(w, 6) / 2 + 0.3, 3, 4), lam("parkRoof" + (i % 2), () => ({ color: i % 2 ? "#a8483a" : "#7a4a3a" }))); rf.position.set(x, h + 1.5, z); rf.rotation.y = yawH + Math.PI / 4; R.add(rf);
    }
    // the ball
    this.ball = new THREE.Mesh(new THREE.SphereGeometry(0.11, 24, 16), lam("ball", () => ({ map: ballTex() })));
    this.ball.castShadow = true; R.add(this.ball);
    b.build(R);
  }

  /** seat positions [x, z] of the rows (Anton's included) */
  private seats(): [number, number][] {
    const out: [number, number][] = [];
    for (let r = 0; r < 9; r++) for (let k = 0; k < 7; k++) for (const s of [-1, 1]) out.push([s * (1.6 + 0.78 * k), SEAT[2] + 1.3 * r]);
    return out;
  }

  update(id: number, f: number, cam: THREE.PerspectiveCamera, scene: THREE.Scene) {
    const c = camAt(id, f);
    const park = isPark(id);
    const focus = this.begin(c, f, cam, scene, park ? [0.62, 0.72, 0.32] : [0.12, 1, 0.3]);
    if (park) { this.day(260); this.lamps([], () => 0); this.tiltK = 0.85; this.parkCast(id, f); }
    else if (id === 5) { this.day(260); this.spot.visible = false; this.eyeCast(f); }
    else {
      this.nightHall();
      const a = antonGala(f);
      const spotOn = f >= 262 ? 1 : 0.0;
      const sx = f < 400 ? a.at[0] : ANTON_STAGE[0], sz = f < 400 ? a.at[2] : ANTON_STAGE[2];
      this.lampsGala[1].pos = [sx, a.at[1] + 5, sz];
      this.lamps(this.lampsGala, (i) => (i === 1 ? spotOn * (0.6 + 0.4 * clamp01((f - 262) / 20)) : 1));
      this.spot.visible = false;
      this.spot.position.set(sx, a.at[1] + 5, sz); this.spot.scale.set(1, 1, 1);
      this.chand.visible = true;
      this.tiltK = 0.85;
      this.galaCast(id, f);
    }
    this.ball.visible = park;
    if (park) {
      const bp = ballAt(f); this.ball.position.set(...bp);
      if (f !== this.lastBallF) { this.ballRoll = tp(f) * 0.09; this.lastBallF = f; }
      this.ball.rotation.set(-this.ballRoll * 6, 0, 0.3);
    }
    this.realise();
    return focus;
  }

  // ---------------- gala cast ----------------
  private galaCast(id: number, f: number) {
    const a = antonGala(f);
    const talkHost = talking("Sunucu");
    const mouth = Math.floor(f / 3) % 2 === 0;
    // Anton
    const orb = f >= HAND_ORB ? 1 : 0;
    const tears = id === 4 ? 0.4 + 0.6 * clamp01((f - 450) / 80) : 0;
    const exprA = f < STAND ? (f > 138 ? "shock" : "smile") : f < 260 ? "relief_open" : orb ? "relief" : "relief_open";
    this.person(`antonG|${a.mode}|${exprA}|${orb}|${Math.round(tears * 5)}|${this.blink(3)}|${Math.round(a.phase * 8) % 8}`, a.at,
      (p) => antonGalaDraw(p, { mode: a.mode, expr: exprA as never, phase: a.phase, blink: this.blink(3), facing: 0 }, orb, tears));
    // the host at the podium, the orb until he hands it over
    const hexpr = talkHost && mouth ? "laugh" : "smile";
    this.person(`host|${hexpr}|${f < HAND_ORB ? 1 : 0}|${this.blink(9)}`, f < 380 ? HOST : [HOST[0] - 0.5, HOST[1], HOST[2] + 0.1],
      (p) => hostDraw(p, { mode: "stand", expr: hexpr, blink: this.blink(9), facing: -1 }, f < HAND_ORB ? 0.55 : 0));
    this.guests(f, STAND, 520);
  }
  /** gala guests: seated; standing up in a wave from Anton's row after `stand` until `sit`, clapping */
  protected guests(f: number, stand: number, sit: number) {
    let n = 0;
    for (const [x, z] of this.seats()) {
      n++;
      if (Math.abs(x - SEAT[0]) < 0.1 && Math.abs(z - SEAT[2]) < 0.1) continue;
      if (this.dist([x, 0, z]) > 40) continue;
      const v = (n * 7 + Math.floor(Math.abs(x) * 3)) % 8;
      const delay = stand + 6 + Math.hypot(x - SEAT[0], z - SEAT[2]) * 2.2 + (n % 5);
      const up = f >= delay && f < sit;
      const clap = up && Math.floor((f + n) / 4) % 2 === 0;
      const expr = up ? (v % 2 ? "laugh" : "grin") : v % 3 === 0 ? "smile" : "neutral";
      this.person(`g${v}|${up ? "s" : "c"}|${expr}|${clap ? 1 : 0}`, [x, 0, z + 0.12],
        (p) => guestDraw(p, v, { mode: up ? "stand" : "sit", expr: expr as never, facing: 0, wave: up ? (clap ? 0.2 : -0.6) : undefined }), { blob: !up });
    }
  }

  // ---------------- the eye card ----------------
  private eyeCast(f: number) {
    this.lamps([], () => 0);
    const w = eyeW(f);
    this.camIns("eyeCU", EYE_D, w, 0, 0, (p) => eyeCU(p), 2048);
  }

  // ---------------- park cast ----------------
  private parkCast(id: number, f: number) {
    const A = antonPark(f), M = michaelPark(f), T = teoPark(f), K = keeperPark(f);
    const mouth = Math.floor(f / 3) % 2 === 0;
    const slow = f >= 1350;
    // Anton (10): running with the ball, then the slow decision
    const ph = (t: number) => runPhase(t, 1.0) % 1;
    const exprA = f >= FREEZE - 30 ? "stern" : A.run ? "grin" : "stern";
    const aph = Math.round(ph(A.t) * 16) / 16;
    this.person(`a10|${A.run}|${aph}|${exprA}|${this.blink(4)}`, A.at, (p) => kidDraw(p, ANTON10, 3, { mode: A.run ? "march" : "stand", phase: aph, expr: exprA, tilt: A.run ? -6 : 0, blink: this.blink(4), lift: 90 }));
    // Michael: running in, arm up, shouting while he talks
    const mt = talking("Michael");
    const mexpr = mt || f > 1240 ? "shock" : "grin";
    const mph = Math.round(ph(M.t + 7) * 16) / 16;
    this.person(`m10|${M.run}|${mph}|${mexpr}|${mt || f > 1240 ? 1 : 0}|${this.blink(7)}`, M.at,
      (p) => kidDraw(p, MICHAEL10, 7, { mode: M.run ? "march" : "stand", phase: mph, expr: mexpr, tilt: M.run ? -5 : 0, wave: mt || f > 1240 ? 0.8 : undefined, blink: this.blink(7), lift: 90, facing: -1 }));
    // Teo: defender, shouting the score
    const tt_ = talking("Teo");
    const texpr = tt_ ? (mouth ? "laugh" : "grin") : "stern";
    const tph = Math.round(ph(T.t + 3) * 16) / 16;
    this.person(`teo|${T.run}|${tph}|${texpr}|${this.blink(18)}`, T.at, (p) => kidDraw(p, TEO10, 18, { mode: T.run ? "march" : "stand", phase: tph, expr: texpr, tilt: T.run ? -4 : 0, wave: tt_ ? 0.6 : undefined, blink: this.blink(18) }));
    this.person(`keep|${Math.floor(K.t / 12) % 2}|${this.blink(22)}`, K.at, (p) => kidDraw(p, KEEPER10, 22, { mode: "stand", expr: slow ? "nervous" : "stern", wave: Math.floor(K.t / 12) % 2 ? 0.3 : undefined, blink: this.blink(22) }));
    // other kids on the pitch (a teammate each side), drifting with the play
    const drift = (t: number, s: number) => Math.sin(t * 0.02 + s) * 0.8;
    const team: [number, number, number, number][] = [[0, -3.5, 2.0, 41], [1, 3.4, -6.8, 42], [3, -4.2, -6.0, 43]];
    for (const [k, x, z, sd] of team) {
      const t = tp(f), at: V3 = P(x + drift(t, sd), 0, z + drift(t, sd * 2) * 0.6);
      const kr = !slow;
      const kph = Math.round(runPhase(t + sd, 0.6) % 1 * 16) / 16;
      this.person(`kid${k}|${kr}|${kph}`, at, (p) => kidDraw(p, KIDS[k], sd, { mode: kr ? "march" : "stand", phase: kph, expr: "grin", tilt: kr ? -3 : 0 }));
    }
    // playground: a kid on the swing (two ropes, wide plank), one running round the slide, one sliding down
    if (id === 6 || id === 7) {
      const sw = Math.sin(f * 0.11);
      this.ins(`swing|${Math.round(sw * 6)}`, [SWING[0] - 0.02, 2.62 - 1.4 * 1.9, SWING[2] - 0.65], 1.4, 1.4 * 1.9,
        (p) => { p.g.translate(150, 0); swingKid(p, KIDS[3], 0.5 + 0.5 * sw, "laugh"); }, 900, 0, false, -0.42 * sw);
      const a = f * 0.03, rk: V3 = [SLIDE[0] + Math.cos(a) * 3.2, 0, SLIDE[2] + Math.sin(a) * 2.6];
      const rph = Math.round(((f * 0.06) % 1) * 16) / 16;
      this.person(`runkid|${rph}`, rk, (p) => kidDraw(p, KIDS[2], 44, { mode: "march", phase: rph, expr: "laugh", tilt: -5 }));
      const sl = ((f - 600) % 90) / 90, sy = 1.6 - 1.55 * smooth(sl), sz = SLIDE[2] + 0.4 + 2.9 * smooth(sl);
      this.person(`slidekid|${sl < 0.85 ? 1 : 0}`, [SLIDE[0], sl < 0.85 ? sy : 0, sl < 0.85 ? sz : SLIDE[2] + 3.6], (p) => kidDraw(p, KIDS[4], 45, { mode: sl < 0.85 ? "sit" : "stand", expr: "laugh", wave: 0.9 }), { blob: sl >= 0.85 });
      // two parents chatting by the bench
      this.person("parentA", P(10.5, 0, 6.8), (p) => person(p, { jacket: "#7b5ac9", pants: "#3b3f52", boots: "#5a3b2a", hat: "hair", hair: "#5a3b2a" }, { mode: "stand", expr: "smile", seed: 51, facing: -1 }));
      this.person("parentB", P(10.9, 0, 7.6), (p) => person(p, { jacket: "#3a8a6a", pants: "#2f3440", boots: "#2e2620", hat: "hair", hair: "#e2c27a", dress: "#3a8a6a" }, { mode: "stand", expr: "laugh", seed: 52, facing: 1 }));
    }
    // clouds
    for (let i = 0; i < 7; i++) {
      const x = X0 - 160 + i * 55, z = -170 + (i % 3) * 30, y = 55 + (i % 2) * 18;
      this.fx.push({ key: `cloud${i % 3}`, cw: 600, ch: 300, draw: (p: Pen) => fxCloud(p, i), x, y, z, w: 46, h: 23, soft: true });
    }
  }
}
