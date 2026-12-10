# 우리 사이의 거리

A Korean, browser-based, single-route visual novel prototype. All named characters and events are fictional.

## Play

Open `index.html` in a browser. No server or dependencies are required. For GitHub Pages, serve the repository root.

- Space / Enter: advance dialogue
- 1–9: choose a displayed response
- Esc: open menu or close a dialog
- Progress, settings, save slots, and discovered endings are stored locally in the player's browser.

Prototype v0.23: a complete 340-day school year, 12 chapters, 130 scenes, 430 choices, 24 DM scenes, 29 supplied high-resolution backgrounds and 98 layered character combinations (14 outfits × 7 expressions), 19 collectible memories, a visual-novel status panel, automatic dialogue, four exams, school grades, relationship-dependent events, and six graduation endings. Choose the protagonist's name when starting a new story; each save retains its own name. The central theme is genuine interest in others.

Yunseo roots for Max Verstappen in F1 and looks forward to J-POP concerts. Her favorite car is the Aston Martin Valkyrie, her favorite circuit is Yas Marina, and she enjoys J-POP by Yuuri, Kenshi Yonezu, and back number. Her five favorite songs appear in a shared playlist and recall choices. The first evening features a fictional Yuuri concert booking, with a reaction-time mini-game that assigns an adjacent pair or a single aisle seat and changes the follow-up dialogue. The measured time and seat assignment are saved with progress. Remembering Yunseo’s aisle-seat preference can unlock a later reply. The original route IDs and saved progress are retained by `hobby-rewrite.js`.

Character art is selected by scene, season, time and dialogue mood using `character-cg.js`. The supplied layered runtime uses a 2048×3072 transparent body for each outfit, a 640×500 face overlay registered at (750,360), and separate 3344×1882 backgrounds. Expressions change only the face layer; the backdrop remains stable. The main stage preserves the supplied proportions and fits the character behind the dialogue box, while remote voice calls use a smaller portrait. DM scenes place the conversation on the left and the full layered character on the right, with a compact portrait in the header on narrow mobile screens. Dedicated older scene artwork is retained as a fallback for locations not included in the new pack. V11 adds daytime and evening station platforms, an auditorium, a bookstore, a summer park, a rain-soaked street, a media clubroom, and a counseling room. Rain scenes use the illustrated wet street as a static background. Remote ticketing uses a study room backdrop and the F1 highlight scene shows Yas Marina at sunset. `dialogue-polish.js` revises character voices and continuity without altering save indices or route mechanics.

Story structure lives in `story-data.js` and `story-extra.js`; dialogue in `dialogue-rewrite.js`; memory choices in `choice-depth.js`; the full school year in `graduation-story.js` and `life-expansion.js`. `story-followups.js` adds six optional scenes whose choices can unlock dialogue later in the school year. School simulation lives in `school-system.js`. Illustrated scenes live in `scene-art.js` and `scene-art-extra.js`. The Status button shows progress, school records, and the memory album. The DM button opens previous in-game messages. AUTO advances dialogue and pauses at choices and menus. Run `node test-routes.mjs` and `node test-dm.mjs` to verify story branches, academic records, saves, and the status/album interface.

See `STORYLINE.md` for the complete spoiler-inclusive scene and trigger reference.
