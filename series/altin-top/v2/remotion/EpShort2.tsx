// ALTIN TOP v2 episode composition: one segment (opening, body, memory clip, ending) per (segment, language) spec built by
// ~/altintop/v2/build2.py. Same 3D look and post chain as v1, but no decision cards, no TV switch-off, no logo card and
// no burned-in subtitles (the game shows WebVTT). In the picture: place/time cards, name cards, phone / newspaper /
// notice / TV inserts, the "SON n/8" title on endings. The 3 s freeze at a question is added by ffmpeg (tpad).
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
import { SPECS2 } from "./eps2";

type Ins = { kind: string; a: number; b: number; [k: string]: unknown };
export type EpSpec2 = {
  seg: string; lang: "tr" | "en"; frames: number; shots: ShotSpec[]; talk: Record<string, number[][]>;
  cards: { text: string; a: number; b: number }[]; names: { name: string; role: string; a: number; b: number }[]; ins: Ins[];
  endText?: { text: string; a: number } | null; fadeIn?: number; fadeOut?: number;
};
export const ep2Frames = (seg: string, lang: string) => SPECS2[`${seg}_${lang}`]?.frames ?? 300;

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
  cam.getWorldDirection(fwd); fpt.copy(target);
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
const GOLD = "#f3c65a";
const fade = (f: number, a: number, b: number, d = 12) => interpolate(f, [a, a + d, b - d, b], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

/** place / time card: "4 yıl sonra · Atlas Akademisi · Anton 14 yaşında" -> first part gold, the rest white */
const PlaceCard: React.FC<{ text: string; al: number }> = ({ text, al }) => {
  const parts = text.split(" · ");
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 170, opacity: al, fontFamily: FONT }}>
      <div style={{ background: "rgba(6,7,12,0.62)", borderRadius: 22, padding: "22px 40px", maxWidth: 940, textAlign: "center", borderTop: `4px solid ${GOLD}`,
        transform: `translateY(${(1 - al) * -16}px)` }}>
        <div style={{ color: GOLD, fontSize: 58, fontWeight: 800, letterSpacing: 2, textShadow: "0 3px 10px #000", lineHeight: 1.1 }}>{parts[0]}</div>
        {parts.slice(1).map((p, i) => <div key={i} style={{ color: "#f4f1ea", fontSize: 44, fontWeight: 700, marginTop: 8, letterSpacing: 1, textShadow: "0 2px 8px #000", lineHeight: 1.12 }}>{p}</div>)}
      </div>
    </AbsoluteFill>
  );
};
/** name card: lower third, slides in from the left */
const NameCard: React.FC<{ name: string; role: string; al: number }> = ({ name, role, al }) => (
  <AbsoluteFill style={{ justifyContent: "flex-end", paddingBottom: 380, paddingLeft: 60, opacity: al, fontFamily: FONT }}>
    <div style={{ transform: `translateX(${(1 - al) * -60}px)`, display: "flex", alignItems: "stretch" }}>
      <div style={{ width: 10, background: GOLD, borderRadius: 4, marginRight: 18 }} />
      <div style={{ background: "rgba(6,7,12,0.66)", padding: "14px 26px", borderRadius: 12 }}>
        <div style={{ color: "#ffffff", fontSize: 64, fontWeight: 800, letterSpacing: 3, lineHeight: 1 }}>{name}</div>
        <div style={{ color: GOLD, fontSize: 38, fontWeight: 700, marginTop: 8, letterSpacing: 1 }}>{role}</div>
      </div>
    </div>
  </AbsoluteFill>
);

