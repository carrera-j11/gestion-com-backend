const http = require('http');
const app = require('../app');

const server = http.createServer(app);

server.listen(0, () => {
  const { port } = server.address();
  console.log('Smoke test levantó servidor en puerto', port);
  server.close();
});
