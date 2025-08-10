class Student {
    private id: number;
    private age: number;
    private email: string;
    constructor(id: number, age: number, email: string) {
        this.id = id;
        this.age =age;
        this.email = email;
    }
    public getInfo(): string{
        return `Id: ${this.id}, Tuoi: ${this.age}, Email: ${this.email}`
    }
}
let students: Student[] = [];
students.push(new Student(1, 20, "sv1@example.com"));
students.push(new Student(2, 21, "sv2@example.com"));
students.push(new Student(3, 19, "sv3@example.com"));
console.log("Danh sach sinh vien:");
students.forEach(student => {
    console.log(student.getInfo());
}
)
