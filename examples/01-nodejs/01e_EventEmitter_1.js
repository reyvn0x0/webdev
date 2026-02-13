const EventEmitter = require('events').EventEmitter;
const timer = require('timers');

const emitter = new EventEmitter();

emitter.on('add', function (a, b) {
  timer.setTimeout(function () {
    console.log(`Timeout 3 sec.:  ${a + b}`);
  }, 3000);
});

emitter.on('add', function (a, b) {
  console.log(`Timeout 0 sec.:  ${a + b}`);
});

emitter.emit('add', 3, 5);
