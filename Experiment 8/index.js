const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// Initial book collection
let books = [
    { id: 1, title: "Python Basics", author: "John" },
    { id: 2, title: "JavaScript Guide", author: "David" }
];

// CREATE - Add a new book
app.post('/books', (req, res) => {
    const newBook = {
        id: books.length > 0
            ? Math.max(...books.map(book => book.id)) + 1
            : 1,
        title: req.body.title,
        author: req.body.author
    };

    if (!newBook.title || !newBook.author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    books.push(newBook);

    res.status(201).json({
        message: "Book added successfully",
        book: newBook
    });
});

// READ - Get all books
app.get('/books', (req, res) => {
    res.json(books);
});

// READ - Get a particular book by ID
app.get('/books/:id', (req, res) => {
    const book = books.find(
        b => b.id === Number(req.params.id)
    );

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    res.json(book);
});

// UPDATE - Update a book
app.put('/books/:id', (req, res) => {
    const book = books.find(
        b => b.id === Number(req.params.id)
    );

    if (!book) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    const { title, author } = req.body;

    if (!title || !author) {
        return res.status(400).json({
            message: "Title and author are required"
        });
    }

    book.title = title;
    book.author = author;

    res.json({
        message: "Book updated successfully",
        book: book
    });
});

// DELETE - Remove a book
app.delete('/books/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = books.findIndex(b => b.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Book not found"
        });
    }

    const deletedBook = books.splice(index, 1);

    res.json({
        message: "Book deleted successfully",
        book: deletedBook[0]
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
