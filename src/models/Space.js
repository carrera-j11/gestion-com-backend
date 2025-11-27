class Space {
  constructor({ id, name, type, location, capacity, isActive = true }) {
    this.id = id;
    this.name = name;
    this.type = type; // cancha, auditorio, salón, etc.
    this.location = location;
    this.capacity = capacity;
    this.isActive = isActive;
  }
}

module.exports = Space;
