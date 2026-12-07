# 우리 사이의 거리

A Korean, browser-based, single-route visual novel prototype. All named characters and events are fictional.

## Play

Open `index.html` in a browser. No server or dependencies are required. For GitHub Pages, serve the repository root.

- Space / Enter: advance dialogue
- 1–9: choose a displayed response
- Esc: open menu or close a dialog
- Progress, settings, save slots, and discovered endings are stored locally in the player's browser.

Prototype v0.5: 5 chapters, 33 scenes, 143 choices, 11 DM scenes, 6 endings, 3 save slots and autosave. The central theme is genuine interest in others. Delayed callbacks to fictional character preferences unlock additional choices.

Story structure lives in `story-data.js` and `story-extra.js`; original rewritten dialogue lives in `dialogue-rewrite.js`; additional branching and memory events live in `choice-depth.js`; illustrated scenes live in `scene-art.js`. The DM button opens previously exchanged in-game messages. DM messages are fictional and are only stored locally. Run `node test-routes.mjs` and `node test-dm.mjs` to verify branching, ending reachability, and memory choices.

See `STORYLINE.md` for the complete spoiler-inclusive scene and trigger reference.
