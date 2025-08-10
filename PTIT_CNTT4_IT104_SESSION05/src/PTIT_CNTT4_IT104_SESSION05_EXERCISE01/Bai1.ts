class Vehicle{
    private name: string;
    private year: number;
    private company: string;
    constructor(name: string, year: number, company: string){
        this.name = name;
        this.year = year;
        this.company = company;
    }
    public getInfo(): string{
        return `Ten: ${this.name}, Nam san xuat: ${this.year}, Cong ti san xuat: ${this.company}`
    }
}
let Vehicle01 = new Vehicle ("Carmy", 2006, "Toyota");
let Vehicle02 = new Vehicle ("Civic", 2022, "Honda");
console.log(Vehicle01.getInfo());
console.log(Vehicle02.getInfo());