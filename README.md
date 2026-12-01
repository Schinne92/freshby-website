# Freshby-Website

Website für https://freshby.de: Startseite, Impressum und Datenschutz.

- Vite und React, Animationen aus [React Bits](https://github.com/DavidHDev/react-bits) (`src/reactbits/`, Lizenz in `THIRD_PARTY_NOTICES.md`).
- Startseite: `index.html` und `src/Home.tsx`.
- Impressum und Datenschutz: Text in `content/*.md`. Er wird beim Bauen fest ins HTML geschrieben (`vite.config.ts`), die Seiten brauchen kein JavaScript.
- Keine Cookies, kein Tracking, keine Schriften oder Skripte von fremden Servern.

```bash
npm install
npm run dev      # Vorschau mit Neuladen
npm run build    # fertige Seite in dist/
```

Die Datenschutzerklärung gilt auch für die Android-App. Die App verlinkt https://freshby.de/datenschutz/.
