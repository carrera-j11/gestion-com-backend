const express = require('express');
const router = express.Router();
const {
  occupancyReport,
  incidentStatusReport
} = require('../controllers/reportController');
const { authRequired, hasRole } = require('../middleware/authMiddleware');
const ROLES = require('../constants/roles');

router.get(
  '/occupancy',
  authRequired,
  hasRole(ROLES.ADMIN),
  occupancyReport
);

router.get(
  '/incidents',
  authRequired,
  hasRole(ROLES.ADMIN),
  incidentStatusReport
);

module.exports = router;
