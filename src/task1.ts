class Animal {
  name: string;
  species: string;

  constructor(name: string, species: string) {
    this.name = name;
    this.species = species;
  }

  sound(): void {
    console.log("The animal makes a sound");
  }
}

class Dog extends Animal {
  breed: string;

  constructor(name: string, species: string, breed: string) {
    super(name, species);
    this.breed = breed;
  }

  sound(): void {
    console.log("The dog barks");
  }
}

const animal1 = new Animal("Milo", "Cat");
animal1.sound();

const dog1 = new Dog("Buddy", "Dog", "Golden Retriever");
dog1.sound();
console.log(dog1.breed);
