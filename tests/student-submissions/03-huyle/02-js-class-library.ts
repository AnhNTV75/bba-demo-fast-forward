class Book {
    title: string;
    author: string;


    constructor(title: string, author: string) {
        this.title = title;
        this.author = author;

    }
}

class Library {
    name: string;
    location: string;
    books: Book[];

    constructor(name: string, location: string) {
        this.name = name;
        this.location = location;
        this.books = [];
    }

    // Thêm sách vào thư viện
    addBook(b: Book): void {
        this.books.push(b);
    }
    // Tìm sách theo tiêu đề
    findBook(title1: string) {

        const find = this.books.find(num => num.title.toLowerCase().includes(title1.toLowerCase()));

        if (find) {
            console.log("Đã tìm thấy sách");
        }
        else {
            console.log("Không tìm thấy sách với tiêu đề như vậy");
        }

        return find;

    }
    // Hiển thị hết thông tin 
    displayAll() {
        console.log("Thông tin thư viện \n");
        console.log(`${this.name}\n`);
        console.log(`${this.location}\n`)
        
        this.books.forEach(i=>{

            console.log(`Tiêu đề: ${i.title}\n`);
            console.log(`Tác giả:  ${i.author}\n`);

        });

    }

}

const book1 = new Book("Dế Mèn Phưu Lưu Ký", "Tô Hoài",);
const book2 = new Book("Kính Vạn Hoa", "Nguyễn Nhật Ánh");

const li = new Library("Thư viện Hà Nội", "Hà Nội");

li.addBook(book1);
li.addBook(book2);

li.displayAll();
li.findBook("dế mèn ");
li.findBook("hà nội mùa thu");
