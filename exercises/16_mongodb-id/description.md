[Zurück zur Übersicht](../README.md)

# Übung 16: MongoDB ObjectId

Hier noch einmal eine Übungsaufgabe mit den ObjectId's von MongoDB. Implementieren Sie folgende Endpoints mithilfe der Fruits Datenbank.

- Endpoints
    - `GET /fruit/:id`: Verwenden sie `findOne` mit der ID, um eine bestimmte Frucht zu finden.
    - `PUT /fruit/:id`: Verwenden Sie `findOneAndUpdate`, um eine bestimmte Frucht zu ändern. Achtung: Die Update-Daten in einem Query müssen einen Atomic-Operator wie z.B. `$set` beinhalten. `{ $set: { name, color } } `
    - `DELETE /fruit/:id`: Verwenden Sie `findOneAndDelete`, um eine bestimmte Frucht zu löschen.