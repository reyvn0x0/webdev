[Zurück zur Übersicht](../README.md)

# Übung 03: NodeJS & npm

In dieser Übung soll mit der Hilfe von verschiedenen npm-Paketen eine kleiner Logger programmiert werden. Dieser soll sowohl in eine Text-Datei als auch farbig in das Terminal schreiben.

## a) Initialisierung

Navigieren Sie mit dem Terminal in den Ordner `exercise` und Initialisieren Sie ein neues npm-Projekt:

```bash
npm init
```

## b) Abhängigkeiten installieren

Fügen Sie die Dependencies `chalk`, `fs-extra`, `lodash` und `uuid` hinzu.

```bash
npm install
```

*Hinweis: `npm install` installiert alle Pakete, die bereits in der `package.json` stehen. `npm install <package-names>` installiert neue Pakete und schreibt sie in die `package.json`.*

Fügen Sie `nodemon` als Dev-Dependency hinzu.

```bash
npm install -D
```

*Hinweis: Das Flag `-D` speichert das Paket als DevDependency.*

## c) npm-Script

Fügen Sie in der `package.json` unter dem Eintrag `scripts` zwei Shortcut-Skripte hinzu:

- Das Skript `"start"` soll `node index.js` ausführen.
- Das Skript `"nodemon"` soll `nodemon index.js` ausführen.

Testen Sie die beiden Skripte. In der Konsole sollte jede Sekunde "not implemented" ausgegeben werden. Nodemon beobachtet Dateisystemänderungen und startet `index.js` nach jeder Änderung direkt neu. Beim Entwickeln ist so ein Hot-Reload sehr praktisch.

## d) Programmierung

![Vorschau](solution.png)

Verwenden Sie `import` statt `require()` um Pakete für die folgenden Aufgaben zu importieren. Das Paket `chalk` funktioniert sonst nicht korrekt (zumindest Version 5, Version 4 geht nur mit `require()`).

- Implementieren Sie die Methode `getRandomLogLevel()`. Diese soll einen zufälligen Eintrag aus dem Array `LOG_LEVELS` zurückgeben. Verwenden Sie dazu die Methode `random()` aus dem Package `lodash`.
- Implementieren Sie die Methode `getRandomUuid()`. Diese soll eine zufällig generierte UUID Version 4 zurückgegeben. Verwenden Sie dazu die Methode `v4()` aus dem Package `uuid`.
- Implementieren Sie die Methode `log()` so, dass sie einen String mit dem aktuellen Datum als ISO-String, dem Log-Level und einer zufälligen UUID ausgibt.
  - Im Terminal (console) soll das Datum grau und das Log-Level abhängig vom Wert (z.B. rot bei error) gefärbt sein. Nutzen Sie dafür das Paket `chalk`.
  - Parallel zum Terminal soll auch in die Datei `log.txt` geschrieben werden. Nutzen Sie dazu die asynchrone Methode `appendFile()` aus dem Paket `fs-extra`. Den Pfad zur Datei können Sie mit der Variable `import.meta.dirname` (oder `__dirname` für CommonJS) und der Methode `join()` aus dem Core-Paket `path` generieren.

## e) Überlegung

Betrachten Sie sowohl die Dateien `package.json` und `package-lock.json`, als auch den Ordner `node_modules`.

- Was fällt Ihnen bezüglich der Anzahl der installierten Dependencies auf?
- Welche Vor- und Nachteile fallen Ihnen im Bezug auf externe Abhängigkeiten ein? Wenn Sie sich das Paket [lodash](https://www.npmjs.com/package/lodash) auf npm ansehen, wie können die Statistiken die Vor- bzw. Nachteile beeinflussen? Überlegen Sie dies gemeinsam mit anderen Kommiliton*innen, schreiben Sie sich diese in Stichpunkten auf und besprechen Sie Ihre Überlegungen anschließend mit einem/einer Tutor*in.
