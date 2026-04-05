// Array to store available books
let books = [];

// Linked List Node
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

// Linked List class
class LinkedList {
    constructor() {
        this.head = null;
    }

    add(data) {
        const newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
    }
}

const borrowedBooks = new LinkedList();

// Function to add a book
function addBook() {
    const bookInput = document.getElementById('bookInput');
    const bookName = bookInput.value;
    if (bookName) {
        books.push(bookName);
        updateBookList();
        bookInput.value = '';
    }
}

// Function to update the book list display
function updateBookList() {
    const bookList = document.getElementById('bookList');
    bookList.innerHTML = '';
    books.forEach(book => {
        const li = document.createElement('li');
        li.textContent = book;
        bookList.appendChild(li);
    });
}

// Function to borrow a book
function borrowBook() {
    const bookInput = document.getElementById('bookInput');
    const bookName = bookInput.value;
    if (bookName && books.includes(bookName)) {
        borrowedBooks.add(bookName);
        books = books.filter(book => book !== bookName);
        updateBookList();
        updateBorrowedList();
        bookInput.value = '';
    }
}

// Function to update the borrowed list display
function updateBorrowedList() {
    const borrowedList = document.getElementById('borrowedList');
    borrowedList.innerHTML = '';
    let current = borrowedBooks.head;
    while (current) {
        const li = document.createElement('li');
        li.textContent = current.data;
        borrowedList.appendChild(li);
        current = current.next;
    }
}

// Event listeners
document.getElementById('addBook').addEventListener('click', addBook);
document.getElementById('borrowBook').addEventListener('click', borrowBook);