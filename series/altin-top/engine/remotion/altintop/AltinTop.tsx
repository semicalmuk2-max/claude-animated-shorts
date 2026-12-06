// ALTIN TOP B01 "Gözbebeği / The Pupil": YANKI's episode format (post chain, burned-in subtitles, A/B/C decision
// cards + CTA, desaturated freeze, TV switch-off, Son Karar end card) on the cartoon-3d-short look. One world
// (world.ts) holds the gala hall and the park; the eye -> park transition is a circular iris mask over a second layer.
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { AbsoluteFill, getInputProps, interpolate, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { EffectComposer } from "@react-three/postprocessing";
import { BlendFunction, BloomEffect, ToneMappingEffect, ToneMappingMode } from "postprocessing";
import { World } from "./world";
import { InkPass, noInkFallback } from "../kapi/ink";
import { LensBlur } from "../kapi/lensblur";
import { layersAt, dofAt, CARD_A, CARD_B, CARD_C, FREEZE, HIT, VO, STORY, PRE, pupilPx, REVEAL1 } from "./story";
import { LANGS, Lang, Timeline, subAt } from "./lang";
import { TvOff, EndCard, END_CARD } from "../kapi/endcard";

export const altintopFrames = (_lang: Lang) => PRE + STORY + END_CARD;
type PostToggles = { ink: boolean; lens: boolean; bloom: boolean; hud: boolean };
const toggles = (): PostToggles => ({ ink: true, lens: true, bloom: true, hud: true, ...((getInputProps() as { post?: Partial<PostToggles> }).post ?? {}) });

const makeBloom = () => {
  const b = new BloomEffect({ blendFunction: BlendFunction.ADD, intensity: 0.8, luminanceThreshold: 1.0, luminanceSmoothing: 0.25, mipmapBlur: true, levels: 6, radius: 0.72 });
  const mip = b.mipmapBlurPass;
  const setSize = mip.setSize.bind(mip);
  mip.setSize = (w: number, h: number) => setSize(Math.round((1920 * w) / Math.max(h, 1)), 1920);
  return b;
};
const fwd = new THREE.Vector3(), fpt = new THREE.Vector3();

const Inner: React.FC<{ id: number; f: number }> = ({ id, f }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => new World(), []); // eslint-disable-line react-hooks/exhaustive-deps
  const on = useMemo(toggles, []);
  const fx = useMemo(() => ({
    ink: new InkPass(scene, camera as THREE.PerspectiveCamera, { color: "#020205", farOpacity: 0.8 }),
    lens: new LensBlur({ maxCoC: 24, nearScale: 1.2 }),
    bloom: makeBloom(),
    tone: new ToneMappingEffect({ mode: ToneMappingMode.NEUTRAL }),
  }), [camera, scene]);
  useEffect(() => () => fx.ink.dispose(), [fx]);
  const post = useMemo(() => (
    <EffectComposer multisampling={4}>
      {on.ink ? <primitive object={fx.ink} dispose={null} /> : null}
      {on.lens ? <primitive object={fx.lens.pre} dispose={null} /> : null}
      {on.lens ? <primitive object={fx.lens.main} dispose={null} /> : null}
      {on.bloom ? <primitive object={fx.bloom} dispose={null} /> : null}
      <primitive object={fx.tone} dispose={null} />
    </EffectComposer>
  ), [fx, on]);
  const cam = camera as THREE.PerspectiveCamera;
  const target = world.update(id, f, cam, scene);
  noInkFallback(world.root);
  const d = dofAt(id === 5 && f >= 600 ? 599 : Math.max(0, f));
  cam.getWorldDirection(fwd);
  if (d.focus) fpt.set(...d.focus(f)); else fpt.copy(target);
  fx.lens.focus = Math.max(0.15, fpt.sub(cam.position).dot(fwd));
  fx.lens.cInf = id === 6 && f < REVEAL1 ? 0 : d.cInf;
  return (<><primitive object={world.root} dispose={null} />{post}</>);
};

const dprOverride = () => (getInputProps() as { post?: { dpr?: number } }).post?.dpr;
const ShotView: React.FC<{ id: number; alpha: number; f: number; clip?: string }> = ({ id, alpha, f, clip }) => (
  <AbsoluteFill style={{ opacity: alpha, clipPath: clip }}>
    <ThreeCanvas width={1080} height={1920} {...(dprOverride() ? { dpr: dprOverride() } : {})} shadows gl={{ antialias: false, stencil: false, powerPreference: "high-performance", toneMappingExposure: 1.0 }}
      camera={{ fov: 40, near: 0.05, far: 1200 }}>
      <Inner id={id} f={f} />
    </ThreeCanvas>
  </AbsoluteFill>
);

