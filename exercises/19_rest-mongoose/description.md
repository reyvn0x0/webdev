[Zurück zur Übersicht](../README.md)

# Übung 19: REST & Mongoose

In dieser Aufgabe soll die Früchte REST-API mit Mongoose implementiert werden.

- Installieren Sie `mongoose` im Projekt.
- Defininieren Sie ein passendes Mongoose-Schema für die Früchte
- Initialisieren Sie das Mongoose-Model `Fruit` mit diesem Schema.
- Implementieren Sie die Routen. Nutzen Sie dafür das Fruit-Model und passenden Methoden. Geben Sie direkt die Response von Mongoose zurück. Testen Sie alle Routen mit REST Client oder in Postman.
  - `GET /init-db`
  - `GET /fruits`
  - `POST /fruits`
  - `GET /fruits/:id`
  - **Tipp** Mongoose wandelt automatisch Strings in ObjectIDs um.
  - `PUT /fruits/:id`
  - **Tipp** Mongoose gibt bei einem Update-Query das Dokument so zurück, wie es vor dem Update in der Datenbank lag. Wenn Sie als dritten Parameter im Options-Objekt folgendes übergeben `{ new: true }` erhalten Sie das aktualisierte Dokument.
  - `DELETE /fruits/:id`
- Übergeben Sie beim Fruit-Schema zusätzlich Schema-Options `{ timestamps: true }`. Erstellen Sie dann eine Frucht und schauen Sie sich das Dokument in der Datenbank an. Was fällt Ihnen im Vergleich von zuvor erstellten Früchten auf?
