# SENH Thai Massage

Eigenständige Next.js-Seite für den animierten SENH Thai Massage Web-Spot.

## Lokal starten

```bash
pnpm install
pnpm dev
```

Die Seite ist lokal unter `/` und `/senh` erreichbar.

## Netlify

Das Projekt ist für Netlify vorbereitet.

- Build command: `pnpm build`
- Publish directory: `.next`
- Plugin: `@netlify/plugin-nextjs`

Eine Datenbank wird aktuell nicht benötigt. Falls später Formulare, Buchungen oder Login dazukommen, verwenden wir Supabase.
