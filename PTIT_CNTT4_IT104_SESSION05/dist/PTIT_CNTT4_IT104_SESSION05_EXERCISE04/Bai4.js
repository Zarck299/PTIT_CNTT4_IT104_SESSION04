"use strict";
class Vehicles {
    constructor(id, name, year, company) {
        this.name = name;
        this.id = id;
        this.year = year;
        this.company = company;
    }
    printfInfo() {
        console.log(`Id: ${this.company}`);
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this.company}`);
        console.log(`Year: ${this.year}`);
    }
}
let Vehicle1 = new Vehicles(1, "Carmy", 2006, "Toyota");
Vehicle1.printfInfo();
Vehicle1.name = "Toyota Corolla";
console.log("\Sau khi thay doi ten:");
Vehicle1.printfInfo();
