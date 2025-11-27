const { validationResult } = require('express-validator');
const db = require('../config/db');
const Space = require('../models/Space');

function listSpaces(req, res) {
  res.json(db.spaces);
}

function createSpace(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, type, location, capacity } = req.body;

  const newSpace = new Space({
    id: db.spaces.length + 1,
    name,
    type,
    location,
    capacity
  });

  db.spaces.push(newSpace);
  db.saveDb();
  res.status(201).json(newSpace);
}

function updateSpace(req, res) {
  const { id } = req.params;
  const space = db.spaces.find(s => s.id === parseInt(id));
  if (!space) {
    return res.status(404).json({ error: 'Espacio no encontrado' });
  }

  const { name, type, location, capacity, isActive } = req.body;

  if (name !== undefined) space.name = name;
  if (type !== undefined) space.type = type;
  if (location !== undefined) space.location = location;
  if (capacity !== undefined) space.capacity = capacity;
  if (isActive !== undefined) space.isActive = isActive;

  db.saveDb();
  res.json(space);
}

function deleteSpace(req, res) {
  const { id } = req.params;
  const index = db.spaces.findIndex(s => s.id === parseInt(id));
  if (index === -1) {
    return res.status(404).json({ error: 'Espacio no encontrado' });
  }
  db.spaces.splice(index, 1);
  db.saveDb();
  res.status(204).send();
}

module.exports = {
  listSpaces,
  createSpace,
  updateSpace,
  deleteSpace
};
