# Überlegung zu Abhängigkeiten

## node_modules

In `node_modules` finden sich mehr installierte Pakete, als in der `package.json`
definiert worden sind, da die Pakete oft wieder eigene Abhängigkeiten zu
anderen Paketen haben.

## package.json und package-lock.json

Während in der `package.json` nur direkte Abhängigkeiten mit Version-Ranges
(z.B. ^1.0.0) definiert werden, sind in der `package-lock.json` alle
Abhängigkeiten in der exakten Version zum Installations-Zeitpunkt angegeben.
Diese Datei sollte in der Regel auch mit im Repository getracked werden, damit
z.B. bei Inkompatibilitäten nach Updates die exakten Versionen nachvollzogen
werden können (sozusagen ein Stand unter dem das Programm inkl. Abhängigkeiten
funktioniert haben sollte).

## Vorteile von externen Abhängigkeiten

Ob externer Programmcode besser oder schlechter als eigener ist, kommt
natürlich immer drauf an. Bei weit verbreiteten Paketen, die von einer großen
Community gepflegt werden, fließt die Expertise von viele Entwickler\*innen mit
ein, was zu einer hohen Qualität in den folgenden Bereichen führt:

- Sicherheit
- Performance
- Testabdeckung
- Verständliches Naming der API
- Resilienz, Fehlerbehandlung
- Abdeckung von Edge-Cases (Cross-Browser, Cross-Platform)
- Höhere Entwicklungsgeschwindigkeit

## Nachteile von externen Abhängigkeiten

- Maintenance: Abhängigkeiten entwickeln sich oft weiter und verändern
  manchmal auch ihre APIs. Das kann beim Update in einem Projekt zu
  Refactoring-Arbeit führen.
- Programmgröße: Oft entsteht durch Abhängigkeiten mehr Programmcode, da
  Pakete oft mehr Funktionalität bereitstellen als konkret benötigt wird.
  Durch Bundling der Anwendung und Mechanismen wie Cherry-Picking,
  Tree-Shaking kann dem entgegengewirkt werden.
- Sicherheit: Wenn bei verbreiteten Paketen Sicherheitslücken entdeckt werden,
  führt dies nicht selten zu automatisierten Angriffen, bevor die Lücken
  behoben und die abhängigen Projekte aktualisiert werden. Beispielsweise bei
  veralteten Wordpress-Installationen.

## Auf was gilt es bei Abhängigkeiten zu achten?

Vor der Installation von einem npm-Paket sollte anhand der Statistiken auf npm
überprüft werden, ob es sich für den Einsatz im Projekt eignet. Dies kann
unter anderem durch folgende Fragen überprüft werden:

- Hat das Paket viele Downloads, was auf eine große Verbreitung schließen
  lässt?
- Wird das Paket aktiv weiterentwickelt?
- Gibt es viele offene Issues und Bugs die gemeldet werden?
- Besitzt das Paket eine passende Lizenz für mein Projekt z.B. MIT?
