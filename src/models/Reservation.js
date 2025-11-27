class Reservation {
  constructor({
    id,
    spaceId,
    userId,
    date,
    startTime,
    endTime,
    attendees,
    description,
    status = 'PENDIENTE',
    responsibleId = null
  }) {
    this.id = id;
    this.spaceId = spaceId;
    this.userId = userId;
    this.date = date;
    this.startTime = startTime;
    this.endTime = endTime;
    this.attendees = attendees;
    this.description = description;
    this.status = status; // PENDIENTE, APROBADA, RECHAZADA, CANCELADA
    this.responsibleId = responsibleId;
  }
}

module.exports = Reservation;
