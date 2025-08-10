"use strict";
class Animal {
    constructor(name, age, species) {
        this.name = name;
        this.age = age;
        this.species = species;
    }
    speak() {
        console.log(`Am thah cua con vat: ${this.name}`);
    }
    //Phuong thuc cap nhat name
    setName(new_name) {
        this.name = new_name;
    }
}
//Khoi tao lop cho
class Dog extends Animal {
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speak() {
        console.log("Âm thanh: Woof!");
    }
}
class Cat extends Animal {
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speak() {
        console.log("Âm thanh: Meow!");
    }
    getInfo() {
        return `Ten: ${this.name}, tuoi: ${this.age}, loai: ${this.species}`;
    }
}
class Rabbit extends Animal {
    constructor(name, age, species, breed) {
        super(name, age, species);
        this.breed = breed;
    }
    speak() {
        console.log("Âm thanh: Squeak!");
    }
}
// Test
let meomeo = new Cat("Mèo", 12, "Mèo nhà", "Anh lông ngắn");
meomeo.setName("meomeo1");
console.log(meomeo.getInfo());
