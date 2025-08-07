"use strict";
function processInput(input) {
    if (typeof input === "string") {
        if (/^\d+$/.test(input)) {
            const num = parseInt(input);
            console.log(num ** 2);
        }
        else {
            const letterCount = (input.match(/[a-zA-Z]/g) || []).length;
            console.log(`${letterCount} ki tu chu cai`);
        }
    }
    else if (typeof input === "number") {
        if (input < 2) {
            console.log(`Day khong phai la so nguyen to`);
            return;
        }
        for (let i = 2; i <= Math.sqrt(input); i++) {
            if (input % i === 0) {
                console.log(`Day khong phai la so nguyen to`);
                return;
            }
        }
        console.log(`Day la so nguyen to`);
    }
    else if (typeof input === "boolean") {
        if (input) {
            console.log("Gia tri la true - Tien hanh xu li");
        }
        else {
            console.log("Gia tri la false - dung xu li");
        }
    }
}
processInput("123");
processInput("abc123!");
processInput(2);
processInput(22);
processInput(true);
processInput(false);
