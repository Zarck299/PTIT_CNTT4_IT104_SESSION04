//Khai bao cac type
//1.Sinh vien

type Student1 = {
    readonly studentId: string,
    name: string,
    email: string,
    hasCompletes: boolean,
    finalScore?: number,
}
//2.Khoa hoc
type Course={
    courseId: string,
    title: string,
    instructor: string,
    student: Student1[],
    isActive: boolean
}
//3.Quan li khoa hoc
type courseManage={
    schoolName: string,
    year: number,
    courses: Course[]
}
const sv1: Student1= {
    studentId: "sv01",
    name: "Hong Anh",
    email: "van@gmail.com",
    hasCompletes: true,
    finalScore: 60
}
const sv2: Student1= {
    studentId: "sv01",
    name: "Viet Duc",
    email: "ducdamde@gmail.com",
    hasCompletes: true,
    finalScore: 60
}
//Tao data cua 1 khoa hoc
const course1: Course= {
    courseId: "sv01",
    title: "Lap trinh JS voi React.js",
    instructor: "",
    student:[sv1, sv2],
    isActive: true,
}
const courseManager: courseManage={
    schoolName: "PTIT",
    year: 2025,
    courses: [course1],
}
//Ham tra ve danh sach hoc vien da hoan thanh khoa hoc
// function getCompletedStudents(course: Course): Student[] {
//     return course.student.filter((item:Student) => item.hasComplete)
// }