"use strict";
class Book2 {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getInfo() {
        return `ID: ${this.id}, Tieu de: ${this.title}, tac gia: ${this.author}`;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    updateInfo(newTitle, newAuthor) {
        this.title = newTitle;
        this.author = newAuthor;
    }
}
class Libraries {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        if (this.books.length === 0) {
            console.log("Thu vien chua co sach");
        }
        else {
            console.log("Danh sach sach trong thu vien:");
            this.books.forEach((book, index) => {
                console.log(`${index + 1}, ten sach: ${book.getInfo()}`);
            });
        }
    }
    editBookById(id, newTitle, newAuthor) {
        let foundBook = this.books.find(book => book.getId() === id);
        if (foundBook) {
            foundBook.updateInfo(newTitle, newAuthor);
            console.log(`Sach ID ${id} đa đuoc cap nhat.`);
        }
        else {
            console.log(`Khong tim thay sach voi ID ${id}.`);
        }
    }
    searchBookByTitle(keyword) {
        let foundBooks = this.books.filter(book => book.getTitle().toLowerCase().includes(keyword.toLowerCase()));
        if (foundBooks.length > 0) {
            console.log(`Kết quả tìm kiếm cho từ khóa "${keyword}":`);
            foundBooks.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getInfo()}`);
            });
        }
        else {
            console.log(`Không tìm thấy sách nào với từ khóa "${keyword}".`);
        }
    }
}
let book01 = new Book2(1, "Lap trinh JavaScript", "Nguyen Trong Vuong");
let book02 = new Book2(2, "Nhung mon an don gian tai nha", "Vu Hong Anh");
let book03 = new Book2(3, "Reacts.js co ban", "Bui Viet Duc");
let libraries = new Libraries();
libraries.addBook(book01);
libraries.addBook(book02);
libraries.addBook(book03);
libraries.viewBooks();
