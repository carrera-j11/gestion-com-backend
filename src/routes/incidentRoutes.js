const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const {
  listMyIncidents,
  createIncident,
  listAllIncidents,
  listAssignedIncidents,
  assignResponsible,
  updateStatus
} = require('../controllers/incidentController');
const { authRequired, hasRole } = require('../middleware/authMiddleware');
const ROLES = require('../constants/roles');

router.get(
  '/mine',
  authRequired,
  hasRole(ROLES.CIUDADANO, ROLES.ADMIN, ROLES.RESPONSABLE),
  listMyIncidents
);

router.post(
  '/',
  authRequired,
  hasRole(ROLES.CIUDADANO),
  [
    body('spaceId').isInt({ min: 1 }).withMessage('spaceId inválido'),
    body('description')
      .notEmpty()
      .withMessage('La descripción de la incidencia es obligatoria')
  ],
  createIncident
);

// Admin
router.get('/', authRequired, hasRole(ROLES.ADMIN), listAllIncidents);

// Responsable / Admin - incidencias asignadas
router.get(
  '/assigned',
  authRequired,
  hasRole(ROLES.RESPONSABLE, ROLES.ADMIN),
  listAssignedIncidents
);

router.patch(
  '/:id/assign',
  authRequired,
  hasRole(ROLES.ADMIN),
  assignResponsible
);

// Responsable / Admin
router.patch(
  '/:id/status',
  authRequired,
  hasRole(ROLES.RESPONSABLE, ROLES.ADMIN),
  updateStatus
);

module.exports = router;
