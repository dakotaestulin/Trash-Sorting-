class Bin {
    type: string;
    position: { x: number; y: number };

    constructor(type: string, position: { x: number; y: number }) {
        this.type = type;
        this.position = position;
    }

    checkPlacement(garbageType: string): boolean {
        return this.type === garbageType;
    }
}