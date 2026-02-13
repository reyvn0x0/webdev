[Zurück zur Übersicht](../README.md)

# Übung 22: SocketIO

In dieser Übung wird ein kleines Chat-Programm geschrieben. Ähnlichkeiten im Design zu einer bekannten App sind rein zufällig ;)

## a) Starten und Todos fixen

Starte den Server und öffne `localhost:3000` im Browser. In den Browser-Dev-Tools solltest du in der Konsole erstmal einen Fehler sehen.

Das Grundgerüst der App steht bereits, allerdings sind noch einige Todos im Client `index.html` und auf dem Server `app.js` offen.

## b) Anwendung testen

Wenn du alle Todos richtig gelöst hast, solltet du zwischen den Räumen wechseln und Nachrichten schreiben können. Deine eigenen Nachrichten werden grün und rechtsbündig, alle anderen weiß und linksbündig dargestellt. Wenn du den Tab neu lädst, sollten die Nachrichten noch vorhanden sein, aber deine eigenen nichtmehr grün dargestellt werden. Überlege warum?

## c) Optionale Erweiterungen

Wenn du noch etwas weiter programmieren möchtest, könntest du die Anwendung erweitern. Hier ein paar Vorschläge:

- Datum bei Nachrichten mit speichern und im Frontend darstellen. Mit [dayjs](https://www.npmjs.com/package/dayjs) kannst du das Datum schön formatieren.
- Jeder SocketID beim Verbindungsaufbau einen automatischen Nickname zuweisen und diesen ebenfalls in den Nachrichten darstellen.
- Räume und Nachrichten persistent mit Mongoose anstatt dem `ROOMS`-Array speichern
- Clientseitige Erstellung von Räumen ermöglichen
- Einen Mini-Bot schreiben, der zu jeder Nachricht vom Client automatisch ein Emoji zurücksendet
