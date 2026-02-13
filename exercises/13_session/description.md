[Zurück zur Übersicht](../README.md)

# Übung 13: Session

In dieser Übung soll unsere Früchte-API um einen Einkaufskorb mit einem Session-State erweitert werden.

## a) Session-Middlewares

- Fügen Sie die Abhängigkeit `express-session` hinzu.
- Initialisieren Sie die Middleware des npm-Pakets `express-session`
- Schreiben Sie eine eigene Middleware, die überprüft ob in der Session bereits ein `Key` für den Warenkorb z.B. `cart` existiert. Falls dieser noch nicht vorhanden ist, soll er mit einem leeren Array initialisiert werden.

## b) Cart-Endpoints

Implementieren Sie folgende Endpunkte für den Warenkorb

- `GET` /cart  
  Soll die Einträge des Warenkorbs der Session zurückgeben
- `POST` /cart  
  Falls eine gültige ID für eine Frucht im Body übergeben wird, soll diese dem Warenkorb hinzugefügt werden.
- `DELETE` /cart  
  Soll den ganzen Warenkorb leeren.
- Testen Sie die Endpunkte mit REST Client oder Postman und experimentieren Sie auch mit der Session-Zeit.
