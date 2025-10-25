export class PhysicsSystem {
    private gravity: number;
    private garbageFallingSpeed: number;

    constructor() {
        this.gravity = 9.81; // Gravity constant
        this.garbageFallingSpeed = 0; // Initial speed
    }

    public update(garbage: any[], deltaTime: number): void {
        for (const item of garbage) {
            this.applyGravity(item, deltaTime);
        }
    }

    private applyGravity(item: any, deltaTime: number): void {
        this.garbageFallingSpeed += this.gravity * deltaTime;
        item.position.y += this.garbageFallingSpeed * deltaTime;

        // Reset speed if the item hits the ground
        if (item.position.y >= window.innerHeight) {
            item.position.y = window.innerHeight;
            this.garbageFallingSpeed = 0; // Reset speed
        }
    }
}