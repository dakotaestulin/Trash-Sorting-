class Game {
    private score: number;
    private isRunning: boolean;

    constructor() {
        this.score = 0;
        this.isRunning = false;
    }

    public start(): void {
        this.isRunning = true;
        this.gameLoop();
    }

    private gameLoop(): void {
        if (this.isRunning) {
            this.update();
            this.render();
            requestAnimationFrame(() => this.gameLoop());
        }
    }

    private update(): void {
        // Update game state, spawn garbage, check collisions, etc.
    }

    private render(): void {
        // Render the game state to the screen.
    }

    public stop(): void {
        this.isRunning = false;
    }

    public addScore(points: number): void {
        this.score += points;
    }

    public getScore(): number {
        return this.score;
    }
}

export default Game;