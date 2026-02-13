const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const PORT = 3000;

const app = express();

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
});

const server = http.createServer(app);
server.listen(PORT);

const ws = new WebSocket.Server({ server });

ws.on('connection', (socket) => {
  console.log('new socket connected');
  // TODO: send current time every second
});

console.log(`express and websocket server running on port ${PORT} ...`);
