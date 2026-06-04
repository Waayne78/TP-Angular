# TP3 — Pokédex (PokéAPI)

## Lancer

```bash
npm install
npm start
```

API : [pokeapi.co](https://pokeapi.co) — aucune clé requise.

## Checklist

- [x] `provideRouter` + `provideHttpClient(withFetch())`
- [x] `withComponentInputBinding()` pour `:name` en `input()`
- [x] Liste 151 Pokémon + recherche (`computed`)
- [x] Page détail (`/pokemon/:name`)
- [x] Favoris partagés (`FavorisService` + signals)
- [x] Page `/favoris`
- [x] UI thème Pokédex (navbar, cartes, types colorés)

## Pour aller plus loin

- [ ] Persistance favoris dans `localStorage`
- [ ] Pagination « charger 151 de plus »
- [ ] Couleur de carte selon le type principal
- [ ] `debounceTime` sur la recherche
- [ ] Gestion erreur 404 (`catchError`)
