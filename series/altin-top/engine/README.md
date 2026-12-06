# ALTIN TOP — episode engine

- `remotion/altintop/` — B01 composition (`AltinTop.tsx`, `world.ts`, `story.ts`) and the data-driven episode engine for every other segment (`EpShort.tsx`, `epworld.ts` sets/lights/cameras, `cast.ts` the whole cast). `eps/` holds the generated per-segment specs (TR/EN).
- `remotion/kapi/toon.ts` — the shared card renderer (adds teen build + mouth override). `Root.snippet.txt` — how the compositions are registered (`AltinTop-B01-<lang>`, `AT-<seg>-<lang>`).
- `pipeline/eps/script.py` — every segment (B02…B15S, endings S1–S9) written as beats; `build.py` places the voice lines from words.json and writes specs + audio cues.
- `pipeline/audio/` — synthesized mix (beds, SFX, score, -14 LUFS master); `mix_ep.py seg lang`, `mix_all.py` in parallel.
- `pipeline/render.sh`, `render_all.sh` — 1080p render, mux, QA, PROGRESS.md.
