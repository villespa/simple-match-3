# Simple Match-3

A lightweight Match-3 puzzle game built with vanilla HTML, CSS, and JavaScript — no build tools or dependencies required.

## How to Play

1. Open `index.html` in a web browser.
2. Select a level from the menu (16 levels available).
3. Click a group of 3 or more adjacent tiles of the same color to clear them.
4. Reach the level's goal (either a target score or clearing a set number of specific colored tiles) before you run out of moves.

## Features

- 16 levels with increasing difficulty across three board sizes (6x6, 8x10, 10x12)
- Two objective types per level: score-based and tile-collection-based
- Automatic board shuffle when no valid moves remain
- Gravity and refill logic after clearing tiles

## Project Structure

- `index.html` — page structure and level selection menu
- `scripts.js` — game logic (board generation, matching, scoring, level configuration)
- `styles.css` — styling for the board and UI

## Running Locally

No build step needed — just open `index.html` directly in a browser, or serve the folder with any static file server.
