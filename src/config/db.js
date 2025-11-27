const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'db.json');

let state = {
  users: [],
  spaces: [],
  reservations: [],
  incidents: []
};

function loadDb() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const raw = fs.readFileSync(DB_FILE, 'utf-8');
      const data = JSON.parse(raw);
      state = {
        ...state,
        ...data
      };
    }
  } catch (err) {
    console.error('No se pudo cargar db.json, se usará estado vacío:', err);
  }
}

function saveDb() {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(state, null, 2), 'utf-8');
  } catch (err) {
    console.error('No se pudo guardar db.json:', err);
  }
}

loadDb();

module.exports = {
  get users() {
    return state.users;
  },
  set users(val) {
    state.users = val;
    saveDb();
  },
  get spaces() {
    return state.spaces;
  },
  set spaces(val) {
    state.spaces = val;
    saveDb();
  },
  get reservations() {
    return state.reservations;
  },
  set reservations(val) {
    state.reservations = val;
    saveDb();
  },
  get incidents() {
    return state.incidents;
  },
  set incidents(val) {
    state.incidents = val;
    saveDb();
  },
  saveDb,
  _state: state
};
