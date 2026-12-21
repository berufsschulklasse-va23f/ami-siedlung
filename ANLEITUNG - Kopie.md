# Anleitung: AMI-Siedlung-Website kostenlos auf GitHub veröffentlichen

Diese Anleitung ist für Anfänger. Ihr braucht nur einen Browser, kein Programm installieren.
Dauer beim ersten Mal: ca. 20–30 Minuten.

---

## Was ist in der ZIP-Datei?

| Datei / Ordner | Wofür? |
|---|---|
| `index.html` | Die Hauptseite mit allen 4 Themenblöcken und Vorher-Nachher-Bildern |
| `quellen.html` | Seite für Quellen, Bildnachweise und Hinweis zum Schulprojekt |
| `style.css` | Aussehen (Farben, Schrift). Normalerweise nicht ändern |
| `script.js` | Menü auf dem Handy und Damals-Heute-Vergleiche. Nicht ändern |
| `bilder/` | Ordner für alle Fotos. Darin liegen Platzhalter-Bilder |
| `ANLEITUNG.md` | Diese Anleitung |

Alles, wo **TODO** steht, ist ein Platzhalter und muss von euch ersetzt werden.

---

## Schritt 1: ZIP-Datei entpacken

1. ZIP-Datei herunterladen.
2. Rechtsklick → **„Alle extrahieren…“** (Windows) bzw. Doppelklick (Mac).
3. Ihr habt jetzt einen Ordner `ami-siedlung` mit den Dateien oben.
4. Zum Testen: Doppelklick auf `index.html`. Die Seite öffnet sich im Browser.

## Schritt 2: GitHub-Konto anlegen (nur eine Person, z. B. Jannis)

1. Gehe auf **https://github.com** → oben rechts **„Sign up“**.
2. E-Mail, Passwort und einen **Benutzernamen** eingeben.
   - Der Benutzername steht später im Link! Also etwas Sinnvolles wählen,
     z. B. `ami-siedlung-projekt` oder euren eigenen Namen.
3. E-Mail-Adresse bestätigen (Code aus der E-Mail eingeben).
4. Das kostenlose Konto („Free“) reicht völlig.

## Schritt 3: Repository (Projektordner) erstellen

1. Eingeloggt oben rechts auf **„+“** → **„New repository“**.
2. **Repository name:** z. B. `ami-siedlung`
3. **Public** auswählen (wichtig: nur öffentliche Repositorys bekommen kostenlos eine Website).
4. Haken bei **„Add a README file“** setzen.
5. Unten auf **„Create repository“** klicken.

## Schritt 4: Dateien hochladen

1. Im neuen Repository auf **„Add file“** → **„Upload files“**.
2. Den **Inhalt** des Ordners `ami-siedlung` (also `index.html`, `quellen.html`, `style.css`,
   `script.js`, `ANLEITUNG.md` **und** den Ordner `bilder`) in das Browserfenster ziehen.
   - Wichtig: Nicht den Ordner `ami-siedlung` selbst hineinziehen, sondern die Dateien darin.
     `index.html` muss ganz oben im Repository liegen.
   - Den Ordner `bilder` könnt ihr einfach mit hineinziehen (geht in Chrome, Edge und Firefox).
3. Unten auf den grünen Knopf **„Commit changes“** klicken.
4. Prüfen: In der Dateiliste müssen jetzt `index.html` und der Ordner `bilder` zu sehen sein.

## Schritt 5: Website einschalten (GitHub Pages)

1. Im Repository oben auf **„Settings“** (Zahnrad).
2. Links im Menü auf **„Pages“**.
3. Unter **„Build and deployment“** → **Source:** „Deploy from a branch“.
4. Unter **Branch:** `main` auswählen, daneben `/ (root)` → **„Save“**.
5. 1–3 Minuten warten, dann die Seite neu laden. Oben erscheint:
   **„Your site is live at https://BENUTZERNAME.github.io/ami-siedlung/“**
6. Auf den Link klicken – fertig, die Website ist online!

## Schritt 6: Link für die Schulwebsite

Der Link sieht so aus:

```
https://BENUTZERNAME.github.io/ami-siedlung/
```

(BENUTZERNAME = euer GitHub-Name, `ami-siedlung` = Name des Repositorys)

Diesen Link gebt ihr an eure Lehrkraft bzw. die Person, die die Schulwebsite pflegt.
Der Link bleibt gleich, auch wenn ihr später noch Texte ändert.

---

## Schritt 7: Die Gruppe mitarbeiten lassen

