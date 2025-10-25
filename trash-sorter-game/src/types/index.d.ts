interface Garbage {
    type: string;
    position: { x: number; y: number };
}

interface Bin {
    type: string;
    position: { x: number; y: number };
    checkPlacement(garbage: Garbage): boolean;
}

interface Player {
    score: number;
    interactWithGarbage(garbage: Garbage): void;
    placeGarbageInBin(bin: Bin, garbage: Garbage): void;
}

interface Game {
    start(): void;
    update(): void;
    render(): void;
}

interface SpawnSystem {
    spawnGarbage(): Garbage;
}

interface PhysicsSystem {
    updatePositions(): void;
}

interface CollisionSystem {
    checkCollisions(): void;
}

interface HUD {
    updateScore(score: number): void;
    displayStatus(message: string): void;
}

interface Scoreboard {
    updateScore(score: number): void;
}