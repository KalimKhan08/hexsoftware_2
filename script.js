const form = document.getElementById("bookForm");
const container = document.getElementById("booksContainer");
const searchInput = document.getElementById("search");

let books = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;

  const book = {
    id: Date.now(),
    title,
    author,
    category,
    borrowed: false
  };

  books.push(book);
  form.reset();
  renderBooks();
});

searchInput.addEventListener("input", function () {
  const query = this.value.toLowerCase();
  const filteredBooks = books.filter(
    (b) => b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query)
  );
  renderBooks(filteredBooks);
});

function renderBooks(bookArray = books) {
  container.innerHTML = "";
  bookArray.forEach(book => {
    const div = document.createElement("div");
    div.className = "book-card";
    div.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Category:</strong> ${book.category}</p>
      <p><strong>Status:</strong> ${book.borrowed ? 'Borrowed' : 'Available'}</p>
      <button class="borrow-btn" onclick="toggleBorrow(${book.id})">
        ${book.borrowed ? 'Return' : 'Borrow'}
      </button>
    `;
    container.appendChild(div);
  });
}

function toggleBorrow(id) {
  const book = books.find(b => b.id === id);
  book.borrowed = !book.borrowed;
  renderBooks();
}
