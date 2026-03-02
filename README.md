# Ninja Game

A 2D web-based platformer game built with JavaScript, HTML5 Canvas, and a custom game engine called "Otter" (integrated with Tiled maps). 

Players control a Ninja character who must collect diamonds, avoid deadly spikes, and defeat enemies to progress through multiple challenging levels.

## Features

- **Custom JavaScript Engine:** Built using the Otter game engine for rendering, physics, and sensing.
- **Tiled Map Integration:** Levels are designed using the Tiled Map Editor (`.tmx`).
- **Powerups System:** Collecting diamonds grants special abilities:
  - 1st Diamond: Speed Boost
  - 2nd Diamond: Jump Boost
  - 3rd Diamond: Level Completion Key
- **Combat Mechanics:** The Ninja can shoot projectiles to defeat enemies. Enemies also fire back!
- **Dynamic Obstacles:** Health system with damage from spikes and enemy projectiles.

## How to Play

1. Clone the repository or download the source code.
2. No build steps or installations are required (it is pure static HTML/JS).
3. Open `index.html` in your modern web browser.
4. Click **Maps** to select a level (optional).
5. Click **Setup game #** to initialize the game world and load the characters.
6. Click **START** to begin playing.

## Controls

- **Left Arrow** (`←`): Move Ninja left
- **Right Arrow** (`→`): Move Ninja right
- **Up Arrow** (`↑`): Jump
- **`D` Key**: Shoot projectiles

## Project Structure

- `index.html`: The main entry point for the game.
- `jsKod/`: Contains the core game logic, character classes, and level setup scripts.
- `otter/`: The core Otter game engine library files.
- `slike/`: Image assets and spritesheets used in the game.
- `maps/`: Contains Tiled map assets and graphics.
- `mapa.js` / `mapa2.js`: Exported map data for the levels.

## License

This project is open-source and available under the [MIT License](LICENSE).
