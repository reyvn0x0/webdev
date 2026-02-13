[Zurück zur Übersicht](../README.md)

# Übung 11: EJS Search

In dieser Übung soll eine kleine Personen-Datenbank inkl. Filter-Funktion und der Verwendung von EJS-Templates erstellt werden.

![Vorschau](solution.png)

## a) Template

- Erweitern Sie das Template `characters.ejs`. Unterhalb des Suchformulars soll eine Tabelle ausgegeben werden, die eine Spalte mit dem Bild und eine mit dem Namen des Characters ausgibt. Das Bild wird zunächst noch nicht funktionieren.
- Testen Sie die Ausgabe, indem Sie im Browser die entsprechende URL aufrufen.

## b) Query-Parameter Filtering

- Erweitern Sie den Endpoint so, dass optionale Query-Parameter die Ausgabe filtern. Es können die Query-Parameter `name` und `show` übergeben werden.
- Prüfen Sie über den Browser, ob das Filtering funktioniert.

## c) Response-Mapping

- Transformieren Sie die Response so, dass Sie für das EJS-Template für jeden Character eine URL zum Bild bekommen und verwenden Sie diesen Key im Template. Der express-Server liefert bereits über `/images` die Bilder aus dem `image`-Ordner aus.
- Testen Sie im Browser ob die Bilder korrekt angezeigt werden.
