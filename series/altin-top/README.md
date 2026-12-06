# ALTIN TOP — production assets

Branching football drama series (16 episodes, 24 decisions, 9 endings), TR + EN.
Built with the cartoon-3d-short skill in this repo (templates/bridge).

- docs/sahne_plani.md — sets, eye transition frame plan, shot lists per episode, new asset list
- docs/seslendirme_tr_en.md — all lines (IDs match the ElevenLabs audio files) and final voice cast
- assets/atlas_arma.svg|png — Atlas Spor Kulübü crest (navy #143456, gold #d9a640)
- assets/karakterler_*.png — character sheets drawn with toon.ts
- tools/sheet.mjs + main.json + cast.json — character outfits/colours (exact values for cast.ts), rendered with tools/toon_patched.mjs (toon.ts + `buttons:'none'` and a `teen` build)

Scenario document: https://claude.ai/artifact/8unoX4QsCaTuhB7eVNqoYR
Audio lives on the production machine: Zombi/altin-top/ses/{tr,en}/<ID>.mp3 + <ID>.words.json
