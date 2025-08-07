"use strict";
let studentListScores = [8.5, 7.2, 9.0, 6.8, 7.5, 8.0, 6.9, 9.2, 7.8, 8.3];
const total = studentListScores.reduce((sum, score) => sum + score, 0);
const avgScore = total / studentListScores.length;
console.log(`Diem trung binh cua 10 sinh vien: ${avgScore}`);
