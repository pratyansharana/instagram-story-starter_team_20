# Instagram Starter — Modular Vanilla JavaScript

This version reorganizes the existing project into ES modules without introducing a framework.

## Run
Open this folder in VS Code and use the Live Server extension. ES modules should be served over HTTP; do not open `index.html` directly with `file://`.

## Structure
- `src/data/users.js` — existing user/story/profile data
- `src/features/stories/storyController.js` — story rendering and viewer interactions
- `src/features/profile/profileRenderer.js` — feed profile rendering
- `src/features/messages/messageController.js` — message list and message overlay interactions
- `src/css/main.css` — original stylesheet, kept intact for this first migration pass
- `src/app.js` — application entry point

## Intentional challenge states
CP-01 through CP-06 are intentionally preserved in the story module. Do not fix them during the architecture migration. The comments identify the preserved challenge locations.

## Migration note
The original HTML layout, CSS, user data, and image assets are retained. This is a structural migration, not a feature redesign.
