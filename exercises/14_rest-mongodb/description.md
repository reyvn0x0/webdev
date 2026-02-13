[Zurück zur Übersicht](../README.md)

# Übung 14: REST & MongoDB

In dieser Übung wird die Früchte REST-API mit einer MongoDB-Datenbank verbunden.

**Bevor Sie loslegen:** Vergewissern Sie sich, dass sie MongoDB richtig installiert haben und der Service läuft! (s. "Requirements" in der [README.md](../../README.md))

- Starten sie den express Server mit MongoDB anbindung und verbinden sie MongoDBCompass.
- Installieren Sie die Abhängigkeit `mongodb`
- Implementieren Sie die nachfolgenden Routen, und testen sie jede Route mit REST Client oder Postman. Geben Sie als Express-Response das Ergebnis des Datenbank-Querys aus.
- Endpoints:
  1. `GET /create`: Erstellen sie eine Collection names `fruits` (Wenn man später auf eine Collection zugreift, welche nicht existiert erstellt MongoDB diese automatisch selbst.)
  2. `POST /insertDATA`: Verwenden sie `insertMany`, um die Datensätze aus dem `DATA`-Array in die Collection zu speichern. 
  3. `POST /oneFruit`: Verwenden Sie `insertOne`, um eine neue Frucht zu speichern. Senden Sie `name` und `color` im Request-Body.
  4. `GET /fruits`: Verwenden Sie `find`, um alle Früchte auszugeben.
  5. `GET /oneFruit/:name`: Verwenden Sie `findOne`, um eine bestimmte Frucht auszugeben.
  6. `PUT /oneFruit/:name`: Verwenden Sie `findOneAndUpdate`, um eine bestimmte Frucht zu ändern. Achtung: Die Update-Daten in einem Query müssen einen Atomic-Operator wie z.B. `$set` beinhalten. `{ $set: { name, color } } `
  7. `DELETE /oneFruit/:name`: Verwenden Sie `findOneAndDelete`, um eine bestimmte Frucht zu löschen. Hier wird die erste Frucht dieses Names gelöscht. Einen Effektiveren Weg lernen sie im laufe der Vorlesung noch kennen.
  8. `GET /dropCollection`: Verwenden Sie `drop`, um die vorhin erstellte Collection zu löschen.
- Schauen sie sich die Ergebnisse im MongoDBCompass an. 

- Zusatz: Führen sie die Endpoints nicht mit `name` durch sondern mit der `id` (Kommt später noch in der Vorlesung).