class Book02{
    private id: number;
    private title: string;
    private author: string;
    private year: number;
    constructor(id: number, title: string, author: string, year: number){
        this.id = id;
        this.title = title;
        this.author = author;
        this.year = year;
    }
    public getInfo(): string{
        return `ID: ${this.id}, Tieu de: ${this.title}, tac gia: ${this.author}, Nam xuat ban: ${this.year}`
    }
    public getId(): number{
        return this.id;
    }
    public getTitle(): string{
        return this.title
    }
    public updateInfo(newTitle: string, newAuthor: string, newYear: number): void{
        this.title = newTitle;
        this.author = newAuthor;
        this.year = newYear;
    }
}
class Librarie {
    private books: Book02[] = []
    public addBook (book: Book02): void{
        this.books.push(book);
    }
    public viewBooks(): void{
        if(this.books.length === 0){
            console.log("Thu vien chua co sach");
        } else{
            console.log("Danh sach sach trong thu vien:");
            this.books.forEach((book, index) => {
                console.log(`${index + 1}, ten sach: ${book.getInfo()}`);
            });
        }
    }
    public editBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void{
        let foundBook = this.books.find(book => book.getId() === id)
        if (foundBook) {
            foundBook.updateInfo(newTitle, newAuthor, newYear);
            console.log(`Sach ID ${id} đa đuoc cap nhat.`);
        } else {
            console.log(`Khong tim thay sach voi ID ${id}.`);
        }
    }
    public searchBookByTitle(keyword: string): void{
        let foundBooks = this.books.filter(book => 
            book.getTitle().toLowerCase().includes(keyword.toLowerCase())
        )
        if (foundBooks.length > 0) {
            console.log(`Kết quả tìm kiếm cho từ khóa "${keyword}":`);
            foundBooks.forEach((book, index) => {
                console.log(`${index + 1}. ${book.getInfo()}`);
            });
        } else {
            console.log(`Không tìm thấy sách nào với từ khóa "${keyword}".`);
        }
    }
    public deleteBookById(id: number): void {
        const initialLength = this.books.length;
        this.books = this.books.filter(book => book.getId() !== id);
        if (this.books.length < initialLength) {
            console.log(`Đã xóa sách có ID = ${id}`);
        } else {
            console.log(`Không tìm thấy sách với ID = ${id}`);
        }
    }
    public updateBookById(id: number, newTitle: string, newAuthor: string, newYear: number): void {
        let foundBook = this.books.find(book => book.getId() === id);
        if (foundBook) {
            foundBook.updateInfo(newTitle, newAuthor, newYear);
            console.log(`Sách ID ${id} đã được cập nhật.`);
        } else {
            console.log(`Không tìm thấy sách với ID ${id}.`);
        }
    }
}
let books01 = new Book02(1,"Lap trinh JavaScript", "Nguyen Trong Vuong", 2016);
let books02 = new Book02(2,"Nhung mon an don gian tai nha", "Vu Hong Anh", 2022);
let books03 = new Book02(3,"Reacts.js co ban", "Bui Viet Duc", 2019);

let librarie = new Librarie();
librarie.addBook(books01);
librarie.addBook(books02);
librarie.addBook(books03);
librarie.viewBooks();
librarie.deleteBookById(2);
librarie.viewBooks();
librarie.updateBookById(3,"Reacts.js nang cao", "Bui Viet Duc", 2020);
librarie.viewBooks();