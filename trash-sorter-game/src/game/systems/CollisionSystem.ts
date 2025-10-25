export class CollisionSystem {
    private bins: Bin[];
    private garbage: Garbage[];
    private score: number;

    constructor(bins: Bin[], garbage: Garbage[]) {
        this.bins = bins;
        this.garbage = garbage;
        this.score = 0;
    }

    public checkCollisions(): void {
        this.garbage.forEach((garbageItem) => {
            this.bins.forEach((bin) => {
                if (this.isColliding(garbageItem, bin)) {
                    this.handleCollision(garbageItem, bin);
                }
            });
        });
    }

    private isColliding(garbageItem: Garbage, bin: Bin): boolean {
        // Simple AABB collision detection
        return (
            garbageItem.position.x < bin.position.x + bin.width &&
            garbageItem.position.x + garbageItem.width > bin.position.x &&
            garbageItem.position.y < bin.position.y + bin.height &&
            garbageItem.position.y + garbageItem.height > bin.position.y
        );
    }

    private handleCollision(garbageItem: Garbage, bin: Bin): void {
        if (garbageItem.type === bin.type) {
            this.score += 10; // Increment score for correct placement
            this.removeGarbage(garbageItem);
        } else {
            this.score -= 5; // Decrement score for incorrect placement
        }
    }

    private removeGarbage(garbageItem: Garbage): void {
        const index = this.garbage.indexOf(garbageItem);
        if (index > -1) {
            this.garbage.splice(index, 1); // Remove garbage from the array
        }
    }

    public getScore(): number {
        return this.score;
    }
}