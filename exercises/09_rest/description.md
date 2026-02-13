[Zurück zur Übersicht](../README.md)

# Übung 09: REST

In dieser Übung wird eine REST-API inklusive Fehlerbehandlung implementiert. Dafür führen Sie die Lösungen der vorigen Aufgaben zusammen.

## a) Projekt aufsetzen

Initialisieren Sie ein neues npm-Projekt und installieren Sie die notwendigen Abhängigkeiten

**Tipp** Um die Entwicklung zu beschleunigen, können Sie das npm-Paket `nodemon` installieren. Nodemon überwacht das Filesystem und startet den node-Prozess automatisch neu, sobald es Änderungen gibt (Hot-Reload). Starten Sie ihre Anwendung dann mit `nodemon app.js` im Terminal. Abhängigkeiten die nur für den Entwicklungsprozess benötigt werden, sollten als `Dev-Dependency` installiert werden.

**Für Windows-User:** Evt. bekommt man in der Konsole die Fehlermeldung "nodemon.ps1 cannot be loaded because running scripts is disabled on this system". In dem Fall müsst ihr die Ausführung von PowerShell Skripten erlauben: [How to Enable PowerShell Scripts in Windows 10 via PowerShell Execution Policy](https://winbuzzer.com/2020/07/10/how-to-enable-powershell-scripts-in-windows-10-via-powershell-execution-policy-xcxwbt/).

## b) Express-Server

- Erstellen Sie einen Express-Server
- Fügen Sie die Middlewares zum Parsen von JSON- und URL-Parametern hinzu: (`express.json()`, `express.urlencoded()`)

## c) REST-Endpoints

Implementieren Sie alle gängigen REST-Endpoints für die Entität `Character`:

- /characters `GET`, `POST`
- /characters/:id `GET`, `PUT`, `PATCH`, `DELETE`
- Verwenden Sie REST Client oder Postman um alle Endpunkte zu testen und speichern Sie die http-Datei oder Postman Collection.

## d) Logging

- Implementieren Sie eine Logging-Middleware, die jeden Request wie folgt loggt: `{{DATE}}: {{METHOD}} {{URL}}`
- Senden Sie mit REST Client oder Postman Requests und überprüfen Sie im Terminal des Servers das Logging.

## e) Error-Handling

- Fügen Sie eine Middleware hinzu, die eine `JSON`-Response für nicht gefundene Routen zurückgibt. Senden Sie auch den korrekten HTTP-Statuscode zurück. Testen Sie die Middleware mit REST Client oder Postman, durch den Aufruf eines nicht implementierten Endpoints.
- Implementieren Sie eine Error-Middleware, die alle Fehler abfängt und in der Konsole loggt. Als Response soll eine generische Fehlermeldung und der korrekte Status-Code für `InternalServerError` gesendet werden.
- Implementieren Sie eine Route zum Testen eines Fehlers z.B. unter `/error`. Übergeben Sie dort einfach einen `Error` der `next`-Methode.
- Erweitern Sie die REST-Routen so, dass mögliche Fehler in der Implementierung oder zur Laufzeit sicher abgefangen und mit `next` weitergegeben werden.
