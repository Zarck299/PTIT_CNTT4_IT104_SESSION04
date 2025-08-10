"use strict";
class Vehicle {
    constructor(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    getInfo() {
        return `Ten: ${this.name}, Nam san xuat: ${this.year}, Cong ti san xuat: ${this.company}`;
    }
}
let Vehicle01 = new Vehicle("Carmy", 2006, "Toyota");
let Vehicle02 = new Vehicle("Civic", 2022, "Honda");
console.log(Vehicle01.getInfo());
console.log(Vehicle02.getInfo());
