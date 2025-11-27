const { validationResult } = require('express-validator');
const db = require('../config/db');
const Reservation = require('../models/Reservation');
const ROLES = require('../constants/roles');

function listMyReservations(req, res) {
  const userId = req.user.id;
  const myReservations = db.reservations.filter(r => r.userId === userId);
  res.json(myReservations);
}

function createReservation(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const userId = req.user.id;
  const { spaceId, date, startTime, endTime, attendees, description } = req.body;

  const reservation = new Reservation({
    id: db.reservations.length + 1,
    spaceId,
    userId,
    date,
    startTime,
    endTime,
    attendees,
    description
  });

  db.reservations.push(reservation);
  db.saveDb();
  res.status(201).json(reservation);
}

function cancelReservation(req, res) {
  const userId = req.user.id;
  const { id } = req.params;
  const reservation = db.reservations.find(r => r.id === parseInt(id));

  if (!reservation) {
    return res.status(404).json({ error: 'Reserva no encontrada' });
  }
  if (reservation.userId !== userId && req.user.role !== ROLES.ADMIN) {
    return res.status(403).json({ error: 'No puedes cancelar esta reserva' });
  }

  reservation.status = 'CANCELADA';
  db.saveDb();
  res.json(reservation);
}

function listPendingReservations(req, res) {
  const pending = db.reservations.filter(r => r.status === 'PENDIENTE');
  res.json(pending);
}

function approveReservation(req, res) {
  const { id } = req.params;
  const { responsibleId } = req.body;

  const reservation = db.reservations.find(r => r.id === parseInt(id));
  if (!reservation) {
    return res.status(404).json({ error: 'Reserva no encontrada' });
  }

  reservation.status = 'APROBADA';
  if (responsibleId) {
    reservation.responsibleId = responsibleId;
  }

  db.saveDb();
  res.json(reservation);
}

function rejectReservation(req, res) {
  const { id } = req.params;
  const { motivoRechazo } = req.body;

  const reservation = db.reservations.find(r => r.id === parseInt(id));
  if (!reservation) {
    return res.status(404).json({ error: 'Reserva no encontrada' });
  }

  reservation.status = 'RECHAZADA';
  reservation.motivoRechazo = motivoRechazo || 'Sin detalle';

  db.saveDb();
  res.json(reservation);
}

module.exports = {
  listMyReservations,
  createReservation,
  cancelReservation,
  listPendingReservations,
  approveReservation,
  rejectReservation
};
