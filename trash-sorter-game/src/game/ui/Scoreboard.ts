export class Scoreboard {
    private score: number;

    constructor() {
        this.score = 0;
    }

    public getScore(): number {
        return this.score;
    }

    public increaseScore(points: number): void {
        this.score += points;
        this.updateDisplay();
    }

    private updateDisplay(): void {
        // Logic to update the scoreboard display in the UI
        console.log(`Score: ${this.score}`);
    }
}