class Player {
    constructor() {
        this.position = { x: 0, y: 0 };
    }

    move(dx, dy) {
        this.position.x += dx;
        this.position.y += dy;
    }

    jump() {
        // Implement jump logic here
    }
}

export default Player;