"use strict";
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }
    getWidth() {
        return this.width;
    }
    setWidth(width) {
        if (width > 0) {
            this.width = width;
        }
        else {
            console.log("Chieu rong phai lon hon 0!");
        }
    }
    getHeight() {
        return this.height;
    }
    setHeight(height) {
        if (height > 0) {
            this.height = height;
        }
        else {
            console.log("Chieu dai phai lon hon 0!");
        }
    }
    getArea() {
        return this.width * this.height;
    }
    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}
let rect = new Rectangle(5, 10);
console.log("Chieu rong:", rect.getWidth());
console.log("Chieu dai:", rect.getHeight());
console.log("Chu vi:", rect.getPerimeter());
console.log("Dien tich:", rect.getArea());
rect.setWidth(8);
rect.setHeight(12);
console.log("Sau khi cap nhat:");
console.log("Chieu rong:", rect.getWidth());
console.log("Chieu dai:", rect.getHeight());
console.log("Chu vi:", rect.getPerimeter());
console.log("Dien tich:", rect.getArea());
