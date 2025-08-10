"use strict";
class Student {
    constructor(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    getInfo() {
        return `Id: ${this.id}, Tuoi: ${this.age}, Email: ${this.email}`;
    }
}
let students = [];
students.push(new Student(1, 20, "sv1@example.com"));
students.push(new Student(2, 21, "sv2@example.com"));
students.push(new Student(3, 19, "sv3@example.com"));
console.log("Danh sach sinh vien:");
students.forEach(student => {
    console.log(student.getInfo());
});
