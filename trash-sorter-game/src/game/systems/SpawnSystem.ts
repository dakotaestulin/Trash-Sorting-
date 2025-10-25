export class SpawnSystem {
    private garbageTypes: string[] = ['Plastic', 'Paper', 'Metal', 'Organic'];
    private spawnInterval: number = 2000; // milliseconds
    private lastSpawnTime: number = 0;

    constructor(private game: any) {}

    update(currentTime: number) {
        if (currentTime - this.lastSpawnTime > this.spawnInterval) {
            this.spawnGarbage();
            this.lastSpawnTime = currentTime;
        }
    }

    private spawnGarbage() {
        const type = this.garbageTypes[Math.floor(Math.random() * this.garbageTypes.length)];
        const position = this.getRandomPosition();
        const garbage = new this.game.entities.Garbage(type, position);
        this.game.addEntity(garbage);
    }

    private getRandomPosition() {
        const x = Math.random() * this.game.width; // Assuming game has a width property
        return { x, y: 0 }; // Spawn at the top of the screen
    }
}