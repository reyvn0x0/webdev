const express = require('express');
const app = express();

// Parameter im Pfad mit :name
app.get('/fruits/:id', function (req, res) {
  // /fruits/123 → req.params.id == "123"
  res.send('parameter, id: ' + req.params.id);
});

// Optionale Teile vom Pfad mit {…}, "/:id" optional.
app.get('/vegetables{/:id}/about', function (req, res) {
  // /vegetables/123/about → req.params.id == "123"
  // /vegetables/about → req.params.id == undefined
  console.log("opt", req.params, req.params.id)
  res.send('optional, id: ' + req.params.id);
});

// Parameter für gesamten Rest des Pfades
app.get('/vegetables/*rest', function (req, res) {
  // /vegetables/foo/bar → req.params.rest == ["foo", "bar"]
  console.log("rest", req.params)
  res.send('rest: ' + req.params.rest);
});

app.get(/x/, function (req, res) {              // alles mit 'x' drin
  res.send('/x/');
});

app.get(/.*fly$/, function (req, res) {         // butterfly, aber nicht fly123
  res.send('/.*fly$/');
});

app.listen(3000);
console.log('pattern matching server running on http://localhost:3000/');
