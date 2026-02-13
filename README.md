# Web-Development-Backend Übungen

Prof. Dr. Toennissen

Willkommen zu den Übungen von Web-Development Backend

Bitte lesen Sie dieses Dokument vollständig und aufmerksam bevor Sie mit den Aufgaben anfangen.

[Zu den Aufgabenbeschreibungen](exercises/README.md)

## Requirements

Installieren Sie bitte:

- NodeJS mit npm (LTS Version):
  - https://nodejs.org/
- eine Web-Entwicklungsumgebung Ihrer Wahl (Empfehlung: Visual Studio Code):
  - https://code.visualstudio.com/download
- GIT
  - https://git-scm.com/downloads
- MongoDB Community Server (alternativ: Docker & Docker-Compose)
  - https://www.mongodb.com/try/download/community
- MongoDB Compass oder Robo3T (Free Edition)
  - https://www.mongodb.com/try/download/compass
  - https://robomongo.org/download
- REST Client (Visual Studio Code Plugin) oder Postman
  - https://marketplace.visualstudio.com/items?itemName=humao.rest-client
  - https://www.postman.com/downloads/

*Wie kannn ich kontrollieren, ob alles richtig installiert ist?*
- **NodeJS**: Öffne ein Terminal und führe denn Befehl `node -v` aus. Bei Fehlern kontrolliere, dass die Systemvariable `Path` den Installationspfad von NodeJS beinhaltet. Start dein Terminal neu.
- **GIT**: Öffne ein Terminal und führe denn Befehl `git --version` aus. Bei Fehlern kontrolliere, dass die Systemvariable `Path` den Installationspfad von Git beinhaltet. Start dein Terminal neu.
- **Visual Studio Code**, **MongoDBCompass** und **Postman**: Diese Programme sind Desktopanwendungen und sollten im Startmenü deines Systems auftauchen. Manchmal hilft nur ein Neustart.

## Nützlich Plugins für VSCode

- **Preview** Um HTML- und Markdown-Dateien in VSCode auch gerendert anzeigen zu können, werden zusätzliche Plugins benötigt. Über das Plugin Symbol links können diese installiert werden. Beispielsweise `HTML Preview`, `Preview`, oder `Browser Preview`.
- `open in browser` um HTML Dateien mit Rechtsklick im Browser zu öffnen.

## Repository klonen

Clonen Sie das GIT-Repository auf Ihren lokalen Rechner.

Öffnen Sie ein Terminal (cmd, powershell, git-bash) in dem Ordner, in den Sie das Repository clonen wollen (z.B. `D:\Data\HDM\Web-Development`).

```bash
git clone https://gitlab.mi.hdm-stuttgart.de/fridtjof/web-development-backend.git
```

Das Repository befindet sich jetzt unter `{Angegebener Pfad}\Web Development Backend`. Öffnen Sie den Ordner des Repositories (also den übergeordneten Ordner dieser Ordner) mit Ihrer IDE (VSCode: Datei / Öffnen -> Ordner anwählen)

Pullen Sie **vor jeder** Übungsstunde das Repository um Änderungen und Musterlösungen zu erhalten

```bash
git pull
```

## Ordnerstruktur

Im Repository finden Sie folgende Ordner.

`./examples`: Code-Beispiele aus den Folien

`./exercises`: Übungsaufgaben und Aufgabenstellungen

`./mongodb`: Utilities zur Verwendung der MongoDB und ein Restaurant-Dataset

`./slides`: Folien zur Vorlesung

## Aufgaben

Zu jeder Aufgabe gibt es eine Markdown-Datei mit der Aufgabenstellung und Hinweisen. [Hier](exercises/README.md) ist der Einstiegspunkt für die Übungsaufgaben. Die Markdown-Dateien können Sie direkt im Browser über Gitlab oder in VSCode mit einem entsprechend Plugin betrachten.

Arbeiten Sie direkt in dem Ordner `exercise` der jeweiligen Aufgabe. Je nach Aufgabe ist dieser Ordner leer oder beeinhaltet schon vorgegebene Implementierung und Platzhalterdateien.

Die Lösungen werden in der Regel zur nächsten Vorlesungsstunde im Repository hinzugefügt. Neben dem `exercise`-Ordner der Aufgabe gibt es dann einen `solution`-Ordner mit einer Musterlösung.

## MongoDB

### Lokale Installation

Wenn Sie den MongoDB-Community Server installiert haben, starten Sie folgendes Script:

```terminal
./mongodb/start-mongodb.sh
```

### Docker

Wenn Sie die MongoDB über Docker starten möchten

```
cd ./mongodb/docker && docker-compose up
```

### Restaurant Dataset einspielen

```terminal
node ./mongodb/import-restaurants.js
```
