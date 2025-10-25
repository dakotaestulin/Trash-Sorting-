# Trash Sorter Game

## Overview
Trash Sorter is a fun and engaging game where players must sort different types of garbage that fall from the sky into their corresponding trash cans. The objective is to earn points by correctly placing the garbage in the right bins.

## Features
- Different types of garbage with unique properties.
- Multiple trash cans for sorting.
- Scoring system based on correct placements.
- Dynamic gameplay with falling garbage.
- User-friendly interface with a heads-up display (HUD).

## Project Structure
```
trash-sorter-game
├── public
│   └── index.html          # Main HTML document
├── src
│   ├── main.ts            # Main entry point for the TypeScript application
│   ├── game
│   │   ├── Game.ts        # Manages overall game state
│   │   ├── entities
│   │   │   ├── Garbage.ts  # Represents different types of garbage
│   │   │   ├── Bin.ts      # Represents trash cans
│   │   │   └── Player.ts   # Represents the player
│   │   ├── systems
│   │   │   ├── SpawnSystem.ts    # Responsible for spawning garbage
│   │   │   ├── PhysicsSystem.ts   # Handles movement and interactions
│   │   │   └── CollisionSystem.ts # Detects collisions and updates score
│   │   └── ui
│   │       ├── HUD.ts      # Manages the heads-up display
│   │       └── Scoreboard.ts # Manages the player's score display
│   ├── assets
│   │   ├── sprites         # Sprite images for garbage and bins
│   │   ├── audio           # Audio files for sound effects and music
│   │   └── fonts           # Font files used in the game
│   └── types
│       └── index.d.ts      # Type definitions for the game
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
└── vite.config.ts          # Vite configuration file
```

## Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd trash-sorter-game
   ```
3. Install the dependencies:
   ```
   npm install
   ```

## Running the Game
To start the game, run:
```
npm run dev
```
This will launch the game in your default web browser.

## Gameplay Instructions
- Use the mouse or keyboard to interact with the falling garbage.
- Sort the garbage into the correct bins to earn points.
- Keep an eye on the HUD for your score and game status.

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.