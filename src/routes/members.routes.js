const express = require('express');
const router = express.Router();

// Importamos el controlador de miembros
const memberController = require('../controllers/members.controller');

// Definimos las rutas para los miembros
router.get('/', memberController.getMembers);
router.get('/:id', memberController.getMemberById);
router.post('/', memberController.createMember);
router.put('/:id', memberController.updateMember);
router.delete('/:id', memberController.deleteMember);

module.exports = router;