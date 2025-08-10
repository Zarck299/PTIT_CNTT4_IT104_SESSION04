class Vehicles{
    public name: string;
    protected year: number;
    private company: string;
    public readonly id: number;
    constructor(id: number,name: string, year: number, company: string){
        this.name = name;
        this.id = id;
        this.year = year;
        this.company = company;
    }
    public printfInfo(): void{
        console.log(`Id: ${this.company}`);
        console.log(`Name: ${this.name}`);
        console.log(`Company: ${this.company}`);
        console.log(`Year: ${this.year}`);
    }
}
let Vehicle1 = new Vehicles (1,"Carmy", 2006, "Toyota");
Vehicle1.printfInfo();
Vehicle1.name ="Toyota Corolla";
console.log("\Sau khi thay doi ten:");
Vehicle1.printfInfo();