"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class Library {
    static totalBooks = 0;
    books = [];
    addBook(bookName) {
        this.books.push(bookName);
        Library.totalBooks++;
        console.log(`Added book: ${bookName}`);
    }
    static showTotalBooks() {
        console.log(`Total books in library: ${Library.totalBooks}`);
    }
}
const lib1 = new Library();
lib1.addBook("Book A");
const lib2 = new Library();
lib2.addBook("Book B");
Library.showTotalBooks();
//# sourceMappingURL=task2.js.map