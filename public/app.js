async function loadBooks() {
  try {
    // TODO 13: fetch("/books") and convert to JSON
    const res = await fetch("/books");
    const books = await res.json();

    // TODO 14: render books into #book-list
    const el = document.getElementById("book-list");

    el.innerHTML = books
      .map(
        (b) => `
  <div class="book-row">
    <span>${b.bookNo}. ${b.bookName}</span>
    <form method="POST" action="/books/delete/${b.bookNo}">
      <button type="submit">Delete</button>
    </form>
  </div>
`,
      )

      .join("");
  } catch (err) {
    console.error("Error loading books:", err);
  }
}

window.addEventListener("DOMContentLoaded", loadBooks);
