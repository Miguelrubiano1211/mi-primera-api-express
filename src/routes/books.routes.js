const express = require('express');
const router = express.Router();

// Importamos el controlador
const bookController = require('../controllers/books.controller');

// Definimos las rutas para los libros
router.get('/', bookController.getBooks);
router.get('/:id', bookController.getBookById); // Ruta con Route Parameter :id
router.post('/', bookController.createBook);
router.put('/:id', bookController.updateBook); // Ruta con Route Parameter :id
router.delete('/:id', bookController.deleteBook); // Ruta con Route Parameter :id

module.exports = router;