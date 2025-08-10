class Book2{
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
    public getTitle(): string{
        return this.title
    }
    public updateInfo(newTitle: string, newAuthor: string): void{
        this.title = newTitle;
        this.author = newAuthor;
    }
}
class Libraries {
    private books: Book2[] = []
    public addBook (book: Book2): void{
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
    public editBookById(id: number, newTitle: string, newAuthor: string): void{
        let foundBook = this.books.find(book => book.getId() === id)
        if (foundBook) {
            foundBook.updateInfo(newTitle, newAuthor);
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
}
let book01 = new Book2(1,"Lap trinh JavaScript", "Nguyen Trong Vuong");
let book02 = new Book2(2,"Nhung mon an don gian tai nha", "Vu Hong Anh");
let book03 = new Book2(3,"Reacts.js co ban", "Bui Viet Duc");

let libraries = new Libraries();
libraries.addBook(book01);
libraries.addBook(book02);
libraries.addBook(book03);
libraries.viewBooks();