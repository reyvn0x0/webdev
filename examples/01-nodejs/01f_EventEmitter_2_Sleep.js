const { EventEmitter } = require('events');
const timer = require('timers');

const emitter = new EventEmitter();

emitter.on('add', function (a, b) {
  timer.setTimeout(function () {
    console.log(`Timeout 3 sec.:  ${a + b}`);
  }, 3000);
});

emitter.on('add', function (a, b) {
  sleep(function () {
    console.log(`Timeout 0 sec., sleep 5 sec.:  ${a + b}`);
  }, 5000);
});

emitter.on('add', function (a, b) {
  console.log(`Timeout 0 sec.:  ${a + b}`);
});

function sleep(callback, t) {
  const start = new Date().getTime();
  while (new Date().getTime() < start + t);
  callback();
}

emitter.emit('add', 3, 5);
