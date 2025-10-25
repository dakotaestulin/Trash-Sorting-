export class Garbage {
    type: string;
    position: { x: number; y: number };

    constructor(type: string, position: { x: number; y: number }) {
        this.type = type;
        this.position = position;
    }

    fall(speed: number) {
        this.position.y += speed;
    }
}