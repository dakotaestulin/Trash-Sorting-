// src/main.ts

import { Game } from './game/Game';

const game = new Game();
game.start();

function gameLoop() {
    game.update();
    game.render();
    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);