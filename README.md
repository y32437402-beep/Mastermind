# Mastermind — Color Code Puzzle

A browser-based implementation of a Mastermind-style color guessing game. The player tries to match a hidden sequence of four colors.

## Project motivation
This project was built to practice JavaScript logic through a small game involving random values, user input, arrays, loops, and conditional comparisons.

## Problem and approach
The game turns a code-breaking puzzle into an interactive browser experience. A hidden sequence is generated at the start, and the player's selections are checked against it.

## Features
- Random four-color secret sequence
- Interactive color selection
- Guess checking
- Visual feedback for matching positions
- Win notification
- Victory sound

## Game algorithm
1. The game selects four colors randomly from a predefined color list.
2. The player changes the color of each guess slot.
3. When the guess is checked, each selected position is compared with the corresponding secret position.
4. Matching positions are revealed in the result row.
5. If every position matches, the game announces the win.

The current implementation compares each position independently; it does not implement all duplicate-color feedback rules found in some Mastermind variants.

## Development challenges
- Generating a random secret sequence
- Cycling through available colors
- Comparing player selections with the secret sequence
- Updating the visual result in the page
- Triggering sound and win feedback

## Technology stack
HTML, CSS, vanilla JavaScript, and the browser Audio API.

## Skills demonstrated
Arrays, loops, random number generation, conditionals, DOM updates, event listeners, and simple game logic.

## Run locally
Open index.html in a modern browser. Keep the JavaScript, CSS, and audio asset in their expected relative locations.

## Links
- GitHub: https://github.com/y32437402-beep/Mastermind
- Live demo: not confirmed.