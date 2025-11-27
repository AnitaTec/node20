class Vehicle {
  make: string;
  model: string;

  constructor(make: string, model: string) {
    this.make = make;
    this.model = model;
  }
}

class Motorcycle extends Vehicle {
  type: string;

  constructor(make: string, model: string, type: string) {
    super(make, model);
    this.type = type;
  }
}

const bike1 = new Motorcycle("Honda", "CBR500R", "Sport");
console.log(bike1.make);
console.log(bike1.model);
console.log(bike1.type);
