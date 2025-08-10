"use strict";
//Khai bao cac type
//1.Sinh vien
const sv1 = {
    studentId: "sv01",
    name: "Hong Anh",
    email: "van@gmail.com",
    hasCompletes: true,
    finalScore: 60
};
const sv2 = {
    studentId: "sv01",
    name: "Viet Duc",
    email: "ducdamde@gmail.com",
    hasCompletes: true,
    finalScore: 60
};
//Tao data cua 1 khoa hoc
const course1 = {
    courseId: "sv01",
    title: "Lap trinh JS voi React.js",
    instructor: "",
    student: [sv1, sv2],
    isActive: true,
};
const courseManager = {
    schoolName: "PTIT",
    year: 2025,
    courses: [course1],
};
//Ham tra ve danh sach hoc vien da hoan thanh khoa hoc
function getCompletedStudents(course) {
    return course.student.filter((item) => item.hasComplete);
}
