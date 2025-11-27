"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Vehicle {
    make;
    model;
    constructor(make, model) {
        this.make = make;
        this.model = model;
    }
}
class Motorcycle extends Vehicle {
    type;
    constructor(make, model, type) {
        super(make, model);
        this.type = type;
    }
}
const bike1 = new Motorcycle("Honda", "CBR500R", "Sport");
console.log(bike1.make);
console.log(bike1.model);
console.log(bike1.type);
//# sourceMappingURL=task3.js.map