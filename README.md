# 우리 사이의 거리

A Korean, browser-based, single-route visual novel prototype. All named characters and events are fictional.

## Play

Open `index.html` in a browser. No server or dependencies are required. For GitHub Pages, serve the repository root.

- Space / Enter: advance dialogue
- 1–9: choose a displayed response
- Esc: open menu or close a dialog
- Progress, settings, save slots, and discovered endings are stored locally in the player's browser.

Prototype v0.11: a complete 340-day school year, 12 chapters, 124 scenes, 400 choices, 22 DM scenes, 20 illustrated backgrounds, 98 supplied character CGs (14 outfits × 7 expressions), 19 collectible memories, a visual-novel status panel, automatic dialogue, four exams, school grades, relationship-dependent events, and six graduation endings. Choose the protagonist's name when starting a new story; each save retains its own name. The central theme is genuine interest in others.

Character art is selected by scene, season, time and dialogue mood using `character-cg.js`. The 98 supplied Ultra 2X illustrations retain their original files and aspect ratios. Full CGs have a matching blurred surround; racing and incompatible-location scenes have separate setting and character panels. DM artwork is confined to the messenger preview. The distinct header, art, and dialogue areas resize with the screen. `dialogue-polish.js` revises character voices, removes leading moralizing commentary before choices, and repairs dialogue continuity without altering save indices or route mechanics.

Story structure lives in `story-data.js` and `story-extra.js`; dialogue in `dialogue-rewrite.js`; memory choices in `choice-depth.js`; the full school year in `graduation-story.js` and `life-expansion.js`. School simulation lives in `school-system.js`. Illustrated scenes live in `scene-art.js` and `scene-art-extra.js`. The Status button shows progress, school records, and the memory album. The DM button opens previous in-game messages. AUTO advances dialogue and pauses at choices and menus. Run `node test-routes.mjs` and `node test-dm.mjs` to verify story branches, academic records, saves, and the status/album interface.

See `STORYLINE.md` for the complete spoiler-inclusive scene and trigger reference.
