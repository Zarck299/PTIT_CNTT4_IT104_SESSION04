class Rectangle {
    private width: number;
    private height: number;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }
    public getWidth(): number {
        return this.width;
    }

    public setWidth(width: number): void {
        if (width > 0) {
            this.width = width;
        } else {
            console.log("Chieu rong phai lon hon 0!");
        }
    }
    public getHeight(): number {
        return this.height;
    }

    public setHeight(height: number): void {
        if (height > 0) {
            this.height = height;
        } else {
            console.log("Chieu dai phai lon hon 0!");
        }
    }
    public getArea(): number {
        return this.width * this.height;
    }
    public getPerimeter(): number {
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
