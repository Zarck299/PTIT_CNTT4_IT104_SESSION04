class Animal {
  public name: string;
  protected age: number;
  public species: string;
  constructor(name: string, age: number, species: string) {
    this.name = name;
    this.age = age;
    this.species = species;
  }
  speak(): void {
    console.log(`Am thah cua con vat: ${this.name}`);
  }
  //Phuong thuc cap nhat name
  setName(new_name: string): void {
    this.name = new_name;
  }
}

//Khoi tao lop cho
class Dog extends Animal {
  public breed: string;

  constructor(name: string, age: number, species: string, breed: string) {
    super(name, age, species);
    this.breed = breed;
  }

  speak(): void {
    console.log("Âm thanh: Woof!");
  }
}

class Cat extends Animal {
  public breed: string;

  constructor(name: string, age: number, species: string, breed: string) {
    super(name, age, species);
    this.breed = breed;
  }

  speak(): void {
    console.log("Âm thanh: Meow!");
  }
  getInfo(): string{
    return `Ten: ${this.name}, tuoi: ${this.age}, loai: ${this.species}`
  }
}

class Rabbit extends Animal {
  public breed: string;

  constructor(name: string, age: number, species: string, breed: string) {
    super(name, age, species);
    this.breed = breed;
  }

  speak(): void {
    console.log("Âm thanh: Squeak!");
  }
}

// Test
let meomeo = new Cat("Mèo", 12, "Mèo nhà", "Anh lông ngắn");
meomeo.setName("meomeo1");
console.log(meomeo.getInfo())