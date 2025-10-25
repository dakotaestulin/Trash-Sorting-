class Player {
    score: number;

    constructor() {
        this.score = 0;
    }

    increaseScore(points: number) {
        this.score += points;
    }

    resetScore() {
        this.score = 0;
    }

    interactWithGarbage(garbage: any) {
        // Logic for interacting with garbage
    }

    placeInBin(bin: any) {
        // Logic for placing garbage in the bin
    }
}

export default Player;