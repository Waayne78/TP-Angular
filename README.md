## Arborescence

```
angular_IPSSI/
├── TP1/              Découverte Angular (météo, citation, profil)
├── TP2/              TodoList (fondamentaux, services, RxJS)
├── TP3/              Pokédex (PokéAPI, routing, favoris)
├── TP4/              Carnet de contacts (CRUD REST + json-server)
├── TP5/              Yu-Gi-Oh Explorer (architecture multi-services)
├── TP6/              DigiDex GraphQL (Apollo Server + client Angular)
│   └── digidex-api/
└── TP_FINAL/
    └── tp_final/     Projet final — Rick & Morty Explorer
```

## Démarrage rapide

Chaque dossier `TP*` est un **projet Angular autonome** :

```bash
cd TP3    # exemple
npm install
npm start
```

### TP4 — API locale

Terminal 1 :

```bash
cd TP4
npx json-server db.json
```

Terminal 2 :

```bash
cd TP4
npm start
```

### TP6 — GraphQL

Terminal 1 :

```bash
cd TP6/digidex-api
npm install
npm start
```

Terminal 2 :

```bash
cd TP6
npm install
npm start
```

### TP_FINAL

```bash
cd TP_FINAL/tp_final
npm install
npm start
```

## Checklists

Chaque TP contient un `README.md` avec la checklist des objectifs et les pistes « pour aller plus loin ».