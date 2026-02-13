[Zurück zur Übersicht](../README.md)

# Übung 21: Websockets

In dieser Übung bauen wir eine kleine Uhr, welche die lokale Zeit und über Websockets die Serverzeit anzeigt.

## a) Server

Der Websocket-Server wurde bereits initialisiert. Nutzen Sie die Methode `setInterval()` um bei einer neuen Websocket-Verbindung die Serverzeit einmal pro Sekunde zu senden.

## b) Client

Unter `localhost:3000` können Sie den Websocket-Client testen. Implementieren Sie eine Verbindung mit dem browserinternen `WebSocket`-Klasse. Nutzen Sie das `onmessage`-Event, um im HTML die lokale und die serverseitige Zeit anzuzeigen.
