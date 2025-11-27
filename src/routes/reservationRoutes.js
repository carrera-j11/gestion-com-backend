const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const {
  listMyReservations,
  createReservation,
  cancelReservation,
  listPendingReservations,
  approveReservation,
  rejectReservation
} = require('../controllers/reservationController');
const { authRequired, hasRole } = require('../middleware/authMiddleware');
const ROLES = require('../constants/roles');

router.get(
  '/mine',
  authRequired,
  hasRole(ROLES.CIUDADANO, ROLES.ADMIN, ROLES.RESPONSABLE),
  listMyReservations
);

router.post(
  '/',
  authRequired,
  hasRole(ROLES.CIUDADANO),
  [
    body('spaceId').isInt({ min: 1 }).withMessage('spaceId inválido'),
    body('date').notEmpty().withMessage('La fecha es obligatoria'),
    body('startTime').notEmpty().withMessage('La hora de inicio es obligatoria'),
    body('endTime').notEmpty().withMessage('La hora de fin es obligatoria'),
    body('attendees')
      .isInt({ min: 1 })
      .withMessage('Número de asistentes inválido')
  ],
  createReservation
);

router.patch(
  '/:id/cancel',
  authRequired,
  hasRole(ROLES.CIUDADANO, ROLES.ADMIN),
  cancelReservation
);

router.get(
  '/pending',
  authRequired,
  hasRole(ROLES.ADMIN),
  listPendingReservations
);

router.patch(
  '/:id/approve',
  authRequired,
  hasRole(ROLES.ADMIN),
  approveReservation
);

router.patch(
  '/:id/reject',
  authRequired,
  hasRole(ROLES.ADMIN),
  rejectReservation
);

module.exports = router;
