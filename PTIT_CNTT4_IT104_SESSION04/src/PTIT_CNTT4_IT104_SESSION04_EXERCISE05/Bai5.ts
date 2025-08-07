type Person={
    name: string;
    age: number;
};
type Employee={
    employeeId: number;
    department: string;
}
type staffMember = Person&Employee;
function printfStaffInfo(staff:staffMember):void {
    console.log(`Nhan vien: ${staff.name}, tuoi: ${staff.age}, Id nhan vien: ${staff.employeeId}, Phong: ${staff.department}`);
}
const staff1: staffMember = {
    name: "Vu Hong Anh",
    age: 20,
    employeeId: 7,
    department: "Ke toan"
}
printfStaffInfo(staff1);