const express = require('express');
const router = express.Router();

// Importamos el controlador de préstamos
const loanController = require('../controllers/loans.controller');

// Definimos las rutas para los préstamos
router.get('/', loanController.getLoans);
router.get('/:id', loanController.getLoanById);
router.post('/', loanController.createLoan);
router.put('/:id', loanController.updateLoan);
router.delete('/:id', loanController.deleteLoan);

module.exports = router;