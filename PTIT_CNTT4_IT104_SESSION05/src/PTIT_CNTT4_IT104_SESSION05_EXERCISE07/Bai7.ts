class Books{
    private id: number;
    private title: string;
    private author: string;
    constructor(id: number, title: string, author: string){
        this.id = id;
        this.title = title;
        this.author = author;
    }
    public getInfo(): string{
        return `ID: ${this.id}, Tieu de: ${this.title}, tac gia: ${this.author}`
    }
    public getId(): number{
        return this.id;
    }
    public updateInfo(newTitle: string, newAuthor: string): void{
        this.title = newTitle;
        this.author = newAuthor;
    }
}
class Librarys {
    private book: Books[] = []
    public addBook (book: Books): void{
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
    public editBookById(id: number, newTitle: string, newAuthor: string): void{
        let foundBook = this.book.find(book => book.getId() === id)
        if (foundBook) {
            foundBook.updateInfo(newTitle, newAuthor);
            console.log(`Sach ID ${id} đa đuoc cap nhat.`);
        } else {
            console.log(`Khong tim thay sach voi ID ${id}.`);
        }
    }
}
let books1 = new Books(1,"Lap trinh JavaScript", "Nguyen Trong Vuong");
let books2 = new Books(2,"Nhung mon an don gian tai nha", "Vu Hong Anh");
let books3 = new Books(3,"Reacts.js co ban", "Bui Viet Duc");

let librarys = new Librarys();
librarys.addBook(books1);
librarys.addBook(books2);
librarys.addBook(books3);
librarys.viewBooks();