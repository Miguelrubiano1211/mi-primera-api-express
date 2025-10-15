// Importamos los datos necesarios
let loans = require('../data/loansData');
let books = require('../data/booksData'); // Para validar que el libro existe
let members = require('../data/membersData'); // Para validar que el miembro existe

// Variable para el siguiente ID
let nextLoanId = loans.length > 0 ? Math.max(...loans.map(l => l.id)) + 1 : 1;

// OBTENER TODOS los préstamos
const getLoans = (req, res) => {
    res.status(200).json(loans);
};

// OBTENER UN préstamo por su ID
const getLoanById = (req, res) => {
    const id = parseInt(req.params.id);
    const loan = loans.find(l => l.id === id);

    if (!loan) {
        return res.status(404).json({ message: 'Préstamo no encontrado' });
    }

    res.status(200).json(loan);
};

// CREAR un nuevo préstamo
const createLoan = (req, res) => {
    const { bookId, memberId, loanDate } = req.body;

    // Validación de campos requeridos
    if (bookId === undefined || memberId === undefined || !loanDate) {
        return res.status(400).json({ message: 'Los campos bookId, memberId y loanDate son requeridos' });
    }
    
    // Validación de existencia de libro y miembro
    const bookExists = books.some(b => b.id === bookId);
    const memberExists = members.some(m => m.id === memberId);

    if (!bookExists) {
        return res.status(404).json({ message: `El libro con ID ${bookId} no existe.` });
    }

    if (!memberExists) {
        return res.status(404).json({ message: `El miembro con ID ${memberId} no existe.` });
    }

    const newLoan = {
        id: nextLoanId++,
        bookId,
        memberId,
        loanDate,
        returnDate: null // Un nuevo préstamo no tiene fecha de devolución
    };

    loans.push(newLoan);
    res.status(201).json(newLoan);
};

// ACTUALIZAR un préstamo (usualmente para marcar la devolución)
const updateLoan = (req, res) => {
    const id = parseInt(req.params.id);
    const loanIndex = loans.findIndex(l => l.id === id);

    if (loanIndex === -1) {
        return res.status(404).json({ message: 'Préstamo no encontrado' });
    }
    
    // Para esta práctica, solo permitiremos actualizar la fecha de devolución
    const { returnDate } = req.body;
    if (!returnDate) {
        return res.status(400).json({ message: 'El campo returnDate es requerido para actualizar' });
    }

    loans[loanIndex].returnDate = returnDate;
    res.status(200).json(loans[loanIndex]);
};

// ELIMINAR un préstamo
const deleteLoan = (req, res) => {
    const id = parseInt(req.params.id);
    const loanIndex = loans.findIndex(l => l.id === id);

    if (loanIndex === -1) {
        return res.status(404).json({ message: 'Préstamo no encontrado' });
    }

    const [deletedLoan] = loans.splice(loanIndex, 1);
    res.status(200).json({ message: 'Préstamo eliminado exitosamente', loan: deletedLoan });
};

module.exports = {
    getLoans,
    getLoanById,
    createLoan,
    updateLoan,
    deleteLoan
};