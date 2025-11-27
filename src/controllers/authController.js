const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const db = require('../config/db');
const User = require('../models/User');
const ROLES = require('../constants/roles');

const JWT_SECRET = process.env.JWT_SECRET || 'super-secret-key';

// usuarios demo: admin y responsable
function ensureDemoAdmin() {
  const adminExists = db.users.find(u => u.email === 'admin@municipio.gob');
  const respExists = db.users.find(u => u.email === 'responsable@municipio.gob');

  if (!adminExists) {
    // Admin por defecto
    const passwordHash = bcrypt.hashSync('admin123', 10);
    const admin = new User({
      id: db.users.length + 1,
      name: 'Admin Municipal',
      email: 'admin@municipio.gob',
      passwordHash,
      role: ROLES.ADMIN
    });
    db.users.push(admin);
    db.saveDb();
  }

  if (!respExists) {
    // Responsable de mantenimiento por defecto
    const passwordHash = bcrypt.hashSync('resp123', 10);
    const resp = new User({
      id: db.users.length + 1,
      name: 'Responsable Mantenimiento',
      email: 'responsable@municipio.gob',
      passwordHash,
      role: ROLES.RESPONSABLE
    });
    db.users.push(resp);
    db.saveDb();
  }
}

ensureDemoAdmin();

function registerCitizen(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { name, email, password } = req.body;

  const exists = db.users.find(u => u.email === email);
  if (exists) {
    return res.status(400).json({ error: 'El correo ya está registrado' });
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const newUser = new User({
    id: db.users.length + 1,
    name,
    email,
    passwordHash,
    role: ROLES.CIUDADANO
  });

  db.users.push(newUser);
  db.saveDb();

  return res.status(201).json({
    message: 'Usuario registrado',
    user: { id: newUser.id, name, email, role: newUser.role }
  });
}

function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  const { email, password } = req.body;

  const user = db.users.find(u => u.email === email);
  if (!user) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  const valid = bcrypt.compareSync(password, user.passwordHash);
  if (!valid) {
    return res.status(401).json({ error: 'Credenciales inválidas' });
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '8h' }
  );

  res.json({
    message: 'Login exitoso',
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
}

module.exports = {
  registerCitizen,
  login
};
