// ALTIN TOP episode engine composition: one generic short per (segment, language) spec built by
// ~/altintop/eps/build.py. Same look, post chain and overlays as B01 (YANKI format): burned-in subtitles, the
// question + A/B/C decision cards + CTA, desaturated freeze, a memory (sepia) grade, TV switch-off, Son Karar end card.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, getInputProps, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { EpWorld, type ShotSpec, VO } from "./epworld";
import { InkPass, noInkFallback } from "../kapi/ink";
import { LensBlur } from "../kapi/lensblur";
import { TvOff, EndCard, END_CARD } from "../kapi/endcard";
import { SPECS } from "./eps";

export type EpSpec = {
  seg: string; lang: "tr" | "en"; frames: number; shots: ShotSpec[]; talk: Record<string, number[][]>;
  lines: { id: string; who: string; first: number; end: number; segs: number[]; segText: string[] }[];
  ui: { q?: string; a: string; b: string; c?: string; cta: string } | null;
  cards: { A: number; B: number; C?: number; FREEZE: number; HIT: number } | null;
  title?: { text: string; sub?: string; a: number; b: number } | null;
  endText?: { text: string; a: number } | null;
};
export const epFrames = (seg: string, lang: string) => (SPECS[`${seg}_${lang}`]?.frames ?? 300) + END_CARD;

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.8, luminanceThreshold: 1.0, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 6, radius: 0.72 });
  const mip = b.mipmapBlurPass; const setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();
let WORLD: EpWorld | null = null;

const Inner: React.FC<{ shot: ShotSpec; f: number }> = ({ shot, f }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => (WORLD = WORLD ?? new EpWorld()), []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera, { color: "#020205", farOpacity: 0.8 }),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }), bloom: makeBloom(), tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      <primitive object={fx.ink} dispose={null} />
      <primitive object={fx.lens.pre} dispose={null} />
      <primitive object={fx.lens.main} dispose={null} />
      <primitive object={fx.bloom} dispose={null} />
      <primitive object={fx.tone} dispose={null} />
    </EffectComposer>
  ), [fx]);
  const cam = camera as THREE.PerspectiveCamera;
  const target = world.updateShot(shot, f, cam, scene);
  noInkFallback(world.root);
  cam.getWorldDirection(fwd);
  fpt.copy(target);
  fx.lens.focus = Math.max(0.15, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = shot.dof ?? (shot.cam.t === "wide" || shot.cam.t === "move" ? 0 : shot.cam.t === "two" || shot.cam.t === "group" ? 9 : 13);
  return (<><primitive object={world.root} dispose={null} />{post}</>);
};
const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const ShotView: React.FC<{ shot: ShotSpec; f: number }> = ({ shot, f }) => (
  <AbsoluteFill>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.05, far: 1200 }}>
      <Inner shot={shot} f={f} />
    </ThreeCanvas>
  </AbsoluteFill>
);

