# 우리 사이의 거리

A Korean, browser-based, single-route visual novel prototype. All named characters and events are fictional.

## Play

Open `index.html` in a browser. No server or dependencies are required. For GitHub Pages, serve the repository root.

- Space / Enter: advance dialogue
- 1–4: choose a response
- Esc: open menu or close a dialog
- Progress, settings, save slots, and discovered endings are stored locally in the player's browser.

Prototype v0.4: 5 chapters, 31 scenes, a dedicated in-game DM interface with conversation history, expanded conversations, illustrated backgrounds, responsive choice dialogue, 6 endings, 3 save slots and autosave.

Story structure lives in `story-data.js` and `story-extra.js`; original rewritten dialogue lives in `dialogue-rewrite.js`; illustrated scenes live in `scene-art.js`. The DM button opens previously exchanged in-game messages. DM messages are fictional and are only stored locally. Run `node test-routes.mjs` to verify the story graph and ending reachability.

See `STORYLINE.md` for the complete spoiler-inclusive scene and trigger reference.
