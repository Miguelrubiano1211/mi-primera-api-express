// Importamos los datos de los miembros
let members = require('../data/membersData');

// Variable para el siguiente ID autoincremental
let nextMemberId = members.length > 0 ? Math.max(...members.map(m => m.id)) + 1 : 1;

// OBTENER TODOS los miembros
const getMembers = (req, res) => {
    res.status(200).json(members);
};

// OBTENER UN miembro por su ID
const getMemberById = (req, res) => {
    const id = parseInt(req.params.id);
    const member = members.find(m => m.id === id);

    if (!member) {
        return res.status(404).json({ message: 'Miembro no encontrado' });
    }

    res.status(200).json(member);
};

// CREAR un nuevo miembro
const createMember = (req, res) => {
    const { name, email, membershipNumber, joinDate } = req.body;

    // Validación de campos requeridos
    if (!name || !email || !membershipNumber || !joinDate) {
        return res.status(400).json({ message: 'Todos los campos son requeridos' });
    }

    const newMember = {
        id: nextMemberId++,
        name,
        email,
        membershipNumber,
        joinDate
    };

    members.push(newMember);
    res.status(201).json(newMember); // Código 201 para "Creado"
};

// ACTUALIZAR un miembro existente
const updateMember = (req, res) => {
    const id = parseInt(req.params.id);
    const memberIndex = members.findIndex(m => m.id === id);

    // Validar si el miembro existe
    if (memberIndex === -1) {
        return res.status(404).json({ message: 'Miembro no encontrado' });
    }
    
    // Unir los datos existentes con los nuevos datos del body
    const updatedMember = {
        ...members[memberIndex],
        ...req.body
    };

    members[memberIndex] = updatedMember;
    res.status(200).json(updatedMember);
};

// ELIMINAR un miembro
const deleteMember = (req, res) => {
    const id = parseInt(req.params.id);
    const memberIndex = members.findIndex(m => m.id === id);

    if (memberIndex === -1) {
        return res.status(404).json({ message: 'Miembro no encontrado' });
    }

    // Eliminamos el miembro del array y lo guardamos para mostrarlo
    const [deletedMember] = members.splice(memberIndex, 1);
   res.status(200).json({ message: 'Miembro eliminado exitosamente', member: deletedMember });
};

module.exports = {
    getMembers,
    getMemberById,
    createMember,
    updateMember,
    deleteMember
};