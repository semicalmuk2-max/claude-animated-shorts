// ALTIN TOP B01 "Gözbebeği / The Pupil": master timeline (one picture for both languages; the four short lines sit
// at fixed master frames). Two sets in one world: the gala hall (GALA, night interior, origin) and the park
// (PARK, day, x = 400). Shots 1-4 gala, 5 the eye insert, 6-10 the park; the eye -> park reveal is a circular mask in
// AltinTop.tsx over two layers (5 under, 6 over).
import { V3, Key, Dof, ShotDef, smooth, pushK, dolly, add, HEAD, lerp3, makeCams, shotFinder, clamp01, glide } from "../yanki/core";
export { FPS, VO, talking, clamp01, smooth } from "../yanki/core";
export type { V3 } from "../yanki/core";

export const PRE = 270;              // narrator opening (N1) before master frame 0: a slow crane down the hall
export const STORY = 1850;           // master story frames after PRE (then the TV switch-off ends it and the end card follows)
export const N2_AT = 1392;           // narrator line 2, over the slow motion, right before the decision

// ---------------- gala hall (z toward the stage is negative) ----------------
export const STAGE_Y = 1.2, STAGE_Z0 = -14.1, BACK_Z = -21, STAIRS_Z0 = -12.6;
export const SEAT: V3 = [-1.6, 0, -8.6];
export const ANTON_STAGE: V3 = [0.4, STAGE_Y, -16.2];
export const HOST: V3 = [2.3, STAGE_Y, -16.4];
export const PODIUM: V3 = [3.1, STAGE_Y, -15.9];
export const CHANDELIER: V3 = [0, 10.2, -4];
export const STAND = 158, HAND_ORB = 418;
const pathAt = (f: number, keys: [number, V3][]): V3 => {
  if (f <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (f < keys[i][0]) return lerp3(keys[i - 1][1], keys[i][1], (f - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
  return keys[keys.length - 1][1];
};
const ANTON_KEYS: [number, V3][] = [
  [186, add(SEAT, [0, 0, -0.05])], [214, [0, 0, -9.0]], [298, [0, 0, STAIRS_Z0]], [352, [0, STAGE_Y, STAGE_Z0 - 0.2]], [400, ANTON_STAGE],
];
/** Anton at the gala: position, mode, walk phase */
export const antonGala = (f: number) => {
  const at = pathAt(f, ANTON_KEYS);
  const moving = f >= 186 && f < 400;
  const mode: "sit" | "stand" | "stroll" = f < STAND ? "sit" : moving ? "stroll" : "stand";
  return { at, mode, phase: moving ? (f - 186) / 22 : 0 };
};

// ---------------- park ----------------
export const X0 = 400;
export const P = (x: number, y: number, z: number): V3 => [X0 + x, y, z];
export const GOAL_Z = 10, PITCH_W = 7, BOARD: V3 = P(8.2, 0, -1.4);
export const SWING: V3 = P(-10.5, 0, -4.5), SLIDE: V3 = P(-11, 0, 4.0);
export const SLOW = 1350;                       // time slows down here
/** park action time: slows to 15 % after SLOW */
export const tp = (f: number) => (f < SLOW ? f : SLOW + (f - SLOW) * (0.15 + 0.85 * Math.max(0, 1 - (f - SLOW) / 40) ** 2));
const ANTON_RUN: [number, V3][] = [[0, P(1.6, 0, 6.5)], [990, P(1.6, 0, 4.5)], [1100, P(0.9, 0, 0.2)], [1150, P(-1.1, 0, -2.6)], [1240, P(-0.9, 0, -5.0)], [1420, P(-0.7, 0, -6.4)]];
const MICHAEL_RUN: [number, V3][] = [[0, P(5.2, 0, 4)], [1000, P(5.2, 0, 2.5)], [1230, P(4.6, 0, -1.0)], [1330, P(2.8, 0, -4.6)], [1500, P(2.4, 0, -5.6)]];
const TEO_RUN: [number, V3][] = [[0, P(-0.6, 0, -2.0)], [1060, P(-0.4, 0, -2.4)], [1125, P(0.6, 0, -1.2)], [1180, P(0.9, 0, -2.3)], [1400, P(0.4, 0, -4.2)]];
const KEEP_RUN: [number, V3][] = [[0, P(0, 0, -9.3)], [1200, P(-0.3, 0, -9.2)], [1400, P(-0.8, 0, -8.6)]];
const step = (keys: [number, V3][], t: number, k: number) => { const a = pathAt(t, keys), b = pathAt(t + 1, keys); return Math.hypot(b[0] - a[0], b[2] - a[2]) * k; };
export const antonPark = (f: number) => { const t = tp(f); return { at: pathAt(t, ANTON_RUN), run: step(ANTON_RUN, t, 1) > 0.012, t }; };
export const michaelPark = (f: number) => { const t = tp(f); return { at: pathAt(t, MICHAEL_RUN), run: step(MICHAEL_RUN, t, 1) > 0.012, t }; };
export const teoPark = (f: number) => { const t = tp(f); return { at: pathAt(t, TEO_RUN), run: step(TEO_RUN, t, 1) > 0.008, t }; };
export const keeperPark = (f: number) => { const t = tp(f); return { at: pathAt(t, KEEP_RUN), t }; };
/** running phase: distance-based so the stride matches the ground speed */
export const runPhase = (t: number, speed = 1) => t * 0.075 * speed;
/** ball: just ahead of Anton's feet toward the goal, small dribble bounce on each touch */
export const ballAt = (f: number): V3 => {
  const a = antonPark(f), t = a.t;
  const touch = Math.abs(Math.sin(t * 0.28));
  const lead = a.run ? 0.35 + 0.25 * touch : 0.32;
  return [a.at[0] - 0.05, 0.11 + (a.run ? 0.05 * (1 - touch) : 0), a.at[2] - lead];
};
export const KICKS_BALL = [1000, 1040, 1080, 1120, 1160, 1200];

// ---------------- shots ----------------
export const SHOTS: ShotDef[] = [
  { id: 1, a: -PRE, b: 130 },        // gala: down past the chandelier, the hall and the stage
  { id: 2, a: 130, b: 280 },      // high tracking: "Anton Criston!", he stands, the applause wave
  { id: 3, a: 280, b: 430 },      // drone: down and in while he climbs the stairs, takes the orb
  { id: 4, a: 430, b: 540 },      // CU: Anton with the orb, wet eyes
  { id: 5, a: 540, b: 690 },      // the eye card: into the pupil (park reveal over it from 600)
  { id: 6, a: 690, b: 860 },      // park: high wide, swings, slide, kids running, the pitch
  { id: 7, a: 860, b: 990 },      // down to the pitch side: the chalk board 4-4
  { id: 8, a: 990, b: 1230 },     // low tracking: Anton on the ball, Teo and the keeper ahead
  { id: 9, a: 1230, b: 1350 },    // Michael runs in from the right: "Anton! I'm open!"
  { id: 10, a: 1350, b: STORY },  // slow motion: Anton CU, the decision
];
export const shotAt = shotFinder(SHOTS);
export const REVEAL0 = 600, REVEAL1 = 690;
/** layers: [base, over]; the over layer carries the iris reveal */
export const layersAt = (f: number): { id: number; alpha: number; iris?: boolean }[] =>
  f >= REVEAL0 && f < REVEAL1 ? [{ id: 5, alpha: 1 }, { id: 6, alpha: 1, iris: true }] : [{ id: shotAt(f).id, alpha: 1 }];
export const CARD_A = 1610, CARD_B = 1633, CARD_C = 1656, FREEZE = 1683, HIT = 1705;

// ---------------- the eye insert ----------------
export const EYE_D = 1.0;                       // card distance from the lens (m)
/** card width (m): fills the frame, then the camera dives into the pupil */
export const eyeW = (f: number) => 0.85 * Math.exp(Math.log(9) * glide((f - 548) / 132));
export const PUPIL_R = 0.072;                   // pupil radius as a fraction of the card width
/** screen radius (px at 1080 wide) of the pupil */
export const pupilPx = (f: number, fovDeg = 40) => {
  const visH = 2 * Math.tan((fovDeg * Math.PI) / 360) * EYE_D;   // visible height at the card (m)
  return ((PUPIL_R * eyeW(f)) / visH) * 1920;
};

// ---------------- cameras ----------------
const AG = (f: number) => antonGala(f).at;
const S1 = (f: number) => {
  if (f < 0) {   // the narrator's opening: a slow crane in from the back of the hall to the chandelier
    const v = glide((f + PRE) / PRE);
    return { pos: lerp3([6.5, 12.6, 11.5], [3.4, 11.6, 3.5], v), look: lerp3([0, 3.5, -14], [0.2, 0.6, -9.5], v), fov: 46, roll: 0.03 * v };
  }
  const u = glide(f / 125);
  return { pos: lerp3([3.4, 11.6, 3.5], [2.4, 6.4, 3.0], u), look: lerp3([0.2, 0.6, -9.5], [0, 0.8, -10.5], u), fov: 46, roll: 0.03 };
};
const S2 = (f: number) => {
  const a = AG(Math.max(f, 150));
  return dolly(add(a, [2.6, 6.4, 6.4]), add(a, [0, 0.9, -0.6]), pushK(f, 130, 0.0018), { fov: 44, roll: -0.035 });
};
const S3 = (f: number) => {
  const u = glide((f - 280) / 140), a = AG(f);
  return { pos: lerp3([4.6, 6.2, -5.0], [1.6, 2.7, -11.2], u), look: add(a, [0, 1.25, 0]), fov: 44, roll: 0.035 };
};
const AH = (): V3 => HEAD(ANTON_STAGE, 1.47);
const S4 = (f: number) => dolly(add(AH(), [0.32, -0.02, 1.45]), AH(), pushK(f, 430, 0.003), { fov: 34, roll: -0.03 });
const S5 = (f: number) => ({ ...S4(540), fov: 40, roll: 0 });
const S6 = (f: number) => {
  const u = glide((f - 600) / 260);
  return { pos: lerp3(P(-8, 21, 20), P(-5, 13, 16), u), look: lerp3(P(-8, 0, -1.5), P(-4.5, 0, -2.0), u), fov: 50, roll: 0.03 };
};
const S7 = (f: number) => {
  const u = glide((f - 860) / 95);
  const look = lerp3(P(2, 0.4, 0), add(BOARD, [0, 0.95, 0]), u);
  return dolly(lerp3(P(4, 6, 8), P(11.4, 1.35, 1.6), u), look, pushK(f, 900, 0.0026), { fov: lerp(46, 38, u), roll: -0.04 * u });
};
const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
const S8 = (f: number) => {
  const a = antonPark(f).at;
  return { pos: add(a, [0.9, 0.6, 3.0]), look: add(a, [-0.1, 0.5, -3.0]), fov: 46, roll: 0.07 };
};
const S9 = (f: number) => {
  const m = michaelPark(f).at;
  return dolly(add(m, [-2.9, 0.85, -1.6]), add(m, [0, 0.85, 0]), pushK(f, 1230, 0.0022), { fov: 44, roll: -0.05 });
};
const S10 = (f: number) => {
  const a = antonPark(f).at, h = HEAD(a, 0.98);
  return dolly(add(h, [0.9, -0.25, 1.9]), add(h, [0.1, -0.05, 0]), pushK(f, 1350, 0.0012, 0.006, 40) * pushK(Math.min(f, FREEZE), CARD_A, 0.0008), { fov: 40, roll: 0.05 });
};
const CAMS: Record<number, Key[]> = {
  1: [{ f: 0, s: S1 }], 2: [{ f: 130, s: S2 }], 3: [{ f: 280, s: S3 }], 4: [{ f: 430, s: S4 }], 5: [{ f: 540, s: S5 }],
  6: [{ f: 600, s: S6 }], 7: [{ f: 860, s: S7 }], 8: [{ f: 990, s: S8 }], 9: [{ f: 1230, s: S9 }], 10: [{ f: 1350, s: S10 }],
};
export const { camAt, kickAt, ahead } = makeCams(CAMS, [[1120, 0.35], [1350, 0.5]]);
export const dofAt = (f: number): Dof => {
  switch (shotAt(f).id) {
    case 1: return { cInf: 0 };
    case 2: return { cInf: 3, focus: () => HEAD(AG(f), 1.4) };
    case 3: return { cInf: 6, focus: () => HEAD(AG(f), 1.45) };
    case 4: return { cInf: 13, focus: () => AH() };
    case 5: return { cInf: 16, focus: () => ahead(5, f, EYE_D) };
    case 6: return { cInf: 0 };
    case 7: return { cInf: 10 * clamp01((f - 900) / 40), focus: () => add(BOARD, [0, 0.95, 0]) };
    case 8: return { cInf: 6, focus: () => HEAD(antonPark(f).at, 0.8) };
    case 9: return { cInf: 11, focus: () => HEAD(michaelPark(f).at, 0.95) };
    default: return { cInf: 13, focus: () => HEAD(antonPark(f).at, 0.98) };
  }
};
/** which set a shot lives in */
export const isPark = (id: number) => id >= 6;
export { lerp3, smooth as smoothS };
