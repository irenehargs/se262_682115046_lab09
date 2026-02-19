import express from "express";
import path from "path";
import {
  showHome,
  listBooks,
  searchBooksByName,
  createBook
} from "./controllers/bookController";

const app = express();
const PORT = 3000;

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// Set EJS
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.get("/", showHome);
app.get("/books", listBooks);
app.get("/books/search", searchBooksByName);
app.post("/books", createBook);

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
