[Zurück zur Übersicht](../README.md)

# Übung 08: Error-Handling

In dieser Aufgabe sollen Fehler in der REST-API abgefangen und behandelt werden.

Die Route `GET /fruits/:id` gibt eine Frucht zurück. Allerdings werden nur einzelne Attribute zurückgegeben, weshalb der Aufruf der Route mit einer unbekannten ID zu einem Fehler führt.

- Packen Sie die Programmlogik der Route in ein `try/catch` und nutzen Sie die `next`-Methode von express, um den Fehler weiterzuleiten
- Implementieren Sie eine Error-Middleware, die alle Fehler abfängt und in der Konsole loggt. Als Response soll eine generische Fehlermeldung und der korrekte Status-Code für `InternalServerError` gesendet werden.
- Fügen Sie eine Middleware hinzu, die eine `JSON`-Response für nicht gefundene Routen zurückgibt. Senden Sie auch den korrekten HTTP-Statuscode zurück.
- Testen Sie die verschiedenen Fehler- und Erfolgsfälle mit REST Client oder Postman.

Optional:

- Mappen Sie die PUT-, PATCH- und DELETE-Endpoints auf einen geeigneten POST-Request und testen Sie dies mit REST Client oder Postman. 
