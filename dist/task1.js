"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Animal {
    name;
    species;
    constructor(name, species) {
        this.name = name;
        this.species = species;
    }
    sound() {
        console.log("The animal makes a sound");
    }
}
class Dog extends Animal {
    breed;
    constructor(name, species, breed) {
        super(name, species);
        this.breed = breed;
    }
    sound() {
        console.log("The dog barks");
    }
}
const animal1 = new Animal("Milo", "Cat");
animal1.sound();
const dog1 = new Dog("Buddy", "Dog", "Golden Retriever");
dog1.sound();
console.log(dog1.breed);
//# sourceMappingURL=task1.js.map