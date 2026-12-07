# 우리 사이의 거리

A Korean, browser-based, single-route visual novel prototype. All named characters and events are fictional.

## Play

Open `index.html` in a browser. No server or dependencies are required. For GitHub Pages, serve the repository root.

- Space / Enter: advance dialogue
- 1–9: choose a displayed response
- Esc: open menu or close a dialog
- Progress, settings, save slots, and discovered endings are stored locally in the player's browser.

Prototype v0.6: a complete 340-day school year, 12 chapters, 86 scenes, 286 choices, 16 DM scenes, four exams, a sports festival, school grades, career choices, relationship-dependent events, and six graduation endings. The central theme is genuine interest in others.

Story structure lives in `story-data.js` and `story-extra.js`; original rewritten dialogue lives in `dialogue-rewrite.js`; additional branching and memory events live in `choice-depth.js`; the extended school year lives in `graduation-story.js`, and `school-system.js` simulates study, exams and sports records. Illustrated scenes live in `scene-art.js`. The DM button opens previously exchanged in-game messages. The School button shows fictional grades and personal goals. Run `node test-routes.mjs` and `node test-dm.mjs` to verify graduation paths, academic results, save compatibility, and memory choices.

See `STORYLINE.md` for the complete spoiler-inclusive scene and trigger reference.
