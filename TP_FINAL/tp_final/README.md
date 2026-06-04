# Rick & Morty Explorer

SPA Angular explorant l'API REST [Rick and Morty](https://rickandmortyapi.com) : personnages, lieux, épisodes, favoris persistants, dashboard et formulaire de contact.

## Installation et lancement

```bash
npm install
npm start
```

Ouvrir [http://localhost:4200](http://localhost:4200).

```bash
npm run build   # compilation production
```

## Fonctionnalités réalisées

- [x] 5 modèles TypeScript (`models/`)
- [x] 5 services HTTP typés + `FavorisService` + `StorageService` (`services/`)
- [x] États chargement / erreur sur les pages API
- [x] 10 pages + routing + relations entre ressources
- [x] Lazy loading des routes `favoris` et `contact`
- [x] Page 404 (`not-found`)
- [x] Recherche RxJS (`debounceTime`, `distinctUntilChanged`, `switchMap`) + filtre status
- [x] Pagination (personnages, lieux, épisodes)
- [x] Favoris persistants (signal + `localStorage`)
- [x] Dashboard (totaux API + répartition favoris)
- [x] Formulaire réactif contact avec validateurs
- [x] 5 composants dumb + 2 pipes + `ChangeDetectionStrategy.OnPush`
- [x] `withComponentInputBinding()` + `input.required()` sur les pages détail
- [x] Désabonnement RxJS via `takeUntilDestroyed` (liste personnages)

## Structure du dépôt

```
tp_final/
├── README.md                 ← ce fichier (install, patterns, réponses, checklist)
├── .gitignore                ← node_modules/ exclu
├── screenshots/              ← captures obligatoires (01 à 11)
└── src/app/
    ├── pages/                ← dashboard, characters-list, character-detail,
    │                            locations-list, location-detail, episodes-list,
    │                            episode-detail, favoris, contact, not-found
    ├── components/           ← character-card, search-bar, paginator, loader, error-message
    ├── services/             ← character, location, episode, favoris, storage
    ├── models/               ← character, location, episode, info, api-response
    ├── pipes/                ← status, truncate
    ├── utils/                ← extractIdFromUrl
    ├── app.routes.ts
    └── app.config.ts
```

## Design patterns

| Pattern | Où | Pourquoi |
|---------|-----|----------|
| **Singleton** | `providedIn: 'root'` sur les services | Une seule instance partagée dans toute l'app |
| **Smart / Dumb** | Pages vs composants `components/` | La page orchestre ; la carte affiche et émet |
| **Observer** | RxJS + `HttpClient` | Flux asynchrones vers l'API |
| **État réactif** | `signal` / `computed` dans `FavorisService` | Favoris synchrones sans `BehaviorSubject` |
| **Facade** | `StorageService` | Masque `localStorage` |
| **Lazy loading** | Routes `favoris`, `contact` | Chunks chargés à la demande |

## Réponses

### 1. Smart vs dumb ?

**Smart** : page qui appelle les services (`CharactersList`). **Dumb** : affichage seul (`CharacterCardComponent`, `input` / `output`).

### 2. Pourquoi `OnPush` ?

Moins de re-rendus ; il faut changer les références (ex. `[...list, item]`) ou mettre à jour un signal.

### 3. Pipe `async` vs `subscribe()` ?

`async` se désabonne tout seul ; un `subscribe` oublié = fuite mémoire. Ici : `takeUntilDestroyed` sur la liste.

### 4. `providedIn: 'root'` ?

Pattern **Singleton** → **une seule** instance de `CharacterService`.

### 5. `signal` vs `BehaviorSubject` ?

`BehaviorSubject` = flux RxJS à s'abonner ; `signal` = valeur lue direct (`favoris()`). Favoris : état local simple → `signal` dans `FavorisService`.

### 6. `switchMap` et `debounceTime` ?

`debounceTime(300)` : attend la fin de frappe. `switchMap` : annule l'ancienne requête (contrairement à `mergeMap`).

### 7. Reactive Forms ?

Validation dans le TS (`Contact`), bouton lié à `form.invalid`.

### 8. Relations via URLs ?

Id extrait avec `extractIdFromUrl`, puis `getMany(ids)` (épisodes ou résidents).

### 9. Lazy `favoris` / `contact` ?

Code chargé seulement à l'ouverture de la route → bundle initial plus petit.

### 10. *(Bonus)* GraphQL vs REST

REST : plusieurs appels (URLs puis détails). GraphQL : une requête, les champs voulus (cf. TP6). Ce TP est en REST.

## Captures d'écran

Dossier [`screenshots/`](screenshots/) :

- [x] `01-characters-list.png` — liste paginée des personnages
- [x] `02-recherche-filtre.png` — recherche par nom + filtre status
- [x] `03-character-detail.png` — fiche personnage
- [x] `04-relations.png` — liens lieu + épisodes depuis un personnage
- [x] `05-location-detail.png` — fiche lieu avec résidents
- [x] `06-favoris.png` — favori ⭐ persistant après rechargement
- [x] `07-dashboard.png` — tableau de bord / statistiques
- [x] `08-contact-erreurs.png` — formulaire + messages de validation
- [x] `09-loading-erreur.png` — état chargement et erreur API
- [x] `10-arborescence.png` — structure `pages/`, `components/`, `services/`, `models/`, `pipes/`
- [x] `11-graphql.png` — *(bonus)* requêtes API (onglet Network / REST)

## Checklist avant de rendre

- [x] L'appli se lance (`npm install` puis `npm start`) et compile (`npm run build`)
- [x] 5 modèles + 5 services créés et utilisés
- [x] 10 pages + routes + relations + lazy (`favoris`, `contact`) + 404
- [x] 5 composants dumb + 2 pipes
- [x] Recherche RxJS, pagination, favoris persistants, dashboard, formulaire validé
- [x] `OnPush`, désabonnement (`takeUntilDestroyed`), pas de `any` volontaire
- [x] README complet + réponses aux 10 questions
- [x] Dossier `screenshots/` rempli
- [x] `node_modules/` dans `.gitignore`
- [ ] Dépôt public, commits réguliers, lien envoyé (Nom Prénom — TP Projet Angular)

## Auteur

Projet TP Angular — Rick & Morty Explorer (IPSSI).