**Möglichkeit A (empfohlen): Jeder bekommt Zugriff**
1. Die anderen drei legen sich auch ein kostenloses GitHub-Konto an (Schritt 2).
2. Im Repository: **Settings** → **Collaborators** → **„Add people“**.
3. Benutzernamen der anderen eingeben und einladen.
4. Die anderen nehmen die Einladung per E-Mail an.

**Möglichkeit B:** Die anderen schicken ihre Texte und Bilder an eine Person, die sie einträgt.

---

## Schritt 8: Texte ändern

1. Im Repository auf **`index.html`** klicken.
2. Rechts oben auf das **Stift-Symbol** ✏️ („Edit this file“).
3. Mit **Strg + F** (Mac: Cmd + F) nach `TODO` suchen und den Platzhalter durch euren Text ersetzen.
   - Jeder Themenblock ist mit einem Kommentar markiert, z. B. `THEMENBLOCK 1`.
   - **Nur den Text zwischen den spitzen Klammern ändern**, z. B.:
     `<p>TODO: Text.</p>` → `<p>Die Siedlung wurde ... gebaut.</p>`
   - Die Zeichen `<p>`, `</p>`, `<details>` usw. bitte stehen lassen.
4. Grüner Knopf **„Commit changes…“** → nochmal **„Commit changes“**.
5. Nach ca. 1–2 Minuten ist die Änderung auf der Website sichtbar
   (evtl. Seite mit **Strg + F5** neu laden).

### Einen aufklappbaren Text hinzufügen

Diesen Block kopieren und unter einen anderen `</details>` einfügen:

```html
<details>
  <summary>Überschrift, die man anklickt</summary>
  <p>Text, der beim Aufklappen erscheint.</p>
</details>
```

Für einen neuen Absatz einfach ein weiteres `<p>...</p>` schreiben.

### Sonderzeichen

Umlaute (ä, ö, ü, ß) könnt ihr ganz normal schreiben. Nur das Zeichen `&` bitte als `&amp;` schreiben
und `<` als `&lt;`.

---

## Schritt 9: Bilder einfügen

1. Im Repository auf den Ordner **`bilder`** klicken.
2. **„Add file“** → **„Upload files“** → Foto hineinziehen → **„Commit changes“**.
   - Tipp: Dateinamen ohne Leerzeichen und Umlaute, z. B. `siedlung-1960.jpg`.
   - Fotos vorher verkleinern (max. ca. 1500 Pixel breit), damit die Seite schnell lädt.
3. Dann `index.html` bearbeiten (Stift-Symbol) und den Dateinamen ändern, z. B.
   `bilder/kino-damals.svg` → `bilder/kino-damals.jpg`
4. Auch den Text bei `alt="..."` anpassen (kurze Beschreibung des Bildes).

**Vorher-Nachher-Bilder:** Am besten zwei Fotos vom gleichen Standort und mit gleichem Ausschnitt
(z. B. altes Foto suchen und heute an derselben Stelle selbst fotografieren).
Die Vergleiche (Kino, Gericht, Supermarkt, Straße) stehen im Abschnitt „Heute“. Für einen weiteren Vergleich einen ganzen `<figure class="vergleich">...</figure>`-Block kopieren.

**Titelbild:** liegt als `bilder/titelbild.jpg` im Ordner. Zum Austauschen einfach ein neues Foto mit genau diesem Namen hochladen.

---

## Wichtig: Urheberrecht und Datenschutz

- Nur eigene Fotos oder Bilder mit freier Lizenz (z. B. Wikimedia Commons) verwenden
  und auf der Seite `quellen.html` angeben.
- Keine Fotos von erkennbaren Personen ohne deren Erlaubnis.
- Keine privaten Adressen oder Telefonnummern auf die Seite schreiben.
  Fragt eure Lehrkraft, welche Angaben in den Hinweis/das Impressum gehören.
- Alle Inhalte sind öffentlich im Internet sichtbar.

---

## Wenn etwas nicht klappt

| Problem | Lösung |
|---|---|
| Link zeigt „404“ | 2–5 Minuten warten. Prüfen, ob `index.html` direkt im Repository liegt (nicht in einem Unterordner). |
| Seite sieht ohne Farben aus | `style.css` liegt nicht neben `index.html` oder wurde nicht hochgeladen. |
| Bild wird nicht angezeigt | Dateiname in `index.html` genau prüfen, auch Groß-/Kleinschreibung (`Foto.JPG` ≠ `foto.jpg`). |
| Änderung nicht sichtbar | 1–2 Minuten warten und Seite mit Strg + F5 neu laden. Unter **Actions** sieht man, ob die Veröffentlichung noch läuft. |
| Etwas kaputt gemacht | Auf die Datei klicken → **„History“** → alte Version ansehen und den Text von dort zurückkopieren. |
