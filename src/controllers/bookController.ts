import { Request, Response } from "express";
import { getAllBooks, addBook, searchBooks } from "../services/fileDb";

// Home page
export function showHome(req: Request, res: Response) {
  res.render("home");
}

// List all books
export function listBooks(req: Request, res: Response) {
  const books = getAllBooks();
  res.render("books", { books });
}

// Search books
export function searchBooksByName(req: Request, res: Response) {
  const name = req.query.name as string;

  if (!name) {
    return res.redirect("/books");
  }

  const books = searchBooks(name);
  res.render("search", { books, name });
}

// Add book
export function createBook(req: Request, res: Response) {
  const { bookName } = req.body;

  if (!bookName || bookName.trim() === "") {
    return res.status(400).send("Book name is required");
  }

  addBook(bookName.trim());
  res.redirect("/books");
}
