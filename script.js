class Bird {
    #age;
    constructor(name, age, color, canFly, height, weight, mood) {
        
        this.name = name;
        this.#age = age;
        this.color = color;
        this.canFly = canFly;
        this.height = height;
        this.weight = weight;
        this.mood = mood;
    }

    fly() {
        if (this.canFly) {
            console.log(`${this.name} is flying.`);
        } else {
            console.log(`${this.name} cannot fly.`);
        }
    }
}

class Parrot extends Bird {
    constructor(name, age, color, canFly, height, weight, mood, vocabulary) {
        super(name, age, color, canFly, height, weight, mood);
        this.vocabulary = vocabulary;
    }
}

class Penguin extends Bird {
    constructor(name, age, color, canFly, height, weight, mood, swimSpeed) {
        super(name, age, color, canFly, height, weight, mood);
        this.swimSpeed = swimSpeed;
    }

    swim() {
        console.log(`${this.name} is swimming at a speed of ${this.swimSpeed} km/h.`);
    }

    fly() {
        console.log(`${this.name} cannot fly, but can swim!`);
    }
}

class Eagle extends Bird {
    constructor(name, age, color, canFly, height, weight, mood, visionRange) {
        super(name, age, color, canFly, height, weight, mood);
        this.visionRange = visionRange;
    }

    hunt() {
        console.log(`${this.name} is hunting with a vision range of ${this.visionRange} km.`);
    }
}

const polly = new Parrot("Polly", 2, "green", true, 30, 1.5, "happy", ["hello", "bye"]);
const pingu = new Penguin("Pingu", 5, "black and white", false, 60, 15, "playful", 10);
const eddie = new Eagle("Eddie", 4, "brown", true, 70, 6, "focused", 5);

console.log(polly);
console.log(pingu);
console.log(eddie);

polly.fly();
pingu.fly();
pingu.swim();
eddie.hunt();
eddie.fly();