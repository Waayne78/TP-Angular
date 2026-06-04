# TP6 — DigiDex (GraphQL)

## Partie 1 — Serveur (`digidex-api/`)

```bash
cd digidex-api
npm install
npm start
```

GraphQL : http://localhost:4000

## Partie 2 — Client Angular

```bash
cd ..   # racine TP6
npm install
npm start
```

## Checklist

**Serveur**

- [x] Schéma SDL (`schema.js`)
- [x] Resolvers + `mapDigimon`
- [x] Datasource REST (`digi-api.com`)
- [x] Apollo Server standalone (`:4000`)

**Client**

- [x] Apollo Angular + `graphql.provider.ts`
- [x] `DigimonGraphqlService` (`gql`, `watchQuery`)
- [x] `FavorisService` (signals)
- [x] Liste paginée + recherche
- [x] Détail `/digimon/:id` + évolutions cliquables

## Pour aller plus loin

- [ ] Page `/favoris`
- [ ] `fetchMore` (pagination « charger plus »)
- [ ] Persistance favoris `localStorage`
- [ ] Skeleton loaders
