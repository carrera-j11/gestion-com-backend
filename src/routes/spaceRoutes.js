const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const {
  listSpaces,
  createSpace,
  updateSpace,
  deleteSpace
} = require('../controllers/spaceController');
const { authRequired, hasRole } = require('../middleware/authMiddleware');
const ROLES = require('../constants/roles');

// Ciudadanos pueden listar espacios
router.get('/', authRequired, listSpaces);

// Solo ADMIN puede gestionar el catálogo
router.post(
  '/',
  authRequired,
  hasRole(ROLES.ADMIN),
  [
    body('name').notEmpty().withMessage('El nombre es obligatorio'),
    body('type').notEmpty().withMessage('El tipo es obligatorio'),
    body('location').notEmpty().withMessage('La ubicación es obligatoria'),
    body('capacity')
      .isInt({ min: 1 })
      .withMessage('La capacidad debe ser un entero positivo')
  ],
  createSpace
);

router.put('/:id', authRequired, hasRole(ROLES.ADMIN), updateSpace);
router.delete('/:id', authRequired, hasRole(ROLES.ADMIN), deleteSpace);

module.exports = router;
