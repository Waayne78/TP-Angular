# TP5 — Yu-Gi-Oh Explorer (REST, architecture pro)

API : [YGOPRODeck](https://db.ygoprodeck.com/api/v7) — sans clé.

## Lancer

```bash
npm install
npm start
```

## Checklist

- [x] Modèles séparés + barrel `models/index.ts`
- [x] `CardApiService` (HTTP pur, `HttpParams`)
- [x] `FilterService` (état filtres, signals)
- [x] `CollectionService` (deck + `localStorage` + `effect`)
- [x] `environment.ts` pour l'URL API
- [x] Pages liste / détail `/carte/:id` / deck `/deck`
- [x] Thème sombre Yu-Gi-Oh

## Pour aller plus loin

- [ ] Pagination « charger plus » (`offset`)
- [ ] Recherche avec `debounceTime(300)`
- [ ] `ChangeDetectionStrategy.OnPush`
- [ ] `ArchetypeService` (4ᵉ service)
- [ ] Stats du deck (`computed`)
