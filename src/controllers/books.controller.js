// Importamos los datos
let books = require('../data/booksData');

// Variable para manejar el próximo ID
let nextBookId = books.length > 0 ? Math.max(...books.map(b => b.id)) + 1 : 1;

// OBTENER TODOS los libros (con opción de filtrado y paginación)
const getBooks = (req, res) => {
    // Requisito Opcional: Query Strings para filtrado y paginación
    const { genre, page = 1, limit = 10 } = req.query;
    
    let filteredBooks = [...books];

    if (genre) {
        filteredBooks = filteredBooks.filter(book => book.genre.toLowerCase() === genre.toLowerCase());
    }

    // Paginación
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const paginatedBooks = filteredBooks.slice(startIndex, endIndex);

    res.status(200).json(paginatedBooks);
};

// OBTENER UN libro por ID
const getBookById = (req, res) => {
    const id = parseInt(req.params.id);
    const book = books.find(b => b.id === id);

    if (!book) {
        // Requisito: Usar códigos HTTP apropiados (404)
        return res.status(404).json({ message: 'Libro no encontrado' });
    }

    res.status(200).json(book);
};

// CREAR un nuevo libro
const createBook = (req, res) => {
    const { title, author, isbn, genre, availableCopies } = req.body;

    // Requisito: Validar campos requeridos
    if (!title || !author || !isbn || !genre || availableCopies === undefined) {
        return res.status(400).json({ message: 'Todos los campos son requeridos' });
    }

    const newBook = {
        id: nextBookId++,
        title,
        author,
        isbn,
        genre,
        availableCopies
    };

    books.push(newBook);
    // Requisito: Usar códigos HTTP apropiados (201)
    res.status(201).json(newBook);
};

// ACTUALIZAR un libro existente
const updateBook = (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);

    // Requisito: Validar que el ID existe
    if (bookIndex === -1) {
        return res.status(404).json({ message: 'Libro no encontrado' });
    }

    const { title, author, isbn, genre, availableCopies } = req.body;
    
    // Validamos que al menos un campo venga para actualizar
    if (!title && !author && !isbn && !genre && availableCopies === undefined) {
        return res.status(400).json({ message: 'Se requiere al menos un campo para actualizar' });
    }

    const updatedBook = {
        ...books[bookIndex],
        ...req.body
    };

    books[bookIndex] = updatedBook;
    res.status(200).json(updatedBook);
};

// ELIMINAR un libro
const deleteBook = (req, res) => {
    const id = parseInt(req.params.id);
    const bookIndex = books.findIndex(b => b.id === id);

    if (bookIndex === -1) {
        return res.status(404).json({ message: 'Libro no encontrado' });
    }

    const [deletedBook] = books.splice(bookIndex, 1);
    res.status(200).json({ message: 'Libro eliminado exitosamente', book: deletedBook });
};

module.exports = {
    getBooks,
    getBookById,
    createBook,
    updateBook,
    deleteBook
};