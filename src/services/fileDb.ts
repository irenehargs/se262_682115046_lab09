import fs from "fs";
import path from "path";
import { Book } from "../models/Book";

const dbPath = path.join(process.cwd(), "data", "books.json");

interface BookDb {
  books: Book[];
}

// Read database
function readDb(): BookDb {
  const data = fs.readFileSync(dbPath, "utf-8");
  return JSON.parse(data);
}

// Write database
function writeDb(data: BookDb): void {
  fs.writeFileSync(dbPath, JSON.stringify(data, null, 2));
}

// Get all books
export function getAllBooks(): Book[] {
  const db = readDb();
  return db.books;
}

// Add a new book
export function addBook(bookName: string): void {
  const db = readDb();

  const newBook: Book = {
    bookNo: db.books.length > 0
      ? db.books[db.books.length - 1].bookNo + 1
      : 1,
    bookName
  };

  db.books.push(newBook);
  writeDb(db);
}

// Search books by name
export function searchBooks(name: string): Book[] {
  const db = readDb();

  return db.books.filter(book =>
    book.bookName.toLowerCase().includes(name.toLowerCase())
  );
}
