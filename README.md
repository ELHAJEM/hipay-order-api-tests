# Tests automatisés de l API Order HiPay

## 1. Objectif du projet

Ce projet contient une automatisation BDD de l API Order HiPay.

API testée :

```http
POST /v1/connector/order
```

L objectif est de valider les scénarios critiques liés à :

- la création d une commande ;
- l authentification ;
- l idempotence ;
- la validation du contrat API ;
- la sécurité ;
- la non-régression.

## 2. Stack technique

| Élément | Choix |
|---|---|
| Langage | TypeScript |
| Framework | CodeceptJS |
| BDD | Gherkin en français |
| Appels API | REST Helper |
| Validation contrat | AJV + JSON Schema |
| Reporting | Allure |
| Qualité code | ESLint + Prettier |
| CI/CD | GitHub Actions |

## 3. Architecture du projet

```text
hipay-order-api-tests
├── features
│   └── order.feature
├── step_definitions
│   └── order.steps.ts
├── services
│   └── OrderService.ts
├── schemas
│   └── orderResponse.schema.json
├── test-data
│   └── orderFactory.ts
├── helpers
│   ├── schemaValidator.ts
│   └── allureHelper.ts
├── .github
│   └── workflows
│       └── api-tests.yml
├── codecept.conf.ts
├── package.json
├── tsconfig.json
├── .eslintrc.json
├── .prettierrc
├── .env.example
└── README.md
```

## 4. Installation

```bash
npm install
```

## 5. Variables d environnement

Créer un fichier `.env` à partir de `.env.example` :

```env
API_BASE_URL=https://cloudrun-api-yugcnet4yq-ew.a.run.app
API_TOKEN=your_token_here
MERCHANT_ID=your_merchant_id_here
TERMINAL_ID=your_terminal_id_here
```

Les secrets ne doivent jamais être commités dans Git.

## 6. Exécution des tests

```bash
npm run smoke
npm run critical
npm run security
npm run contract
npm run idempotence
npm run regression
```

## 7. Qualité du code

```bash
npm run typecheck
npm run lint
```

## 8. Reporting

```bash
npm run allure
```

Le rapport est généré dans :

```text
reports/allure-report
```

## 9. Tags disponibles

| Tag | Usage |
|---|---|
| @smoke | Validation rapide |
| @critical | Scénarios critiques |
| @payment | Parcours paiement |
| @security | Sécurité |
| @idempotence | Double soumission |
| @contract | Validation du contrat API |

## 10. Scénarios automatisés

- Créer une commande de paiement valide.
- Soumettre une commande sans authentification.
- Soumettre deux fois la même commande.
- Valider le contrat de réponse de l API Order.

## 11. Bonnes pratiques appliquées

- BDD avec Gherkin en français.
- Séparation Feature / Step Definitions / Services.
- Modèle d Objet de Service adapté API.
- Données dynamiques.
- Validation JSON Schema avec AJV.
- Reporting Allure.
- Variables d environnement.
- Secrets non stockés dans Git.
- CI/CD avec GitHub Actions.
- Linting TypeScript.
- Architecture maintenable.

## 12. GitHub Secrets

Créer les secrets suivants dans GitHub :

```text
API_BASE_URL
API_TOKEN
MERCHANT_ID
TERMINAL_ID
```

Chemin :

```text
Repository Settings
→ Secrets and variables
→ Actions
→ New repository secret
```
