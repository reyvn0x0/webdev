const express = require('express');
const app = express();

// URL-Format: http://localhost:3000/WDB/<Dateipfad>

// Alle statischen Dateien liegen als <Dateipfad> unterhalb des
// Wurzelverzeichnisses <Pfad der Server-js_Datei>/public

app.use('/WDB', express.static(__dirname + '/public'));

app.listen(3000);
console.log('static express server running on port 3000 ...');
