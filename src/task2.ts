class Library {
  static totalBooks: number = 0;
  books: string[] = [];

  addBook(bookName: string): void {
    this.books.push(bookName);
    Library.totalBooks++;
    console.log(`Added book: ${bookName}`);
  }

  static showTotalBooks(): void {
    console.log(`Total books in library: ${Library.totalBooks}`);
  }
}

const lib1 = new Library();
lib1.addBook("Book A");

const lib2 = new Library();
lib2.addBook("Book B");

Library.showTotalBooks();
