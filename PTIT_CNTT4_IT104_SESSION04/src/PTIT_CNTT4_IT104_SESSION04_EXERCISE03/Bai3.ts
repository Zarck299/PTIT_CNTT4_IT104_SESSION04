type Student={
    name: string,
    age: number,
    email: string,
}
function introduceStudent(student: Student):void {
    console.log(`Ten: ${student.name} - Tuoi: ${student.age} - Email: ${student.email}`);
}
const student1 = {
    name: `Vu Hong Anh`,
    age: 20,
    email: `honganhzarck@gmail.com`
}
introduceStudent(student1);