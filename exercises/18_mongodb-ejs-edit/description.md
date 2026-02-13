[Zurück zur Übersicht](../README.md)

# Übung 18: MongoDB & EJS (Restaurants bearbeiten)

Das kleine Web-Frontend mit einer Suchmaske auf die Restaurant-Datenbank soll erweitert werden, um die Restaurants zu ändern. Teile des dafür nötigen Codes sind bereits vorgegeben (siehe weiter unten).

Bei jeder Tabellenzeile soll ein "edit"-Button angezeigt werden.  Beim Drücken des "edit"-Buttons wird die HTML-Tabelle aller Restaurants neu geladen und in der Zeile des entsprechenden Restaurants werden die Daten als Input-Felder statt Text angezeigt.  
Zudem soll in dieser Tabellenzeile statt "edit" ein "save" und "cancel"-Button angezeigt werden. "save" schickt die Daten in den Input-Feldern zum Backend und speichert sie in MongoDB. "cancle" lädt die Tabelle ohne Input-Felder neu.


- Schreibe das `restaurants.ejs` Template so um dass für das gerade bearbeitete Restaurant die Daten als Input-Felder statt Text ausgegeben werden.
  - Die ID des gerade bearbeiteten Restaurants ist im Template unter der Variable `editId` verfügbar. Diese ID wird von der `edit()`-Funktion als Queryparameter zum Backend geschickt und von dem `GET /restaurants` Endpoint zum EJS-Template weiter gegeben. `edit()` ist in der Vorlage bereits implementiert.
  - Die Input-Felder sollten in HTML in etwa so aussehen: `<input type="text" name="street" value="<%= elem.street %>">`. Wobei das `name`-Attribut den Namen des jeweiligen Feldes und das `value`-Attribut den Wert enthalten sollte.
  - Das bearbeitete Restaurant sollte Input-Felder für die Attribute `name`, `street`, `building`, `cuisine` und `borough` haben.
  - Der "edit"-Button soll beim click die JavaScript-Funktion `edit('<%= elem._id %>')` aufrufen. Diese Funktion ist in der Vorlage bereits vorhanden. Der Parameter soll die ID des Restaurants sein zu dem die Input-Felder angezeigt werden sollen (also der Wert der im `editId` Queryparameter zum Backend geschickt wird).
  - Der "save"-Button soll beim click `save('<%= elem._id %>')` aufrufen, der "cancel"-Button `read()` (ohne ID). Beide Funktionen sind in der Vorlage bereits implementiert.
  - Das Ergebnis sollte in etwa so aussehen:
    ![Vorschau](list.png)
    ![Vorschau](list-with-inputs.png)
- Implementiere den Endpoint `PATCH /restaurants/:id`. Er soll im Request Body neue Werte für die Felder `name`, `street`, `building`, `cuisine` und `borough` akzeptieren und das Restaurant mit der entsprechenden ID ändern. Als Ergebnis soll der Text "Update successful" zum Browser zurück geschickt werden. Dieser Endpoint wird von der `save()`-Funktion des Frontends benutzt um die Daten der Input-Felder zu speichern.