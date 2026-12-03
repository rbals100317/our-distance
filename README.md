# 우리 사이의 거리

A Korean, browser-based, single-route visual novel prototype. All named characters and events are fictional.

## Play

Open `index.html` in a browser. No server or dependencies are required. For GitHub Pages, serve the repository root.

- Space / Enter: advance dialogue
- 1–4: choose a response
- Esc: open menu or close a dialog
- Progress, settings, save slots, and discovered endings are stored locally in the player's browser.

Prototype v0.2: 5 chapters, expanded conversations, scene-specific illustrated backgrounds, responsive choice dialogue, 6 endings, 3 save slots, automatic saving and dialogue history.

Story content lives in `story-data.js`; illustrated scenes live in `scene-art.js`. Run `node test-routes.mjs` to verify the story graph and ending reachability.
