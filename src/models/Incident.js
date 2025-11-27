class Incident {
  constructor({
    id,
    spaceId,
    userId,
    description,
    isUrgent = false,
    status = 'PENDIENTE',
    responsibleId = null
  }) {
    this.id = id;
    this.spaceId = spaceId;
    this.userId = userId;
    this.description = description;
    this.isUrgent = isUrgent;
    this.status = status; // PENDIENTE, EN_PROCESO, FINALIZADO
    this.responsibleId = responsibleId;
  }
}

module.exports = Incident;
