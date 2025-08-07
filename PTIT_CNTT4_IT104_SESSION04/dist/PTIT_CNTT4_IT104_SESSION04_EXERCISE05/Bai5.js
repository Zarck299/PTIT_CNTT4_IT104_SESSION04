"use strict";
function printfStaffInfo(staff) {
    console.log(`Nhan vien: ${staff.name}, tuoi: ${staff.age}, Id nhan vien: ${staff.employeeId}, Phong: ${staff.department}`);
}
const staff1 = {
    name: "Vu Hong Anh",
    age: 20,
    employeeId: 7,
    department: "Ke toan"
};
printfStaffInfo(staff1);
