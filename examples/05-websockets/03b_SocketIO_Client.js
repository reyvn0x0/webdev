const io = require('socket.io-client');
const socket = io.connect('http://localhost:3000/');

socket.on('connect', () => {
  console.log('Connected to remote socket ... ' + 'id: ' + socket.id);
});

socket.on('greeting', (data) => {
  console.log(`received: ${data}`);
});

 socket.on('data', (data) => {
    console.log(`received: ${data.name} ${data.room}`);
 });