// ---------------- inserts ----------------
const Phone: React.FC<{ d: Ins; f: number; al: number }> = ({ d, f, al }) => {
  const mode = d.mode as string, lf = f - d.a;
  const top = (d.top as string) ?? "";
  const body = (() => {
    if (mode === "call") return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 220, color: "#fff" }}>
        <div style={{ width: 170, height: 170, borderRadius: 85, background: "#5a6a8a", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 90, fontWeight: 800 }}>{String(d.who).slice(0, 1)}</div>
        <div style={{ fontSize: 64, fontWeight: 800, marginTop: 30 }}>{d.who as string}</div>
        <div style={{ fontSize: 36, opacity: 0.8, marginTop: 10 }}>{d.sub as string}</div>
        <div style={{ display: "flex", gap: 120, marginTop: 260 }}>
          <div style={{ width: 120, height: 120, borderRadius: 60, background: "#d8433a" }} />
          <div style={{ width: 120, height: 120, borderRadius: 60, background: "#3fd07a", transform: `scale(${1 + 0.08 * Math.sin(lf / 4)})` }} />
        </div>
      </div>
    );
    if (mode === "notif") return (
      <div style={{ paddingTop: 120 }}>
        <div style={{ color: "#fff", fontSize: 120, fontWeight: 300, textAlign: "center" }}>{(d.clock as string) ?? "21:47"}</div>
        <div style={{ margin: "60px 26px 0", background: "rgba(255,255,255,0.88)", borderRadius: 30, padding: "24px 28px", transform: `translateY(${interpolate(lf, [6, 16], [-60, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}px)`, opacity: interpolate(lf, [6, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <div style={{ fontSize: 30, color: "#555", fontWeight: 700 }}>{d.app as string}</div>
          <div style={{ fontSize: 44, color: "#111", fontWeight: 800, marginTop: 6 }}>{d.who as string}</div>
          <div style={{ fontSize: 40, color: "#222", marginTop: 6 }}>{d.text as string}</div>
        </div>
      </div>
    );
    // chat thread: incoming message(s) and an optional "seen" mark / outgoing voice note / typing that gets deleted
    const typed = d.typing as string | undefined;
    let typedNow = "";
    if (typed) { const n = typed.length, t1 = (d.typeEnd as number) ?? 40, t2 = (d.delStart as number) ?? 1e9; const k = lf < t2 ? Math.min(n, Math.floor((lf / t1) * n)) : Math.max(0, n - Math.floor((lf - t2) / 2)); typedNow = typed.slice(0, k); }
    return (
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div style={{ background: "#1f2a36", color: "#fff", fontSize: 46, fontWeight: 800, padding: "70px 30px 24px" }}>{d.who as string}</div>
        <div style={{ flex: 1, background: "#0e1621", padding: "30px 24px", display: "flex", flexDirection: "column", gap: 20 }}>
          {(d.msgs as { me?: boolean; text?: string; voice?: number }[] ?? []).map((m, i) => (
            <div key={i} style={{ alignSelf: m.me ? "flex-end" : "flex-start", maxWidth: "82%", background: m.me ? "#2b5278" : "#182533", color: "#fff", borderRadius: 26, padding: "20px 26px", fontSize: 42, lineHeight: 1.2,
              opacity: interpolate(lf, [i * 12, i * 12 + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
              {m.voice ? (<div style={{ display: "flex", alignItems: "center", gap: 14 }}><div style={{ width: 0, height: 0, borderLeft: "34px solid #fff", borderTop: "20px solid transparent", borderBottom: "20px solid transparent" }} />
                {Array.from({ length: 20 }).map((_, k) => <div key={k} style={{ width: 8, height: 14 + 30 * Math.abs(Math.sin(k * 1.7 + 0.4)), background: "#9fc4ea", borderRadius: 4 }} />)}<span style={{ fontSize: 32, marginLeft: 8 }}>{`0:${String(m.voice).padStart(2, "0")}`}</span></div>) : m.text}
            </div>
          ))}
          {d.seen ? <div style={{ alignSelf: "flex-start", color: "#8aa0b8", fontSize: 32, marginLeft: 10, opacity: interpolate(lf, [(d.seen as number), (d.seen as number) + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>{d.seenText as string}</div> : null}
        </div>
        {typed !== undefined && <div style={{ background: "#17212b", color: "#fff", fontSize: 42, padding: "26px 30px 70px", minHeight: 60 }}>{typedNow}<span style={{ opacity: Math.floor(lf / 8) % 2 ? 0 : 1 }}>|</span></div>}
      </div>
    );
  })();
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: al, fontFamily: "Segoe UI, Arial, sans-serif" }}>
      <AbsoluteFill style={{ background: "rgba(0,0,0,0.55)" }} />
      <div style={{ width: 720, height: 1440, borderRadius: 80, background: "#111", padding: 22, boxShadow: "0 30px 90px rgba(0,0,0,0.7)", transform: `scale(${0.94 + 0.06 * al})` }}>
        <div style={{ width: "100%", height: "100%", borderRadius: 60, overflow: "hidden", background: mode === "call" || mode === "notif" ? "linear-gradient(#24304a,#0b1020)" : "#0e1621", position: "relative" }}>
          {top && <div style={{ position: "absolute", top: 18, width: "100%", textAlign: "center", color: "#fff", fontSize: 28 }}>{top}</div>}
          {body}
        </div>
      </div>
    </AbsoluteFill>
  );
};
const Newspaper: React.FC<{ d: Ins; al: number; f: number }> = ({ d, al, f }) => {
  const duo = d.photo === "duo";
  const z = interpolate(f - d.a, [0, (d.b - d.a)], [1.0, 1.08]);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: al, background: "#2a241e" }}>
      <div style={{ width: 920, height: 1300, background: "#efe8d8", transform: `rotate(-2deg) scale(${z})`, padding: 40, boxSizing: "border-box", fontFamily: "Georgia, 'Times New Roman', serif", boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}>
        <div style={{ textAlign: "center", fontSize: 76, fontWeight: 900, borderBottom: "6px double #222", paddingBottom: 10, letterSpacing: 2 }}>{d.mast as string}</div>
        <div style={{ textAlign: "center", fontSize: 26, padding: "8px 0", borderBottom: "2px solid #222" }}>{d.date as string}</div>
        <div style={{ fontSize: 104, fontWeight: 900, lineHeight: 1.0, marginTop: 30, textAlign: "center", fontFamily: FONT }}>{d.head as string}</div>
        <div style={{ marginTop: 34, height: 560, background: "#3a4a5a", position: "relative", overflow: "hidden", border: "4px solid #222" }}>
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(#1b2238 0%, #2a3a5a 55%, #4f9a3c 55%)" }} />
          {/* the photo: Anton (red trim) alone, Michael's shoulder cut by the edge; or the two of them hugging */}
          {duo ? <>
            <Fig x={330} col="#143456" trim="#d8433a" hair="#5a3b2a" lean={8} /><Fig x={520} col="#143456" trim="#3a6fc4" hair="#c4672e" lean={-8} />
          </> : <>
            <Fig x={420} col="#143456" trim="#d8433a" hair="#5a3b2a" lean={0} /><Fig x={830} col="#143456" trim="#3a6fc4" hair="#c4672e" lean={0} />
          </>}
        </div>
        <div style={{ columnCount: 3, columnGap: 26, marginTop: 24, fontSize: 20, color: "#444", lineHeight: 1.35, height: 220, overflow: "hidden" }}>{"▬▬▬▬ ▬▬ ▬▬▬▬▬ ▬▬▬ ▬▬▬▬ ▬▬ ".repeat(40)}</div>
      </div>
    </AbsoluteFill>
  );
};
const Fig: React.FC<{ x: number; col: string; trim: string; hair: string; lean: number }> = ({ x, col, trim, hair, lean }) => (
  <div style={{ position: "absolute", left: x - 90, top: 120, width: 180, height: 440, transform: `rotate(${lean}deg)` }}>
    <div style={{ position: "absolute", left: 40, top: 0, width: 100, height: 110, borderRadius: 50, background: "#f1c9a4", border: "4px solid #111" }} />
    <div style={{ position: "absolute", left: 38, top: -6, width: 104, height: 44, borderRadius: "50px 50px 10px 10px", background: hair, border: "4px solid #111" }} />
    <div style={{ position: "absolute", left: 10, top: 110, width: 160, height: 240, borderRadius: 30, background: col, border: "4px solid #111" }} />
    <div style={{ position: "absolute", left: 60, top: 110, width: 60, height: 12, background: trim }} />
  </div>
);
const Notice: React.FC<{ d: Ins; al: number }> = ({ d, al }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", opacity: al, background: "#4a3424" }}>
    <div style={{ width: 820, height: 1100, background: "#f4f1ea", transform: "rotate(1.5deg)", padding: 60, boxSizing: "border-box", fontFamily: "Arial, sans-serif", boxShadow: "0 30px 80px rgba(0,0,0,0.6)" }}>
      <div style={{ fontSize: 30, color: "#555", textAlign: "right" }}>{d.ref as string}</div>
      <div style={{ fontSize: 92, fontWeight: 900, color: "#9a1c26", marginTop: 60, textAlign: "center", lineHeight: 1.05 }}>{d.title as string}</div>
      <div style={{ height: 6, background: "#9a1c26", margin: "30px 0" }} />
      <div style={{ fontSize: 50, fontWeight: 800, color: "#222", textAlign: "center" }}>{d.line as string}</div>
      <div style={{ fontSize: 26, color: "#666", marginTop: 60, lineHeight: 1.6 }}>{"▬▬▬▬▬ ▬▬▬ ▬▬▬▬▬▬ ▬▬ ▬▬▬▬ ▬▬▬▬▬ ".repeat(9)}</div>
      <div style={{ width: 200, height: 200, borderRadius: 100, border: "8px solid rgba(154,28,38,0.6)", marginTop: 40, marginLeft: 480, transform: "rotate(-14deg)" }} />
    </div>
  </AbsoluteFill>
);
/** the 3D view seen on a TV set: bezel, scan lines, a small LIVE bug */
const TvFrame: React.FC<{ d: Ins; f: number }> = ({ d, f }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    <AbsoluteFill style={{ backgroundImage: "repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 2px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 5px)", mixBlendMode: "multiply" }} />
    <AbsoluteFill style={{ border: "70px solid #141418", borderRadius: 40, boxShadow: "inset 0 0 80px rgba(0,0,0,0.9)" }} />
    {d.live ? <div style={{ position: "absolute", top: 110, left: 110, background: "#d8433a", color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 40, padding: "6px 18px", borderRadius: 8, opacity: Math.floor(f / 20) % 2 ? 1 : 0.75 }}>{d.live as string}</div> : null}
    {d.lower ? <div style={{ position: "absolute", bottom: 150, left: 100, right: 100, background: "rgba(20,52,86,0.92)", color: "#fff", fontFamily: FONT, fontWeight: 800, fontSize: 44, padding: "14px 24px", borderLeft: `10px solid ${GOLD}` }}>{d.lower as string}</div> : null}
  </AbsoluteFill>
);
/** looking out of a rainy bus window: frame + drops */
const BusWindow: React.FC<{ f: number }> = ({ f }) => (
  <AbsoluteFill style={{ pointerEvents: "none" }}>
    {Array.from({ length: 70 }).map((_, i) => { const x = (i * 157) % 1080, y = ((i * 263 + f * (2 + (i % 4))) % 2100) - 100; return <div key={i} style={{ position: "absolute", left: x, top: y, width: 6 + (i % 3) * 3, height: 16 + (i % 5) * 6, borderRadius: 8, background: "rgba(220,230,255,0.35)" }} />; })}
    <AbsoluteFill style={{ borderTop: "260px solid #1d2232", borderBottom: "420px solid #1d2232", borderLeft: "50px solid #1d2232", borderRight: "50px solid #1d2232", borderRadius: 30, boxShadow: "inset 0 0 60px rgba(0,0,0,0.8)" }} />
  </AbsoluteFill>
);

export const EpShort2: React.FC<{ seg: string; lang?: "tr" | "en" }> = ({ seg, lang = "tr" }) => {
  const f = useCurrentFrame();
  const sp = SPECS2[`${seg}_${lang}`] as unknown as EpSpec2;
  VO.talk = sp.talk; VO.t = f / 30;
  const shot0 = sp.shots.find((s) => f >= s.a && f < s.b) ?? sp.shots[sp.shots.length - 1];
  const shot = { ...shot0, lang };
  const flash = shot.flash !== undefined && f - shot.a < 6 ? [0.45, 0.28, 0.15, 0.07, 0.03, 0.01][f - shot.a] * shot.flash : 0;
  const filt = shot.mem ? "sepia(0.55) saturate(0.7) contrast(0.95) brightness(1.04)" : "";
  const fi = sp.fadeIn ?? 10, fo = sp.fadeOut ?? 0;
  const black = Math.max(fi > 0 ? interpolate(f, [0, fi], [1, 0], { extrapolateRight: "clamp" }) : 0, fo > 0 ? interpolate(f, [sp.frames - fo, sp.frames], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0);
  const ins = sp.ins.filter((d) => f >= d.a && f < d.b);
  const full = ins.some((d) => ["news", "notice"].includes(d.kind));
  const ea = sp.endText ? interpolate(f, [sp.endText.a, sp.endText.a + 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0;
  return (
    <AbsoluteFill style={{ background: "#000" }}>
      <AbsoluteFill style={{ background: "#05060b" }}>
        <AbsoluteFill style={{ filter: filt || undefined }}>
          {shot.set === "black" || full ? null : <ShotView shot={shot} f={f} />}
        </AbsoluteFill>
        <AbsoluteFill style={{ background: "radial-gradient(ellipse 75% 60% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)" }} />
        {flash > 0 && <AbsoluteFill style={{ background: "#fff6dc", opacity: flash }} />}
        {ins.map((d, i) => {
          const al = fade(f, d.a, d.b, (d.fade as number) ?? 8);
          if (d.kind === "phone") return <Phone key={i} d={d} f={f} al={al} />;
          if (d.kind === "news") return <Newspaper key={i} d={d} f={f} al={1} />;
          if (d.kind === "notice") return <Notice key={i} d={d} al={1} />;
          if (d.kind === "tv") return <TvFrame key={i} d={d} f={f} />;
          if (d.kind === "window") return <BusWindow key={i} f={f} />;
          if (d.kind === "flashes") { const k = Math.floor((f - d.a) / 5); const on = (k * 7919) % 5 === 0 && (f - d.a) % 5 < 2; return on ? <AbsoluteFill key={i} style={{ background: "#ffffff", opacity: 0.35 }} /> : null; }
          return null;
        })}
        {sp.cards.map((c, i) => (f >= c.a && f < c.b ? <PlaceCard key={i} text={c.text} al={fade(f, c.a, c.b, 14)} /> : null))}
        {sp.names.map((c, i) => (f >= c.a && f < c.b ? <NameCard key={i} name={c.name} role={c.role} al={fade(f, c.a, c.b, 10)} /> : null))}
        {ea > 0 && sp.endText && (
          <AbsoluteFill style={{ justifyContent: "center", alignItems: "center", opacity: ea, fontFamily: FONT, background: `rgba(0,0,0,${0.45 * ea})` }}>
            <div style={{ color: GOLD, fontSize: 64, fontWeight: 800, letterSpacing: 8, textShadow: "0 4px 10px #000" }}>{sp.endText.text.split(" · ")[0]}</div>
            <div style={{ color: "#ffffff", fontSize: 92, fontWeight: 800, letterSpacing: 3, marginTop: 10, textShadow: "0 0 26px rgba(255,190,70,0.5), 0 4px 10px #000", textAlign: "center", maxWidth: 980 }}>{sp.endText.text.split(" · ")[1]}</div>
          </AbsoluteFill>
        )}
        {black > 0 && <AbsoluteFill style={{ background: "#000", opacity: black }} />}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