const FONT = "Bahnschrift, 'Arial Narrow', Arial, sans-serif";
const Card: React.FC<{ label: string; sub: string; col: string; x: number; a: number; s: number; glow: number; w: number }> = ({ label, sub, col, x, a, s, glow, w }) => (
  <div style={{ width: w, height: 250, borderRadius: 30, background: "rgba(10,10,16,0.86)", border: `6px solid ${col}`, opacity: a,
    transform: `translateX(${x}px) scale(${s})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    boxShadow: `0 0 ${20 + 40 * glow}px ${col}`, fontFamily: FONT, padding: "0 16px", boxSizing: "border-box" }}>
    <div style={{ color: col, fontSize: 64, fontWeight: 800, lineHeight: 1, marginBottom: 12 }}>{sub}</div>
    <div style={{ color: "#ffffff", fontSize: label.length > 20 ? 36 : 42, fontWeight: 800, letterSpacing: 1, lineHeight: 1.08, textAlign: "center" }}>{label}</div>
  </div>
);
const Decision: React.FC<{ f: number; ui: NonNullable<EpSpec["ui"]>; k: NonNullable<EpSpec["cards"]> }> = ({ f, ui, k }) => {
  if (f < k.A - 20) return null;
  const qa = interpolate(f, [k.A - 20, k.A - 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const C = k.C ?? 1e9, three = !!ui.c;
  const inA = interpolate(f, [k.A, k.A + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const inB = interpolate(f, [k.B, k.B + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const inC = interpolate(f, [C, C + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = f >= k.HIT ? Math.max(0, 1 - (f - k.HIT) / 10) : 0;
  const hot = (f0: number, f1: number) => (f >= f0 && f < f1 ? 1 : 0.35);
  const all = f >= k.FREEZE ? 1 : 0;
  const ga = Math.max(hot(k.A, k.B), all), gb = Math.max(hot(k.B, three ? C : k.FREEZE), all), gc = Math.max(hot(C, k.FREEZE), all);
  const cta = interpolate(f, [k.HIT + 6, k.HIT + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const w = three ? 310 : 400;
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 470 }}>
      {ui.q && <div style={{ marginBottom: 30, opacity: qa, color: "#f3c65a", fontFamily: FONT, fontSize: 56, fontWeight: 800, letterSpacing: 2, textShadow: "0 3px 12px #000", textAlign: "center", maxWidth: 980 }}>{ui.q}</div>}
      <div style={{ display: "flex", gap: 22 }}>
        <Card w={w} label={ui.a} sub="A" col="#3fd07a" x={(1 - inA) * -500} a={inA} s={1 + 0.06 * pulse + 0.03 * (ga - 0.35)} glow={ga} />
        <Card w={w} label={ui.b} sub="B" col="#ffb03a" x={three ? 0 : (1 - inB) * 500} a={inB} s={(1 + 0.06 * pulse + 0.03 * (gb - 0.35)) * (three ? 0.7 + 0.3 * inB : 1)} glow={gb} />
        {three && <Card w={w} label={ui.c!} sub="C" col="#ff3a44" x={(1 - inC) * 500} a={inC} s={1 + 0.06 * pulse + 0.03 * (gc - 0.35)} glow={gc} />}
      </div>
      <div style={{ marginTop: 34, opacity: cta, color: "#f2f2ee", fontFamily: FONT, fontSize: 46, fontWeight: 700, letterSpacing: 4, textShadow: "0 2px 10px #000" }}>{ui.cta}</div>
    </AbsoluteFill>
  );
};
const WHO_COL: Record<string, string> = { NARR: "#f2ead8", SUN: "#ffe7a8", TEO: "#d8f0a0", M10: "#bfe0ff", M24: "#bfe0ff", M30: "#bfe0ff", A10: "#ffd0c4", A24: "#ffd0c4", A30: "#ffd0c4",
  LEON: "#e8d8b8", BRUNO: "#d8e0ea", STERN: "#c8e6cc", DUVAL: "#e4c8f0", MARA: "#ffc4dc", SPK: "#fff0a0", RUI: "#d9d2b8", DANI: "#c8f0d0", COCUK: "#d8f0a0", CROWD: "#d8f0a0",
  BASKAN: "#d8d8e8", YON: "#e8d0d0", KOMSU: "#e8d0f0", GUV: "#d0d0d0" };
const Subtitle: React.FC<{ sp: EpSpec; t: number }> = ({ sp, t }) => {
  for (const L of sp.lines) for (let k = 0; k < L.segs.length; k++) {
    const a = L.segs[k] - 0.08, b = k + 1 < L.segs.length ? L.segs[k + 1] - 0.08 : L.end + 0.4;
    if (t >= a && t < b) {
      const al = Math.min(1, (t - a) / 0.08, (b - t) / 0.08);
      return (
        <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300, pointerEvents: "none" }}>
          <div style={{ maxWidth: 900, textAlign: "center", opacity: al, fontFamily: FONT, fontSize: 54, lineHeight: 1.18, fontWeight: 700, fontStyle: L.who === "NARR" ? "italic" : "normal",
            color: WHO_COL[L.who] ?? "#ffffff", padding: "10px 26px", borderRadius: 16, background: "rgba(6,7,12,0.58)", textShadow: "0 2px 6px #000" }}>{L.segText[k]}</div>
        </AbsoluteFill>
      );
    }
  }
  return null;
};

export const EpShort: React.FC<{ seg: string; lang?: "tr" | "en"; clean?: boolean }> = ({ seg, lang = "tr", clean = false }) => {
  const f = useCurrentFrame();
  const sp = SPECS[`${seg}_${lang}`] as unknown as EpSpec;
  VO.talk = sp.talk; VO.t = f / 30;
  const STORY = sp.frames;
  if (f >= STORY) return <AbsoluteFill style={{ background: "#000" }}>{!clean && <EndCard f={f - STORY} lang={lang} />}</AbsoluteFill>;
  const shot = sp.shots.find((s) => f >= s.a && f < s.b) ?? sp.shots[sp.shots.length - 1];
  const sat = sp.cards ? interpolate(f, [sp.cards.FREEZE, sp.cards.FREEZE + 24], [1, 0.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
  const flash = shot.flash !== undefined && f - shot.a < 6 ? [0.45, 0.28, 0.15, 0.07, 0.03, 0.01][f - shot.a] * shot.flash : 0;
  const filt = [shot.mem ? "sepia(0.55) saturate(0.7) contrast(0.95) brightness(1.04)" : "", sat < 1 ? `saturate(${sat}) contrast(${1 + (1 - sat) * 0.15})` : ""].join(" ").trim();
  const fadeIn = interpolate(f, [0, 10], [1, 0], { extrapolateRight: "clamp" });
  const ta = sp.title ? interpolate(f, [sp.title.a, sp.title.a + 18, sp.title.b - 18, sp.title.b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  const ea = sp.endText ? interpolate(f, [sp.endText.a, sp.endText.a + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}><TvOff f={f} end={STORY}>
      <AbsoluteFill style={{ background: "#05060b" }}>
        <AbsoluteFill style={{ filter: filt || undefined }}>
          {shot.set === "black" ? null : <ShotView shot={shot} f={f} />}
        </AbsoluteFill>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 60% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)" }} />
        {flash > 0 && <AbsoluteFill style={{ background: "#fff6dc", opacity: flash }} />}
        {fadeIn > 0 && <AbsoluteFill style={{ background: "#000", opacity: fadeIn }} />}
        {ta > 0 && sp.title && (
          <AbsoluteFill style={{ alignItems: "center", paddingTop: 200, opacity: ta, fontFamily: FONT }}>
            <div style={{ color: "#f3c65a", fontSize: 40, fontWeight: 700, letterSpacing: 10, textShadow: "0 2px 10px #000" }}>ALTIN TOP</div>
            <div style={{ color: "#ffffff", fontSize: 76, fontWeight: 800, letterSpacing: 3, marginTop: 6, textShadow: "0 0 22px rgba(255,190,70,0.45), 0 4px 10px #000", textAlign: "center", maxWidth: 980 }}>{sp.title.text}</div>
            {sp.title.sub && <div style={{ color: "#d9d2c0", fontSize: 38, fontWeight: 600, marginTop: 8, letterSpacing: 2, textShadow: "0 2px 8px #000" }}>{sp.title.sub}</div>}
          </AbsoluteFill>
        )}
        {ea > 0 && sp.endText && (
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: ea, fontFamily: FONT }}>
            <div style={{ color: "#f3c65a", fontSize: 84, fontWeight: 800, letterSpacing: 6, textShadow: "0 0 26px rgba(255,190,70,0.6), 0 4px 10px #000", textAlign: "center", maxWidth: 960 }}>{sp.endText.text}</div>
          </AbsoluteFill>
        )}
        {!clean && sp.ui && sp.cards && <Decision f={f} ui={sp.ui} k={sp.cards} />}
        <Subtitle sp={sp} t={f / 30} />
      </AbsoluteFill>
    </TvOff></AbsoluteFill>
  );
};
