# SENH Thai Massage

Eigenständige Next.js-Seite für den animierten SENH Thai Massage Web-Spot.

## Inhalt

- Animierter 15-Sekunden-Webspot für SENH Thai Massage
- Schriftfreie Szenenbilder unter `public/senh/no-text`
- SENH-Logo unter `public/senh/senh-logo-white.png`
- Kontaktangaben:
  - Schönfelder Str. 12 - 34121 Kassel
  - Tel: 0159 0122 6525
  - www.senh-thai-massage.com

## Lokal starten

```bash
pnpm install
pnpm dev
```

Die Seite ist lokal unter `/` und `/senh` erreichbar.

## GitHub

Dieses Projekt ist als eigenes Git-Repository vorbereitet.

Empfohlener Repository-Name:

```bash
senh-thai-massage
```

Nach dem Anlegen des leeren GitHub-Repositories kann es so verbunden werden:

```bash
git remote add origin git@github.com:DEIN-BENUTZERNAME/senh-thai-massage.git
git push -u origin main
```

Alternativ mit HTTPS:

```bash
git remote add origin https://github.com/DEIN-BENUTZERNAME/senh-thai-massage.git
git push -u origin main
```

## Netlify

Das Projekt ist für Netlify vorbereitet.

- Build command: `pnpm build`
- Publish directory: `.next`
- Plugin: `@netlify/plugin-nextjs`
- Node: `22`
- pnpm: `11.7.0`

Deployment:

1. In Netlify ein neues Projekt aus GitHub importieren.
2. Das Repository `senh-thai-massage` auswählen.
3. Die Build-Einstellungen aus `netlify.toml` übernehmen lassen.
4. Deploy starten.

Die öffentliche Seite ist danach unter der Netlify-Domain erreichbar. Die SENH-Animation liegt auf `/` und zusätzlich auf `/senh`.

Eine Datenbank wird aktuell nicht benötigt. Falls später Formulare, Buchungen oder Login dazukommen, verwenden wir Supabase.
