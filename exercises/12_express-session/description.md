[Zurück zur Übersicht](../README.md)

# Übung 12: Express-Session

In dieser Aufgabe wird eine cookiebasierte Session genutzt, um einen Request-Counter und ein Rate-Limit zu implementieren. Rate-Limiting bedeutet, dass die Anzahl der Requests zeitabhängig limitiert wird.

- Füge Sie die Abhängigkeit `express-session` hinzu.
- Initialisieren Sie die Session-Middleware
- Implementieren Sie eine Counter-Middleware. Dem Session-Objekt soll eine Variable z.B. `count` hinzugefügt werden, falls diese noch nicht existiert. Mit jedem Request soll die Variable erhöht werden.
- Erstellen Sie eine GET-Route, die eine Nachricht mit dem aktuellen Counter zurückgibt.
- Testen Sie den Server mit REST Client, Postman oder im Browser.
- Erweitern Sie die Anwendung um eine Rate-Limit-Middleware. Die Middleware soll überprüfen, ob seit dem letzten Request mindestens fünf Sekunden vergangen sind. Falls nicht, soll eine Fehlermeldung mit der noch zu wartenden Zeit ausgegeben werden. Die Middleware soll natürlich session-basiert arbeiten, speichern Sie also den Zeitstempel des letzten erfolgreichen Requests in der Session. Achten Sie darauf, dass die Session-Zeit nicht zu kurz gewählt wird, damit das Rate-Limit auch funktionieren kann.
- Testen Sie nun das Rate-Limit mit REST Client, Postman oder im Browser.
