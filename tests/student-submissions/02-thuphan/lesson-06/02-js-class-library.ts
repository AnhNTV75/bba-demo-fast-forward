class Library {
    name: string;
    location: string;
    books: string[];

    constructor(name: string, location: string, books: string[]) {
        this.name = name;
        this.location = location;
        this.books = books;
    }

    // add new book to the end of array : 1st way
    addBook(book: string) {
        this.books.push(book);
    }

    // add new book to the begining of array : 2nd way
    addBookToStart(book: string) {
        this.books.unshift(book);
    }

    // Search book: 1st way
    findBook(title: string): string | undefined {
        return this.books.find(
            bookName => bookName.toLowerCase() === title.toLowerCase()
        );
    }
    // findBook(title: string): boolean {
    //     return this.books.some(bookName => bookName.toLowerCase() === title.toLowerCase());
    // }

    // Search book: 2nd way
    findBook2(title: string) {
        console.log(
            this.books.find(book => book.toLowerCase() === title.toLowerCase())
                ? `(2nd way) Find out book with title: ${title}`
                : `(2nd way) Not find out book with title: ${title}`
        );
    }
}

const lib = new Library("Global Lib", "Vietnam", ["Iron Man", "X6", "7H"]);
console.log(lib);

const books = ["Book 1", "Book 2", "This is book 3", "Read me: book 4"];
books.forEach(element => {
    lib.addBook(element);
});
console.log("New lib: ", lib);

lib.addBookToStart("The begining book");
console.log("New lib: ", lib);

const title1 = "This IS BOOK 3";
const title2 = "book";
lib.findBook(title1);
lib.findBook(title2);
lib.findBook2(title1);
lib.findBook2(title2);
