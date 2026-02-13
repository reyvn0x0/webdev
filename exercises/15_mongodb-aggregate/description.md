[Zurück zur Übersicht](../README.md)

# Übung 15: MongoDB Aggregate

- Erstellen sie eine `restaurants` Collection und befüllen diese mit den Daten aus `/mongodb/datasets/restaurants.json`. Dies geht ganz einfach über MongoDB Compass.

- Endpoints
  - `GET /restaurants`: Geben sie alle Restaurants gefiltert nach dem im body übergebenen `cuisine` und `zipcode`. Außerdem soll nur `name`, `street`, `zipcode` und `cuisine` ausgegeben werden.

  - `GET /areas`: Dieser Endpoint soll `cuisine` aus dem HTTP-Query zum Filtern verwenden und die Restaurants nach Postleitzahlen gruppieren sowie die Anzahl der Restaurants pro Postleitzahl und ihre Durchschnittsbewertung anzeigen. Das Ergebnis sieht wie folgt aus:
    - Die Ausgabe soll nach der Durchschnittsbewertung absteigend sortiert sein.
    - **Tipp** Sie benötigen `$match, $project, $group` und `$sort`

```json
[
  {
    "_id": "10104",
    "count": 1,
    "avg_score": 23
  },
  {
    "_id": "11411",
    "count": 1,
    "avg_score": 22.166666666666668
  }
]
```

  
