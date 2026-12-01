# fewokratie

Eine mobile Abstimmung über Ferienwohnungen. Die fünf Teilnehmenden wählen ihren Namen und können mehrere Unterkünfte markieren. Erneutes Speichern ersetzt die bisherige Auswahl für diesen Namen. Eine leere Auswahl nimmt alle bisherigen Stimmen zurück.

## Optionen eintragen

Die Liste `options` in [docs/config.js](docs/config.js) enthält die Unterkünfte. Ein Eintrag sieht so aus:

```js
{
  id: 'haus-am-see',
  title: 'Haus am See',
  url: 'https://example.com/haus-am-see',
  price: 1250,
  details: ['Ganzes Ferienhaus', 'Privater Pool'],
  photos: [['./images/haus-am-see.jpg', 'Außenansicht des Hauses']],
}
```

Jede ID muss eindeutig sein und mit der Unterkunft verknüpft bleiben. Für eine neue, unabhängige Abstimmung einen neuen Wert für `pollId` setzen.

Die Karten verwenden `price` als Gesamtpreis in Euro und berechnen den Preis pro Person anhand der Namensliste. `details` enthält die Stichpunkte. Unter `photos` stehen die Bildpfade und Alternativtexte.

## Gemeinsame Stimmen speichern

GitHub Pages liefert statische Dateien aus. Die Stimmen landen über die Data API in einem Supabase-Projekt.

1. In Supabase ein Projekt anlegen und [supabase/schema.sql](supabase/schema.sql) im SQL Editor ausführen.
2. Projekt-URL und Publishable Key in [docs/config.js](docs/config.js) eintragen. Den Publishable Key aus dem Connect-Dialog oder den Projekteinstellungen verwenden.
3. Die veröffentlichte Seite mit zwei Browsern öffnen und prüfen, ob eine gespeicherte Auswahl nach dem Laden im zweiten Browser erscheint.

Die Namensauswahl ist öffentlich zugänglich. Wer die Seite öffnet, kann die Auswahl unter jedem der fünf Namen ändern.

[Supabase Data API](https://supabase.com/docs/guides/api) · [Supabase API-Schlüssel](https://supabase.com/docs/guides/getting-started/api-keys)

## GitHub Pages

Das Repository auf GitHub hochladen. Unter **Settings → Pages** als Quelle **Deploy from a branch** wählen und `master` mit dem Ordner `/docs` auswählen. GitHub zeigt die veröffentlichte URL in den Pages-Einstellungen an.

[GitHub Pages einrichten](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Lokal ausprobieren

[docs/index.html](docs/index.html) direkt im Browser öffnen. Die Seite startet im lokalen Testmodus. Stimmen bleiben im selben Browser. Wenn der Browser den lokalen Speicher blockiert, bleiben die Stimmen bis zum Neuladen erhalten.

Mit `python -m http.server 8000 --bind 127.0.0.1 --directory docs` lässt sich die Seite auch unter `http://127.0.0.1:8000` testen. Unter localhost wird eine eingetragene Supabase-Konfiguration verwendet. Solange die Konfiguration leer ist, startet auch dort der lokale Testmodus.
