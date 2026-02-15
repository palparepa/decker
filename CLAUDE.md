# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Decker is a JavaScript recreation of the 2001 cyberpunk hacking game by Shawn Overcash, remade in JS by Palparepa (2018). It's a single-page web app with zero external dependencies — pure vanilla JavaScript, no frameworks, no build tools, no package manager.

## Development

**To run locally:** Open `index.html` in a browser. There is no build step, no dev server, no tests, and no linter.

**Deployment:** The app is `index.html` loading `all.css` and 63 individual JS files from the `js/` directory. There is no bundling step.

## Architecture

Game code is split across 63 JS files in the `js/` directory, loaded via `<script>` tags in `index.html` in dependency order. The CSS is in `all.css` (389 lines).

### File Organization

```
js/
├── core/          # Foundation utilities and constants
│   ├── preload.js, random.js, basics.js, const.js, globals.js
├── ui/            # Reusable UI components
│   ├── tableList.js, config.js, popup.js, tooltip.js, HTMLbuilder.js
├── game/          # Game objects and logic
│   ├── DSfile.js, program.js, character.js, contract.js, shopitem.js
│   ├── system.js, area.js, node.js, ice.js
│   ├── source.js, sound.js, buffer.js
│   ├── gamefile.js, game.js, game_actions.js
├── matrix/        # Matrix HUD components
│   ├── matrix_activebar.js, matrix_alarm.js, matrix_button.js, ...
│   └── matrixView.js
├── popup/         # All popup dialogs (26 files)
│   ├── popup_alert.js, popup_confirm.js, popup_blocker.js, ...
│   └── popup_matrix.js
└── main.js        # Entry point and event listeners
```

### Key Modules

| Directory | Key Contents |
|---|---|
| `js/core/` | Core utilities, seedable PRNG, constants, global state |
| `js/ui/` | UI system — sortable tables, modal dialogs, settings, DOM helpers |
| `js/game/` | Game objects, world generation, ICE AI, save/load, audio, player commands |
| `js/matrix/` | Matrix HUD components (action bar, alarm, health, messages, targeting) |
| `js/popup/` | UI dialogs (character sheet, deck, shop, contracts, matrix view, etc.) |
| `js/main.js` | Entry point and event listeners |

### Key Globals and Patterns

- `g_pChar` — the player Character instance (central game state)
- `Config` — user settings object
- `Popup` — modal dialog manager
- Uses constructor functions with `.prototype` methods (not ES6 classes)
- Direct `onclick` handlers in generated HTML
- Custom `BufferReader`/`BufferWriter` for save data serialization
- Save/load maintains compatibility with the original 2001 game's format

### Assets

- `img/` — 32 PNGs (sprites, UI elements, map nodes)
- `snd/` — 50 OGG sound effects
- `imgHelp/` — 85 images for the in-game help system (`help.html`)
