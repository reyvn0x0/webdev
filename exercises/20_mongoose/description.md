[Zurück zur Übersicht](../README.md)

# Übung 20: Mongoose

In dieser Übung wird eine Webshop als REST-API mit mehreren Mongoose-Schemas implementiert.

## a) Schema Definition

Definieren Sie die folgenden Schemas inklusive Models in der Datei `model.js`

- Category
  - name: String, required
  - products: Array aus Referenzen zu Product
- Product
  - name: String, required
  - rating: Number, defaults to null
- Rating
  - product: Referenz zu Product
  - value: Number, required

## b) Routen

Unter `/reset` ist bereits eine Route implementiert, um die Datenbank zu füllen.

- `GET` /products: Gibt alle Produkte aus.
- `POST` /products/:id/ratings:
  - Überprüft ob die ProductID existiert
  - Fügt ein neues Rating hinzu
  - Aktualisiert beim zugehörigen Produkt den neuen Durchschnitt der zugehörigen Ratings
  - Gibt das aktualisierte Product-Dokument zurück
- `GET` /categories:
  - Geben Sie alle Kategorien aus
  - Nutzen Sie `populate` um die IDs in `products` mit Dokumenten zu ersetzen
  - Nutzen Sie `.map()` um die `_id`-Felder in `id` umzubenennen und geben Sie nicht alle Felder aus dem Dokument aus.
