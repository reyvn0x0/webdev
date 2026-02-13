[Zurück zur Übersicht](../README.md)

# Übung 17: MongoDB & EJS

In dieser Übung soll ein kleines Web-Frontend mit einer Suchmaske auf die Restaurant-Datenbank zugreifen, um die Restaurants zu filtern.

## a) Datenbank Query

- Zunächst wird der Endpoint `/restaurants` implementiert.
- Bauen Sie ein komplexes MongoDB-Query mit `Aggregate`, das die QueryParameter `cuisine` und `borough` aus dem HTTP-Request zum Filtern der Restaurants verwendet.
- **Tipp** Nutzen Sie `$regex` im MongoDB-Query.
- Die Restaurants sollen nach ihrem durchschnittlichen Score sortiert erscheinen.
- Nutzen Sie eine möglichst effiziente Mischung aus Datenbank-Projektionen und In-Memory-Projektion (`Array.map(...)`), um folgende Felder auszugeben: `name, street, building, cuisine, borough, avg_score, last_grade`
- Geben Sie zunächst das MongoDB-Ergebnis als JSON-Response zurück und testen Sie dies mit REST Client oder Postman.

## b) EJS-Template

- Wenn das MongoDB-Query funktioniert und mit REST Client oder Postman erfolgreich getestet wurde, kann die Rückgabe nun auf ein EJS-Template umgebaut werden.
- Wenn das Backend im Browser aufgerufen wird, erscheint unter dem Root `/` die Datei `index.html`. Diese beinhaltet ein kleines Suchformular und sendet einen HTTP-Request auf `/restaurants` und erwartet als Antwort HTML.
- Schreiben Sie ein EJS-Template, das die Restaurants als Tabelle ausgibt.
- Geben Sie im Backend statt der JSON-Response nun das EJS-Template aus.
- Testen Sie abschließend im Browser das Suchformular. Am Ende sollte es in etwa so aussehen:
  
  ![Vorschau](solution.png)