const db = require('../config/db');

function occupancyReport(req, res) {
  const counts = {};

  db.reservations.forEach(r => {
    counts[r.spaceId] = (counts[r.spaceId] || 0) + 1;
  });

  res.json(counts);
}

function incidentStatusReport(req, res) {
  const counts = {};

  db.incidents.forEach(i => {
    counts[i.status] = (counts[i.status] || 0) + 1;
  });

  res.json(counts);
}

module.exports = {
  occupancyReport,
  incidentStatusReport
};
