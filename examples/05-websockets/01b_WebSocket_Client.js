const WebSocket = require('ws');

const PORT = 3000;

const socket = new WebSocket(`ws://localhost:${PORT}`);

socket.onopen = function () {
  socket.send('Hello! Message From Client');
};

socket.onerror = function (error) {
  console.error(`WebSocket error: ${error.message}`);
  console.error(error);
};

socket.onmessage = function (event) {
  console.log(`Received message => ${event.data}`);
  //console.log(JSON.stringify(event, null, 2));
};
