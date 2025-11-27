const { validationResult } = require('express-validator');
const db = require('../config/db');
const Incident = require('../models/Incident');
const ROLES = require('../constants/roles');

function listMyIncidents(req, res) {
  const userId = req.user.id;
  const myIncidents = db.incidents.filter(i => i.userId === userId);
  res.json(myIncidents);
}

function createIncident(req, res) {

  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const userId = req.user.id;
  const { spaceId, description, isUrgent } = req.body;

  // Asignar por defecto al responsable de mantenimiento si existe
  const defaultResponsible = db.users.find(u => u.role === ROLES.RESPONSABLE);

  const incident = new Incident({
    id: db.incidents.length + 1,
    spaceId,
    userId,
    description,
    isUrgent: !!isUrgent,
    responsibleId: defaultResponsible ? defaultResponsible.id : null
  });

  db.incidents.push(incident);
  db.saveDb();
  res.status(201).json(incident);
}

function listAllIncidents(req, res) {
  res.json(db.incidents);
}

function listAssignedIncidents(req, res) {
  const userId = req.user.id;
  const assigned = db.incidents.filter(i => i.responsibleId === userId);
  res.json(assigned);
}

function assignResponsible(req, res) {
  const { id } = req.params;
  const { responsibleId } = req.body;

  const incident = db.incidents.find(i => i.id === parseInt(id));
  if (!incident) {
    return res.status(404).json({ error: 'Incidencia no encontrada' });
  }

  incident.responsibleId = responsibleId;
  db.saveDb();
  res.json(incident);
}

function updateStatus(req, res) {
  const userId = req.user.id;
  const { id } = req.params;
  const { status } = req.body;

  const incident = db.incidents.find(i => i.id === parseInt(id));
  if (!incident) {
    return res.status(404).json({ error: 'Incidencia no encontrada' });
  }

  if (incident.responsibleId !== userId && req.user.role !== ROLES.ADMIN) {
    return res.status(403).json({ error: 'No puedes cambiar el estado de esta incidencia' });
  }

  incident.status = status;
  db.saveDb();
  res.json(incident);
}

module.exports = {
  listMyIncidents,
  createIncident,
  listAllIncidents,
  listAssignedIncidents,
  assignResponsible,
  updateStatus
};
