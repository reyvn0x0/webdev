[Zurück zur Übersicht](../README.md)

# Übung 07: REST API (Route Chaining & Logging)

In dieser Aufgabe soll eine REST-API jeden eingehenden Request loggen und die Routen mit Route-Chaining definiert werden.

- Verwenden Sie die Routen aus der vorherigen Übung, aber schreiben Sie diese so um, dass Route-Chaining angewendet wird.
- Implementieren Sie eine Middleware, die jeden Request wie folgt loggt: `{{DATE}}: {{METHOD}} {{URL}}`
- Senden Sie mit REST Client oder Postman Requests und überprüfen Sie im Terminal des Servers das Logging.
