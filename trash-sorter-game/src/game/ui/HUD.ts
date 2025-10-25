export class HUD {
    private score: number;
    private gameStatus: string;

    constructor() {
        this.score = 0;
        this.gameStatus = "Playing";
    }

    public updateScore(points: number): void {
        this.score += points;
        this.render();
    }

    public setGameStatus(status: string): void {
        this.gameStatus = status;
        this.render();
    }

    private render(): void {
        // Code to update the HUD display with the current score and game status
        console.log(`Score: ${this.score} | Status: ${this.gameStatus}`);
    }
}