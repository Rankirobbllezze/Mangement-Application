// ============================================
// DATA STRUCTURES IMPLEMENTATION
// ============================================

/**
 * LINKED LIST DATA STRUCTURE - For Borrowed Books
 * Dynamic structure where each node points to the next
 * Time Complexity: O(1) for add/remove at ends, O(n) for search
 */
class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }

    // Add to end of list
    append(data) {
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
        this.size++;
        return true;
    }

    // Remove by book title and member ID
    remove(bookTitle, memberId) {
        if (!this.head) return null;

        // If head matches
        if (this.head.data.bookTitle === bookTitle && this.head.data.memberId === memberId) {
            const removed = this.head.data;
            this.head = this.head.next;
            this.size--;
            return removed;
        }

        let current = this.head;
        while (current.next) {
            if (current.next.data.bookTitle === bookTitle && current.next.data.memberId === memberId) {
                const removed = current.next.data;
                current.next = current.next.next;
                this.size--;
                return removed;
            }
            current = current.next;
        }
        return null;
    }

    // Find by book title and member ID
    find(bookTitle, memberId) {
        let current = this.head;
        while (current) {
            if (current.data.bookTitle === bookTitle && current.data.memberId === memberId) {
                return current.data;
            }
            current = current.next;
        }
        return null;
    }

    // Get all borrowed books
    getAll() {
        const books = [];
        let current = this.head;
        while (current) {
            books.push(current.data);
            current = current.next;
        }
        return books;
    }

    // Get books borrowed by a specific member
    getByMember(memberId) {
        const books = [];
        let current = this.head;
        while (current) {
            if (current.data.memberId === memberId) {
                books.push(current.data);
            }
            current = current.next;
        }
        return books;
    }

    // Get size
    getSize() {
        return this.size;
    }

    // Clear all
    clear() {
        this.head = null;
        this.size = 0;
        return true;
    }
}

/**
 * STACK DATA STRUCTURE - For Undo History
 * LIFO (Last In, First Out) structure
 * Time Complexity: O(1) for push, pop, peek operations
 */
class Stack {
    constructor() {
        this.items = []; // Array to store stack elements
    }

    // Add element to top of stack
    push(element) {
        this.items.push(element);
        return true;
    }

    // Remove and return top element
    pop() {
        if (this.isEmpty()) return null;
        return this.items.pop();
    }

    // View top element without removing
    peek() {
        if (this.isEmpty()) return null;
        return this.items[this.items.length - 1];
    }

    // Check if stack is empty
    isEmpty() {
        return this.items.length === 0;
    }

    // Get stack size
    size() {
        return this.items.length;
    }

    // Get all elements (for display purposes)
    getAll() {
        return [...this.items];
    }

    // Clear all elements
    clear() {
        this.items = [];
        return true;
    }
}

/**
 * ARRAY DATA STRUCTURE - For Library Member Management
 * Dynamic array with enhanced operations
 * Time Complexity: O(1) for add, O(n) for search/delete
 */
class MemberArray {
    constructor() {
        this.members = []; // Array to store member objects
    }

    // Add new member to array
    add(member) {
        this.members.push(member);
        return true;
    }

    // Remove member at specific index
    remove(index) {
        if (index >= 0 && index < this.members.length) {
            return this.members.splice(index, 1)[0];
        }
        return null;
    }

    // Get all members
    getAll() {
        return [...this.members];
    }

    // Find member using predicate function
    find(predicate) {
        return this.members.find(predicate);
    }

    // Find index of member using predicate
    findIndex(predicate) {
        return this.members.findIndex(predicate);
    }

    // Get array size
    size() {
        return this.members.length;
    }

    // Clear all members
    clear() {
        this.members = [];
        return true;
    }

    // Filter members based on criteria
    filter(predicate) {
        return this.members.filter(predicate);
    }
}

/**
 * ARRAY DATA STRUCTURE - For Book Management
 * Dynamic array for library books
 * Time Complexity: O(1) for add, O(n) for search/delete
 */
class BookArray {
    constructor() {
        this.books = []; // Array to store book objects
    }

