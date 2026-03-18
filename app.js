// script.js

// Mock localStorage for Node.js
if (typeof localStorage === 'undefined' || localStorage === null) {
  global.localStorage = {
    store: {},
    getItem(key) {
      return this.store[key] || null;
    },
    setItem(key, value) {
      this.store[key] = value.toString();
    },
    removeItem(key) {
      delete this.store[key];
    },
    clear() {
      this.store = {};
    },
  };
}

// 50 Sample Books
const sampleBooks = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", pages: 180, status: "Read" },
    { title: "To Kill a Mockingbird", author: "Harper Lee", pages: 281, status: "Unread" },
    { title: "1984", author: "George Orwell", pages: 328, status: "Read" },
    { title: "Pride and Prejudice", author: "Jane Austen", pages: 279, status: "Unread" },
    { title: "The Hobbit", author: "J.R.R. Tolkien", pages: 310, status: "Read" },
    { title: "The Catcher in the Rye", author: "J.D. Salinger", pages: 234, status: "Unread" },
    { title: "The Alchemist", author: "Paulo Coelho", pages: 208, status: "Read" },
    { title: "Harry Potter 1", author: "J.K. Rowling", pages: 320, status: "Read" },
    { title: "Harry Potter 2", author: "J.K. Rowling", pages: 341, status: "Unread" },
    { title: "Harry Potter 3", author: "J.K. Rowling", pages: 435, status: "Read" },
    { title: "Harry Potter 4", author: "J.K. Rowling", pages: 636, status: "Unread" },
    { title: "Harry Potter 5", author: "J.K. Rowling", pages: 766, status: "Read" },
    { title: "Harry Potter 6", author: "J.K. Rowling", pages: 607, status: "Unread" },
    { title: "Harry Potter 7", author: "J.K. Rowling", pages: 759, status: "Read" },
    { title: "The Chronicles of Narnia", author: "C.S. Lewis", pages: 767, status: "Unread" },
    { title: "The Lord of the Rings 1", author: "J.R.R. Tolkien", pages: 423, status: "Read" },
    { title: "The Lord of the Rings 2", author: "J.R.R. Tolkien", pages: 352, status: "Unread" },
    { title: "The Lord of the Rings 3", author: "J.R.R. Tolkien", pages: 416, status: "Read" },
    { title: "Animal Farm", author: "George Orwell", pages: 112, status: "Unread" },
    { title: "Little Women", author: "Louisa May Alcott", pages: 759, status: "Read" },
    { title: "The Fault in Our Stars", author: "John Green", pages: 313, status: "Unread" },
    { title: "The Da Vinci Code", author: "Dan Brown", pages: 689, status: "Read" },
    { title: "Angels & Demons", author: "Dan Brown", pages: 616, status: "Unread" },
    { title: "Inferno", author: "Dan Brown", pages: 480, status: "Read" },
    { title: "Deception Point", author: "Dan Brown", pages: 556, status: "Unread" },
    { title: "Digital Fortress", author: "Dan Brown", pages: 356, status: "Read" },
    { title: "The Girl on the Train", author: "Paula Hawkins", pages: 395, status: "Unread" },
    { title: "Gone Girl", author: "Gillian Flynn", pages: 422, status: "Read" },
    { title: "Twilight", author: "Stephenie Meyer", pages: 498, status: "Unread" },
    { title: "New Moon", author: "Stephenie Meyer", pages: 563, status: "Read" },
    { title: "Eclipse", author: "Stephenie Meyer", pages: 629, status: "Unread" },
    { title: "Breaking Dawn", author: "Stephenie Meyer", pages: 754, status: "Read" },
    { title: "Percy Jackson 1", author: "Rick Riordan", pages: 377, status: "Unread" },
    { title: "Percy Jackson 2", author: "Rick Riordan", pages: 279, status: "Read" },
    { title: "Percy Jackson 3", author: "Rick Riordan", pages: 312, status: "Unread" },
    { title: "Percy Jackson 4", author: "Rick Riordan", pages: 361, status: "Read" },
    { title: "Percy Jackson 5", author: "Rick Riordan", pages: 381, status: "Unread" },
    { title: "The Hunger Games 1", author: "Suzanne Collins", pages: 374, status: "Read" },
    { title: "The Hunger Games 2", author: "Suzanne Collins", pages: 391, status: "Unread" },
    { title: "The Hunger Games 3", author: "Suzanne Collins", pages: 390, status: "Read" },
    { title: "Divergent", author: "Veronica Roth", pages: 487, status: "Unread" },
    { title: "Insurgent", author: "Veronica Roth", pages: 525, status: "Read" },
    { title: "Allegiant", author: "Veronica Roth", pages: 526, status: "Unread" },
    { title: "The Maze Runner", author: "James Dashner", pages: 375, status: "Read" },
    { title: "The Scorch Trials", author: "James Dashner", pages: 360, status: "Unread" },
    { title: "The Death Cure", author: "James Dashner", pages: 325, status: "Read" },
    { title: "The Kite Runner", author: "Khaled Hosseini", pages: 371, status: "Unread" },
    { title: "A Thousand Splendid Suns", author: "Khaled Hosseini", pages: 384, status: "Read" },
    { title: "The Book Thief", author: "Markus Zusak", pages: 552, status: "Unread" },
  ];

let library = JSON.parse(localStorage.getItem('library')) || [];

document.getElementById('book-form').addEventListener('submit', addBook);


function addBook(e) {
  e.preventDefault();
  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = document.getElementById('pages').value;
  const status = document.getElementById('status').value;

  const book = { title, author, pages, status };
  library.push(book);
  localStorage.setItem('library', JSON.stringify(library));
  renderLibrary();
  e.target.reset();
}

if (library.length === 0) {
    library = sampleBooks;
    localStorage.setItem('library', JSON.stringify(library));
  }
  

function renderLibrary() {
  const libraryDiv = document.getElementById('library');
  libraryDiv.innerHTML = '';

  library.forEach((book, index) => {
    const bookCard = document.createElement('div');
    bookCard.className = 'book-card';
    bookCard.innerHTML = `
      <h3>${book.title}</h3>
      <p>👤 ${book.author}</p>
      <p>📖 ${book.pages} pages</p>
      <p>Status: ${book.status}</p>
      <button onclick="toggleStatus(${index})">Toggle Status</button>
      <button onclick="deleteBook(${index})">Delete</button>
    `;
    libraryDiv.appendChild(bookCard);
  });
}

function toggleStatus(index) {
  library[index].status = library[index].status === 'Read' ? 'Unread' : 'Read';
  localStorage.setItem('library', JSON.stringify(library));
  renderLibrary();
}

function deleteBook(index) {
  library.splice(index, 1);
  localStorage.setItem('library', JSON.stringify(library));
  renderLibrary();
}

renderLibrary();