// ---------------- overlays ----------------
const FONT = "Bahnschrift, 'Arial Narrow', Arial, sans-serif";
const Title: React.FC<{ f: number }> = ({ f }) => {
  const a = interpolate(f, [8, 30, 170, 200], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  if (a <= 0) return null;
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 210, opacity: a, fontFamily: FONT }}>
      <div style={{ color: "#f3c65a", fontSize: 92, fontWeight: 800, letterSpacing: 14, textShadow: "0 0 26px rgba(255,190,70,0.55), 0 4px 10px #000",
        transform: `scale(${1 + 0.04 * (1 - a)})` }}>ALTIN TOP</div>
      <div style={{ width: 360, height: 4, marginTop: 10, background: "linear-gradient(90deg, rgba(243,198,90,0), #f3c65a, rgba(243,198,90,0))" }} />
    </AbsoluteFill>
  );
};
const Card: React.FC<{ label: string; sub: string; col: string; x: number; a: number; s: number; glow: number }> = ({ label, sub, col, x, a, s, glow }) => (
  <div style={{ width: 310, height: 250, borderRadius: 30, background: "rgba(10,10,16,0.86)", border: `6px solid ${col}`, opacity: a,
    transform: `translateX(${x}px) scale(${s})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
    boxShadow: `0 0 ${20 + 40 * glow}px ${col}`, fontFamily: FONT, padding: "0 16px", boxSizing: "border-box" }}>
    <div style={{ color: col, fontSize: 64, fontWeight: 800, lineHeight: 1, marginBottom: 12 }}>{sub}</div>
    <div style={{ color: "#ffffff", fontSize: label.length > 18 ? 38 : 42, fontWeight: 800, letterSpacing: 1, lineHeight: 1.08, textAlign: "center" }}>{label}</div>
  </div>
);
const Decision: React.FC<{ f: number; ui: Timeline["ui"] }> = ({ f, ui }) => {
  if (f < CARD_A) return null;
  const inA = interpolate(f, [CARD_A, CARD_A + 9], [0, 1], { extrapolateRight: "clamp" });
  const inB = interpolate(f, [CARD_B, CARD_B + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const inC = interpolate(f, [CARD_C, CARD_C + 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const pulse = f >= HIT ? Math.max(0, 1 - (f - HIT) / 10) : 0;
  const hot = (f0: number, f1: number) => (f >= f0 && f < f1 ? 1 : 0.35);
  const all = f >= FREEZE ? 1 : 0;
  const ga = Math.max(hot(CARD_A, CARD_B), all), gb = Math.max(hot(CARD_B, CARD_C), all), gc = Math.max(hot(CARD_C, FREEZE), all);
  const cta = interpolate(f, [HIT + 6, HIT + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 470 }}>
      <div style={{ display: "flex", gap: 22 }}>
        <Card label={ui.a} sub="A" col="#3fd07a" x={(1 - inA) * -500} a={inA} s={1 + 0.06 * pulse + 0.03 * (ga - 0.35)} glow={ga} />
        <Card label={ui.b} sub="B" col="#ffb03a" x={0} a={inB} s={(1 + 0.06 * pulse + 0.03 * (gb - 0.35)) * (0.7 + 0.3 * inB)} glow={gb} />
        <Card label={ui.c} sub="C" col="#ff3a44" x={(1 - inC) * 500} a={inC} s={1 + 0.06 * pulse + 0.03 * (gc - 0.35)} glow={gc} />
      </div>
      <div style={{ marginTop: 34, opacity: cta, color: "#f2f2ee", fontFamily: FONT, fontSize: 46, fontWeight: 700, letterSpacing: 4, textShadow: "0 2px 10px #000" }}>
        {ui.cta}
      </div>
    </AbsoluteFill>
  );
};
const WHO_COL: Record<string, string> = { Sunucu: "#ffe7a8", Teo: "#d8f0a0", Michael: "#bfe0ff", Anlatici: "#f2ead8" };
const Subtitle: React.FC<{ tl: Timeline; t: number }> = ({ tl, t }) => {
  const s = subAt(tl, t);
  if (!s) return null;
  const a = Math.min(1, s.u / 0.08, s.left / 0.08);
  return (
    <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "center", paddingBottom: 300, pointerEvents: "none" }}>
      <div style={{ maxWidth: 900, textAlign: "center", opacity: a, fontFamily: FONT, fontSize: 54, lineHeight: 1.18, fontWeight: 700,
        color: WHO_COL[s.who] ?? "#ffffff", fontStyle: s.who === "Anlatici" ? "italic" : "normal", padding: "10px 26px", borderRadius: 16, background: "rgba(6,7,12,0.58)", textShadow: "0 2px 6px #000" }}>
        {s.text}
      </div>
    </AbsoluteFill>
  );
};

/** clean = the in-game cut: no decision cards, no end card */
export const AltinTopShort: React.FC<{ lang?: Lang; subs?: boolean; clean?: boolean }> = ({ lang = "tr", subs = true, clean = false }) => {
  const fr = useCurrentFrame(), f = fr - PRE;
  const tl = LANGS[lang];
  VO.talk = tl.talk as Record<string, number[][]>; VO.t = fr / 30;
  const on = toggles();
  const hud = on.hud && !clean;
  const sat = interpolate(f, [FREEZE, FREEZE + 24], [1, 0.4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const flash = f >= 690 && f < 696 ? [0.35, 0.22, 0.12, 0.06, 0.03, 0.01][f - 690] : 0;
  if (f >= STORY) return <AbsoluteFill style={{ background: "#000" }}>{!clean && <EndCard f={f - STORY} lang={lang} />}</AbsoluteFill>;
  return (
    <AbsoluteFill style={{ background: "#000" }}><TvOff f={fr} end={PRE + STORY}>
    <AbsoluteFill style={{ background: "#05060b" }}>
      <AbsoluteFill style={{ filter: sat < 1 ? `saturate(${sat}) contrast(${1 + (1 - sat) * 0.15})` : undefined }}>
        {layersAt(f).map((l, i) => (
          <ShotView key={i ? "over" : "base"} id={l.id} alpha={l.alpha} f={f} clip={l.iris ? `circle(${Math.round(pupilPx(f) * 1.02)}px at 50% 50%)` : undefined} />
        ))}
      </AbsoluteFill>
      <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 60% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)" }} />
      {flash > 0 && <AbsoluteFill style={{ background: "#fff6dc", opacity: flash }} />}
      {on.hud && <Title f={fr - 40} />}
      {hud && <Decision f={f} ui={tl.ui} />}
      {on.hud && subs && <Subtitle tl={tl} t={fr / 30} />}
    </AbsoluteFill>
    </TvOff></AbsoluteFill>
  );
};
