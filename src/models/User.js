class User {
  constructor({ id, name, email, passwordHash, role }) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.passwordHash = passwordHash;
    this.role = role; // CIUDADANO | ADMIN | RESPONSABLE
  }
}

module.exports = User;