    // Add new book to array
    add(book) {
        this.books.push(book);
        return true;
    }

    // Remove book at specific index
    remove(index) {
        if (index >= 0 && index < this.books.length) {
            return this.books.splice(index, 1)[0];
        }
        return null;
    }

    // Get all books
    getAll() {
        return [...this.books];
    }

    // Get available books (not borrowed)
    getAvailable() {
        return this.books.filter(book => book.available);
    }

    // Get borrowed books
    getBorrowed() {
        return this.books.filter(book => !book.available);
    }

    // Find book using predicate function
    find(predicate) {
        return this.books.find(predicate);
    }

    // Find index of book using predicate
    findIndex(predicate) {
        return this.books.findIndex(predicate);
    }

    // Update book availability
    updateAvailability(isbn, available) {
        const book = this.find(b => b.isbn === isbn);
        if (book) {
            book.available = available;
            return true;
        }
        return false;
    }

    // Get array size
    size() {
        return this.books.length;
    }

    // Get available count
    availableCount() {
        return this.books.filter(book => book.available).length;
    }

    // Clear all books
    clear() {
        this.books = [];
        return true;
    }

    // Filter books based on criteria
    filter(predicate) {
        return this.books.filter(predicate);
    }
}

// ============================================
// APPLICATION LOGIC
// ============================================

class StudentLibraryApp {
    constructor() {
        this.memberArray = new MemberArray();
        this.bookArray = new BookArray();
        this.borrowedList = new LinkedList();
        this.undoStack = new Stack();
        this.consoleMessages = [];
        this.currentSearchResults = [];
        this.currentBookSearchResults = [];
        this.errorMessages = [];
        this.init();
    }

    init() {
        this.addConsoleMessage('Student Library Management System initialized successfully!', 'success');
        this.updateUI();
    }

