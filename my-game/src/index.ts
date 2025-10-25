import { Game } from './game';

const canvas = document.getElementById('gameCanvas') as HTMLCanvasElement;
const context = canvas.getContext('2d');

const game = new Game(context);

function gameLoop() {
    game.update();
    game.render();
    requestAnimationFrame(gameLoop);
}

game.start();
gameLoop();