// ALTIN TOP B01 per-language timing: one master picture, the four lines sit at fixed master frames in both
// languages (built by ~/altintop/b01/lang/build.py from the TTS word timings).
import tr from "./lang/tr.json";
import en from "./lang/en.json";

export type Lang = "tr" | "en";
export type Timeline = typeof tr;
export const LANGS: Record<Lang, Timeline> = { tr, en: en as Timeline };
/** the subtitle shown at time t (s): one sentence segment at a time */
export const subAt = (tl: Timeline, t: number) => {
  for (const L of tl.lines) {
    for (let k = 0; k < L.segs.length; k++) {
      const a = L.segs[k] - 0.08, b = k + 1 < L.segs.length ? L.segs[k + 1] - 0.08 : L.end + 0.45;
      if (t >= a && t < b) return { text: L.segText[k], who: L.who, u: t - a, left: b - t };
    }
  }
  return null;
};
