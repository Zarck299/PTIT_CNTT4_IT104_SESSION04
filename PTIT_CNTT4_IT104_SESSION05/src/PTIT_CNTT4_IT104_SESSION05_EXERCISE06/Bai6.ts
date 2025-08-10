class Book {
    private title: string;
    private author: string;
    constructor(title: string, author: string){
        this.title = title;
        this.author = author;
    }
    public getInfo(): string{
        return `Tieu de: ${this.title}, tac gia: ${this.author}`
    }
}
class Library {
    private book: Book[] = []
    public addBook (book: Book): void{
        this.book.push(book);
    }
    public viewBooks(): void{
        if(this.book.length === 0){
            console.log("Thu vien chua co sach");
        } else{
            console.log("Danh sach sach trong thu vien:");
            this.book.forEach((book, index) => {
                console.log(`${index + 1}, ten sach: ${book.getInfo()}`);
            });
        }
    }
}
let book1 = new Book("Lap trinh JavaScript", "Nguyen Trong Vuong");
let book2 = new Book("Nhung mon an don gian tai nha", "Vu Hong Anh");
let book3 = new Book("Reacts.js co ban", "Bui Viet Duc");

let library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.viewBooks();