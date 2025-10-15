const express = require('express');
const app = express();
const PORT = 3000; // Puedes usar cualquier puerto que prefieras

// Middleware para poder entender los JSON que nos envían
app.use(express.json());

// Importamos las rutas modulares
const booksRouter = require('./src/routes/books.routes');
const membersRouter = require('./src/routes/members.routes');
const loansRouter = require('./src/routes/loans.routes');

// Usamos las rutas en la aplicación principal con su prefijo
// Requisito: Importar y usar rutas en server.js
app.use('/api/books', booksRouter);
app.use('/api/members', membersRouter);
app.use('/api/loans', loansRouter);

// Ruta de bienvenida
app.get('/', (req, res) => {
    res.send('¡Bienvenido a la API de la Biblioteca!');
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo exitosamente en http://localhost:${PORT}`);
});