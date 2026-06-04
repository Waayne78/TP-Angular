# TP4 — Carnet de contacts (CRUD REST)

## Lancer

**Terminal 1 — API :**

```bash
npx json-server db.json
```

**Terminal 2 — Angular :**

```bash
npm install
npm start
```

API : `http://localhost:3000/contacts`

## Checklist

- [x] `HttpClient` : GET / POST / PUT / DELETE
- [x] Service CRUD typé (`Contact`, `NouveauContact`)
- [x] Pattern `loading` / `error` / `data` (signals)
- [x] Mise à jour locale du signal après écriture
- [x] Formulaire unique CREATE + UPDATE
- [x] Recherche locale (`computed`)

## Pour aller plus loin

- [ ] Validation email (regex)
- [ ] `catchError` dans le service
- [ ] Optimistic UI sur la suppression
- [ ] Remplacer PUT par PATCH