    // Validate email format
    validateEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.com$/;
        return emailRegex.test(email);
    }

    // Show error message on top of screen
    showErrorMessage(message, duration = 5000) {
        const errorContainer = document.getElementById('errorMessages');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.innerHTML = `
            <span>${message}</span>
            <button class="close-btn" onclick="this.parentElement.remove()">×</button>
        `;

        errorContainer.appendChild(errorDiv);

        // Auto remove after duration
        setTimeout(() => {
            if (errorDiv.parentElement) {
                errorDiv.remove();
            }
        }, duration);
    }

    // Add a new library member
    addStudent() {
        const name = document.getElementById('studentName').value.trim();
        const id = document.getElementById('studentID').value.trim();
        const email = document.getElementById('studentEmail').value.trim();
        const course = document.getElementById('studentCourse').value.trim();

        // Validation checks
        if (!name || !id || !email || !course) {
            this.showErrorMessage('Error: All fields are required!');
            this.addConsoleMessage('Error: All fields are required!', 'error');
            return;
        }

        // Email validation
        if (!this.validateEmail(email)) {
            this.showErrorMessage('Error: Email must be in valid format (example@domain.com)!');
            this.addConsoleMessage('Error: Invalid email format!', 'error');
            return;
        }

        // Check for duplicate ID
        if (this.memberArray.find(m => m.id === id)) {
            this.showErrorMessage(`Error: Member ID "${id}" already exists in the system!`);
            this.addConsoleMessage(`Error: Member ID "${id}" already exists!`, 'error');
            return;
        }

        // Check for duplicate email
        if (this.memberArray.find(m => m.email.toLowerCase() === email.toLowerCase())) {
            this.showErrorMessage(`Error: Email "${email}" is already registered in the system!`);
            this.addConsoleMessage(`Error: Email "${email}" already exists!`, 'error');
            return;
        }

        const member = {
            name,
            id,
            email: email.toLowerCase(),
            course,
            timestamp: new Date().toLocaleTimeString(),
            joinDate: new Date().toLocaleDateString()
        };

        this.memberArray.add(member);
        this.undoStack.push({ action: 'add', data: member });

        this.addConsoleMessage(`✓ Library member "${name}" added successfully!`, 'success');
        this.clearInputs();
        this.updateUI();
    }

    // Delete a library member
    deleteStudent() {
        const name = prompt('Enter member name to delete:');
        if (!name) return;

        const index = this.memberArray.findIndex(m => m.name.toLowerCase() === name.toLowerCase());
        if (index === -1) {
            this.showErrorMessage(`Error: Library member "${name}" not found!`);
            this.addConsoleMessage(`Error: Member "${name}" not found!`, 'error');
            return;
        }

        const deleted = this.memberArray.remove(index);
        this.undoStack.push({ action: 'delete', data: deleted });

        this.addConsoleMessage(`✓ Library member "${deleted.name}" deleted successfully!`, 'success');
        this.updateUI();
    }

    // Search for library members
    searchStudent() {
        const searchTerm = document.getElementById('searchInput').value.trim().toLowerCase();
        if (!searchTerm) {
            this.showErrorMessage('Please enter a name to search!');
            return;
        }

        // Filter members by name
        this.currentSearchResults = this.memberArray.filter(member =>
            member.name.toLowerCase().includes(searchTerm)
        );

        if (this.currentSearchResults.length === 0) {
            this.showErrorMessage(`No library members found matching "${searchTerm}"`);
            this.addConsoleMessage(`No members found matching "${searchTerm}"`, 'info');
            this.updateMemberList([]); // Show empty list
        } else {
            this.addConsoleMessage(`✓ Found ${this.currentSearchResults.length} member(s) matching "${searchTerm}"`, 'success');
            this.updateMemberList(this.currentSearchResults);
        }

        this.updateStatistics();
    }

    // Show all members
    showAllStudents() {
        this.currentSearchResults = [];
        document.getElementById('searchInput').value = '';
        this.updateMemberList(this.memberArray.getAll());
        this.addConsoleMessage('✓ Showing all library members', 'info');
        this.updateStatistics();
    }

    // Undo last action using Stack
    undoLastAction() {
        if (this.undoStack.isEmpty()) {
            this.showErrorMessage('No actions available to undo!');
            this.addConsoleMessage('Error: No actions to undo!', 'error');
            return;
        }

        const lastAction = this.undoStack.pop();

        if (lastAction.action === 'add') {
            // Find and remove the added member
            const index = this.memberArray.findIndex(m => m.id === lastAction.data.id);
            if (index !== -1) {
                this.memberArray.remove(index);
                this.addConsoleMessage(`✓ Undo: Removed member "${lastAction.data.name}"`, 'success');
            }
        } else if (lastAction.action === 'delete') {
            // Re-add the deleted member
            this.memberArray.add(lastAction.data);
            this.addConsoleMessage(`✓ Undo: Restored member "${lastAction.data.name}"`, 'success');
        } else if (lastAction.action === 'addBook') {
            // Find and remove the added book
            const index = this.bookArray.findIndex(b => b.isbn === lastAction.data.isbn);
            if (index !== -1) {
                this.bookArray.remove(index);
                this.addConsoleMessage(`✓ Undo: Removed book "${lastAction.data.title}"`, 'success');
            }
        } else if (lastAction.action === 'deleteBook') {
            // Re-add the deleted book
            this.bookArray.add(lastAction.data);
            this.addConsoleMessage(`✓ Undo: Restored book "${lastAction.data.title}"`, 'success');
        } else if (lastAction.action === 'borrow') {
            // Undo borrow: return the book
            this.bookArray.updateAvailability(lastAction.data.bookISBN, true);
            this.borrowedList.remove(lastAction.data.bookTitle, lastAction.data.memberId);
            this.addConsoleMessage(`✓ Undo: Returned "${lastAction.data.bookTitle}"`, 'success');
        } else if (lastAction.action === 'return') {
            // Undo return: borrow the book again
            this.bookArray.updateAvailability(lastAction.data.bookISBN, false);
            this.borrowedList.append(lastAction.data);
            this.addConsoleMessage(`✓ Undo: Re-borrowed "${lastAction.data.bookTitle}"`, 'success');
        }

        this.updateUI();
    }

    // Clear undo history
    clearHistory() {
        if (this.undoStack.isEmpty()) {
            this.addConsoleMessage('History is already empty!', 'info');
            return;
        }
        this.undoStack.clear();
        this.addConsoleMessage('✓ Undo history cleared!', 'success');
        this.updateUI();
    }

    // Clear all input fields
    clearInputs() {
        document.getElementById('studentName').value = '';
        document.getElementById('studentID').value = '';
        document.getElementById('studentEmail').value = '';
        document.getElementById('studentCourse').value = '';
    }

    // Add message to console
    addConsoleMessage(message, type = 'info') {
        const timestamp = new Date().toLocaleTimeString();
        this.consoleMessages.push({ message, type, timestamp });
        this.updateConsole();
    }

    // Clear console
    clearConsole() {
        this.consoleMessages = [];
        this.updateConsole();
        this.addConsoleMessage('Console cleared!', 'success');
    }

    // Update console display
    updateConsole() {
        const console = document.getElementById('console');
        console.innerHTML = this.consoleMessages
            .slice(-20) // Keep only last 20 messages
            .map(msg => `<div class="console-message ${msg.type}">[${msg.timestamp}] ${msg.message}</div>`)
            .join('');
        console.scrollTop = console.scrollHeight;
    }

    // Update all UI elements
    updateUI() {
        // If no search is active, show all members
        if (this.currentSearchResults.length === 0) {
            this.updateMemberList(this.memberArray.getAll());
        } else {
            this.updateMemberList(this.currentSearchResults);
        }

        // If no book search is active, show all books
        if (this.currentBookSearchResults.length === 0) {
            this.updateBookList(this.bookArray.getAll());
        } else {
            this.updateBookList(this.currentBookSearchResults);
        }

        this.updateBorrowedList();
        this.updateUndoStack();
        this.updateStatistics();
    }

    // Update member list display
    updateMemberList(members) {
        const listContainer = document.getElementById('studentList');

        if (members.length === 0) {
            listContainer.innerHTML = '<div class="empty-message">No library members found</div>';
            return;
        }

        listContainer.innerHTML = members
            .map((member, index) => `
                <div class="student-item">
                    <strong>${index + 1}. ${member.name}</strong>
                    ID: ${member.id}<br>
                    Email: ${member.email}<br>
                    Department: ${member.course}<br>
                    <small>Joined: ${member.joinDate} at ${member.timestamp}</small>
                </div>
            `)
            .join('');
    }

    // Update book list display
    updateBookList(books) {
        const listContainer = document.getElementById('bookList');

        if (books.length === 0) {
            listContainer.innerHTML = '<div class="empty-message">No books found</div>';
            return;
        }

        listContainer.innerHTML = books
            .map((book, index) => `
                <div class="student-item ${book.available ? 'available' : 'borrowed'}">
                    <strong>${index + 1}. ${book.title}</strong>
                    Author: ${book.author}<br>
                    ISBN: ${book.isbn}<br>
                    Genre: ${book.genre}<br>
                    <small>Status: <span class="${book.available ? 'status-available' : 'status-borrowed'}">${book.available ? 'Available' : 'Borrowed'}</span> | Added: ${book.addedDate}</small>
                </div>
            `)
            .join('');
    }

    // Update borrowed books list display
    updateBorrowedList() {
        const listContainer = document.getElementById('borrowedList');
        const borrowedBooks = this.borrowedList.getAll();

        if (borrowedBooks.length === 0) {
            listContainer.innerHTML = '<div class="empty-message">No books currently borrowed</div>';
            return;
        }

        listContainer.innerHTML = borrowedBooks
            .map((record, index) => `
                <div class="student-item borrowed-record">
                    <strong>${index + 1}. "${record.bookTitle}"</strong>
                    Borrower: ${record.memberName} (ID: ${record.memberId})<br>
                    Borrowed: ${record.borrowDate} at ${record.borrowTime}<br>
                    Due Date: ${record.dueDate}<br>
                    <small>ISBN: ${record.bookISBN}</small>
                </div>
            `)
            .join('');
    }

    // Update undo stack display
    updateUndoStack() {
        const stackContainer = document.getElementById('undoStack');
        const undoHistory = this.undoStack.getAll();

        if (undoHistory.length === 0) {
            stackContainer.innerHTML = '<div class="empty-message">No actions to undo</div>';
            return;
        }

        stackContainer.innerHTML = undoHistory
            .reverse() // Show most recent first
            .map((action, index) => {
                const actionText = action.action === 'add' ? '➕ Added' : '❌ Deleted';
                const actualIndex = undoHistory.length - index;
                return `
                    <div class="student-item">
                        <strong>${actualIndex}. ${actionText}</strong>
                        Member: ${action.data.name}<br>
                        ID: ${action.data.id}<br>
                        <small>${action.data.timestamp}</small>
                    </div>
                `;
            })
            .join('');
    }

    // Update statistics
    updateStatistics() {
        const totalMembers = this.memberArray.size();
        const totalBooks = this.bookArray.size();
        const availableBooks = this.bookArray.availableCount();
        const undoCount = this.undoStack.size();

        document.getElementById('totalStudents').textContent = totalMembers;
        document.getElementById('totalBooks').textContent = totalBooks;
        document.getElementById('availableBooks').textContent = availableBooks;
        document.getElementById('undoCount').textContent = undoCount;
    }

    // ============================================
    // BOOK MANAGEMENT METHODS
    // ============================================

    // Add a new book to the library
    addBook() {
        const title = document.getElementById('bookTitle').value.trim();
        const author = document.getElementById('bookAuthor').value.trim();
        const isbn = document.getElementById('bookISBN').value.trim();
        const genre = document.getElementById('bookGenre').value.trim();

        // Validation checks
        if (!title || !author || !isbn || !genre) {
            this.showErrorMessage('Error: All book fields are required!');
            this.addConsoleMessage('Error: All book fields are required!', 'error');
            return;
        }

        // Check for duplicate ISBN
        if (this.bookArray.find(b => b.isbn === isbn)) {
            this.showErrorMessage(`Error: Book with ISBN "${isbn}" already exists in the library!`);
            this.addConsoleMessage(`Error: Book ISBN "${isbn}" already exists!`, 'error');
            return;
        }

        const book = {
            title,
            author,
            isbn,
            genre,
            available: true,
            addedDate: new Date().toLocaleDateString(),
            addedTime: new Date().toLocaleTimeString()
        };

        this.bookArray.add(book);
        this.undoStack.push({ action: 'addBook', data: book });

        this.addConsoleMessage(`✓ Book "${title}" by ${author} added to library!`, 'success');
        this.clearBookInputs();
        this.updateUI();
    }

    // Search for books
    searchBook() {
        const searchTerm = document.getElementById('bookSearchInput').value.trim().toLowerCase();
        if (!searchTerm) {
            this.showErrorMessage('Please enter a book title to search!');
            return;
        }

        // Filter books by title
        this.currentBookSearchResults = this.bookArray.filter(book =>
            book.title.toLowerCase().includes(searchTerm)
        );

        if (this.currentBookSearchResults.length === 0) {
            this.showErrorMessage(`No books found matching "${searchTerm}"`);
            this.addConsoleMessage(`No books found matching "${searchTerm}"`, 'info');
            this.updateBookList([]); // Show empty list
        } else {
            this.addConsoleMessage(`✓ Found ${this.currentBookSearchResults.length} book(s) matching "${searchTerm}"`, 'success');
            this.updateBookList(this.currentBookSearchResults);
        }

        this.updateStatistics();
    }

    // Show all books
    showAllBooks() {
        this.currentBookSearchResults = [];
        document.getElementById('bookSearchInput').value = '';
        this.updateBookList(this.bookArray.getAll());
        this.addConsoleMessage('✓ Showing all library books', 'info');
        this.updateStatistics();
    }

    // Borrow a book
    borrowBook() {
        const memberName = prompt('Enter member name:');
        if (!memberName) return;

        const bookTitle = prompt('Enter book title to borrow:');
        if (!bookTitle) return;

        // Find member
        const member = this.memberArray.find(m => m.name.toLowerCase() === memberName.toLowerCase());
        if (!member) {
            this.showErrorMessage(`Error: Member "${memberName}" not found!`);
            this.addConsoleMessage(`Error: Member "${memberName}" not found!`, 'error');
            return;
        }

        // Find available book
        const book = this.bookArray.find(b => b.title.toLowerCase() === bookTitle.toLowerCase() && b.available);
        if (!book) {
            this.showErrorMessage(`Error: Book "${bookTitle}" is not available or doesn't exist!`);
            this.addConsoleMessage(`Error: Book "${bookTitle}" is not available!`, 'error');
            return;
        }

        // Check if member already has this book
        if (this.borrowedList.find(book.title, member.id)) {
            this.showErrorMessage(`Error: Member already has "${bookTitle}" borrowed!`);
            this.addConsoleMessage(`Error: Member already has "${bookTitle}" borrowed!`, 'error');
            return;
        }

        // Create borrowing record
        const borrowRecord = {
            bookTitle: book.title,
            bookISBN: book.isbn,
            memberId: member.id,
            memberName: member.name,
            borrowDate: new Date().toLocaleDateString(),
            borrowTime: new Date().toLocaleTimeString(),
            dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toLocaleDateString() // 14 days from now
        };

        // Update book availability
        this.bookArray.updateAvailability(book.isbn, false);

        // Add to borrowed list (Linked List)
        this.borrowedList.append(borrowRecord);

        // Push to undo stack
        this.undoStack.push({ action: 'borrow', data: borrowRecord });

        this.addConsoleMessage(`✓ "${book.title}" borrowed by ${member.name}. Due: ${borrowRecord.dueDate}`, 'success');
        this.updateUI();
    }

    // Return a book
    returnBook() {
        const memberName = prompt('Enter member name:');
        if (!memberName) return;

        const bookTitle = prompt('Enter book title to return:');
        if (!bookTitle) return;

        // Find member
        const member = this.memberArray.find(m => m.name.toLowerCase() === memberName.toLowerCase());
        if (!member) {
            this.showErrorMessage(`Error: Member "${memberName}" not found!`);
            this.addConsoleMessage(`Error: Member "${memberName}" not found!`, 'error');
            return;
        }

        // Find borrowed book
        const borrowedRecord = this.borrowedList.find(bookTitle, member.id);
        if (!borrowedRecord) {
            this.showErrorMessage(`Error: "${bookTitle}" is not borrowed by ${memberName}!`);
            this.addConsoleMessage(`Error: "${bookTitle}" is not borrowed by ${memberName}!`, 'error');
            return;
        }

        // Update book availability
        this.bookArray.updateAvailability(borrowedRecord.bookISBN, true);

        // Remove from borrowed list
        this.borrowedList.remove(bookTitle, member.id);

        // Push to undo stack
        this.undoStack.push({ action: 'return', data: borrowedRecord });

        this.addConsoleMessage(`✓ "${bookTitle}" returned by ${member.name}. Thank you!`, 'success');
        this.updateUI();
    }

    // Delete a book
    deleteBook() {
        const title = prompt('Enter book title to delete:');
        if (!title) return;

        const index = this.bookArray.findIndex(b => b.title.toLowerCase() === title.toLowerCase());
        if (index === -1) {
            this.showErrorMessage(`Error: Book "${title}" not found!`);
            this.addConsoleMessage(`Error: Book "${title}" not found!`, 'error');
            return;
        }

        const book = this.bookArray.getAll()[index];

        // Check if book is currently borrowed
        if (!book.available) {
            this.showErrorMessage(`Error: Cannot delete "${title}" - book is currently borrowed!`);
            this.addConsoleMessage(`Error: Cannot delete "${title}" - book is currently borrowed!`, 'error');
            return;
        }

        const deleted = this.bookArray.remove(index);
        this.undoStack.push({ action: 'deleteBook', data: deleted });

        this.addConsoleMessage(`✓ Book "${deleted.title}" deleted from library!`, 'success');
        this.updateUI();
    }

    // Clear book input fields
    clearBookInputs() {
        document.getElementById('bookTitle').value = '';
        document.getElementById('bookAuthor').value = '';
        document.getElementById('bookISBN').value = '';
        document.getElementById('bookGenre').value = '';
    }
}

// Initialize the application when page loads
const app = new StudentLibraryApp();