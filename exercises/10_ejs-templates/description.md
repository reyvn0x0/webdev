[Zurück zur Übersicht](../README.md)

# Übung 10: EJS Templates

In dieser Übung werden Früchte nicht als REST-API, sondern in Form von EJS-Templates direkt als HTML gerendert.

![Vorschau](solution.png)

- Installieren Sie `ejs` als Dependency.
- Setzen Sie im express Server EJS als ViewEngine.
- `GET` /fruits
  - Erstellen Sie ein EJS-Template.
  - Geben Sie alle Früchte als Liste aus.
  - Jede Frucht soll als Link auf die Detail-Route zeigen.
- `GET` /fruits/:id
  - Erstellen Sie ein EJS-Template.
  - Fügen Sie einen Zurück-Link zur Liste der Früchte hinzu.
  - Geben Sie den Namen der Frucht als Überschrift aus.
  - Erstellen Sie eine Tabelle mit allen Einträgen der Frucht (ID, Name, Color)
- Fügen Sie das Stylesheet aus dem `/static`-Ordner in den EJS-Templates hinzu.
- **Tipp:** Das Stylesheet kann nicht als relativer Pfad hinzugefügt werden. Überlegen Sie warum und implementieren Sie dann eine Lösung.
- Testen Sie ihre Anwendung im Browser.
