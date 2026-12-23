# Soko — Boutique en ligne

Frontend e-commerce de Soko : consultation du catalogue, panier, commandes, comptes clients et espace d’administration.

Le projet utilise **React 19**, **TypeScript**, **Vite** et **Redux Toolkit**. Il communique avec l’API backend Soko, construite avec **Spring Boot** et **PostgreSQL**.

---

## 1. Vue d’ensemble

| Élément | Choix technique |
|---|---|
| Langage | TypeScript strict |
| Interface | React 19 |
| Navigation | React Router 7 |
| Build et serveur local | Vite 6 |
| Style | Tailwind CSS 4 et feuilles CSS |
| État de l’application | Redux Toolkit, React Redux |
| Appels API | Axios |
| Authentification côté client | Jeton JWT transmis en Bearer |
| Stockage navigateur | `localStorage` pour le jeton et le panier invité |
| Tests | Vitest, Testing Library, jsdom |
| API | Backend Soko Spring Boot, par défaut sur `http://localhost:8080` |
| Données | PostgreSQL côté backend |

---

## 2. Architecture

Le navigateur affiche l’application React. Les pages utilisent Redux Toolkit pour l’état partagé et un client Axios pour appeler l’API backend.

```mermaid
flowchart LR
    V[Visiteur ou client] -->|navigation| R[React 19 et React Router]
    R --> P[Pages et composants Soko]
    P --> H[Hooks useAuth et useCart]
    P --> S[Redux Toolkit]
    H --> S
    H --> A[Services API Axios]
    A -->|HTTP et JWT| B[Backend Spring Boot]
    B --> DB[(PostgreSQL)]
    S --> L[(localStorage<br/>panier invité)]
    A --> L2[(localStorage<br/>jeton authToken)]
```

### Zones de l’application

| Zone | Routes | Fonction |
|---|---|---|
| Boutique | `/`, `/men`, `/womens`, `/enfants` | Accueil et listes de produits par catégorie. |
| Produits | `/product/:productId`, `/search` | Détail d’un produit et recherche. |
| Achat | `/cart`, `/checkout`, `/order-confirmation` | Panier, commande et confirmation. Le paiement exige une connexion. |
| Compte | `/profile`, `/profile/orders` | Profil, adresses et historique des commandes. Connexion requise. |
| Authentification | `/auth/login`, `/auth/register`, `/auth/verify` | Connexion, inscription et vérification du compte. |
| Administration | `/admin/products`, `/admin/categories`, `/admin/orders`, `/admin/users` | Gestion du catalogue, des commandes et des utilisateurs. Rôle `ADMIN` requis. |

---

## 3. Flux principaux

### 3.1 Inscription et connexion

```mermaid
sequenceDiagram
    autonumber
    actor C as Client
    participant UI as Frontend Soko
    participant LS as localStorage
    participant API as API backend

    C->>UI: Saisit ses identifiants
    UI->>API: POST /api/auth/login
    API-->>UI: Jeton JWT et profil
    UI->>LS: Enregistre authToken
    UI->>API: POST /api/cart/items (articles invités)
    UI->>LS: Supprime le panier invité
    UI->>API: GET /api/cart
    API-->>UI: Panier serveur
    UI-->>C: Affiche la boutique connectée
```

L’inscription passe par `/api/auth/register`, puis la vérification du compte par `/api/auth/verify`. Après une connexion ou une vérification réussie, le frontend tente de fusionner le panier invité avec le panier serveur.

### 3.2 Panier et commande

```mermaid
sequenceDiagram
    autonumber
    actor C as Client
    participant UI as Frontend Soko
    participant LS as localStorage
    participant API as API backend
    participant DB as PostgreSQL

    C->>UI: Ajoute un article au panier
    alt Visiteur non connecté
        UI->>LS: Enregistre le panier local
    else Client connecté
        UI->>API: POST /api/cart/items
        API->>DB: Enregistre l'article du panier
        API-->>UI: Panier serveur mis à jour
    end
    C->>UI: Confirme sa commande
    UI->>API: POST /api/orders
    API->>DB: Enregistre la commande
    API-->>UI: Commande créée
    UI->>UI: Vide l'état du panier
    UI-->>C: Affiche la confirmation
```

Le panier invité est stocké dans `localStorage`. Pour un utilisateur connecté, le backend est la source du panier. Le panier serveur est rechargé au démarrage de la session.

---

## 4. Routes frontend

| Chemin | Accès | Écran |
|---|---|---|
| `/` | Public | Accueil |
| `/men` | Public | Produits pour hommes |
| `/womens` | Public | Produits pour femmes |
| `/enfants` | Public | Produits pour enfants |
| `/product/:productId` | Public | Détail produit |
| `/search` | Public | Recherche |
| `/cart` | Public | Panier |
| `/checkout` | Connecté | Validation de commande |
| `/order-confirmation` | Connecté | Confirmation de commande |
| `/profile` | Connecté | Profil et adresses |
| `/profile/orders` | Connecté | Historique des commandes |
| `/auth/login` | Public | Connexion |
| `/auth/register` | Public | Inscription |
| `/auth/verify` | Public | Vérification du compte |
| `/admin/products` | `ADMIN` | Gestion des produits |
| `/admin/categories` | `ADMIN` | Gestion des catégories |
| `/admin/orders` | `ADMIN` | Gestion des commandes |
| `/admin/users` | `ADMIN` | Liste des utilisateurs |

Toute autre route affiche la page 404.

---

## 5. Modèle de données frontend

Ce diagramme décrit les types utilisés par l’interface. Il ne remplace pas le modèle interne de la base de données backend.

```mermaid
classDiagram
    class User {
        +string id
        +string email
        +string firstName
        +string lastName
        +string[] roles
    }
    class Product {
        +string id
        +string name
        +number price
        +string brand
        +ProductVariant[] productVariants
        +Resource[] resources
    }
    class ProductVariant {
        +string id
        +string color
        +string size
        +number stock
        +number price
    }
    class Category {
        +string id
        +string name
        +CategoryType[] categoryTypes
    }
    class CategoryType {
        +string id
        +string name
    }
    class CartItem {
        +number quantity
        +number price
        +number subTotal
    }
    class Address {
        +string id
        +string street
        +string city
        +string state
        +string zipCode
        +string country
    }
    class Order {
        +string id
        +string orderStatus
        +number totalAmount
        +OrderItem[] orderItemList
    }
    class OrderItem {
        +string id
        +number quantity
        +number price
    }
    class Review {
        +string id
        +number rating
        +string comment
    }

    Category "1" --> "*" CategoryType
    Category "1" --> "*" Product
    Product "1" --> "*" ProductVariant
    CartItem "*" --> "1" Product
    CartItem "*" --> "1" ProductVariant
    Order "1" --> "*" OrderItem
    OrderItem "*" --> "1" Product
    OrderItem "*" --> "1" ProductVariant
    Order "*" --> "1" Address
    Review "*" --> "1" User
    Review "*" --> "1" Product
```

Les types complets sont dans [`src/types/index.ts`](src/types/index.ts).

---

## 6. Authentification et accès

- Le frontend conserve le jeton reçu du backend dans `localStorage` sous la clé `authToken`.
- Le client Axios ajoute `Authorization: Bearer <jeton>` aux appels API.
- Une réponse `401` sur un appel autre que l’authentification déclenche la déconnexion et redirige vers `/auth/login`.
- `ProtectedRoute` protège les pages du compte et de commande.
- L’espace `/admin` exige le rôle `ADMIN`.
- `SessionLoader` recharge le profil et le panier serveur au démarrage si un jeton est présent.
- Le backend reste responsable de vérifier le jeton et les permissions sur chaque requête.

> Le jeton est stocké dans le navigateur. Configurez les secrets et les règles de sécurité dans le backend, et utilisez HTTPS en production.

---

## 7. API utilisée

L’adresse de base se configure avec `VITE_API_URL`. La valeur par défaut est `http://localhost:8080`. Les chemins ci-dessous sont ceux appelés dans `src/api/`.

### Authentification et profil

| Méthode | Chemin | Fonction |
|---|---|---|
| POST | `/api/auth/register` | Inscrire un utilisateur |
| POST | `/api/auth/login` | Se connecter |
| POST | `/api/auth/verify` | Vérifier le compte |
| GET | `/api/user/profile` | Charger le profil |
| PUT | `/api/user/profile` | Modifier le profil |

### Catalogue, catégories et recherche

| Méthode | Chemin | Fonction |
|---|---|---|
| GET | `/api/products` | Lister les produits, avec filtres facultatifs `categoryId` et `typeId` |
| GET | `/api/product/{id}` | Charger le détail d’un produit |
| GET | `/api/products/search` | Rechercher des produits |
| POST / PUT / DELETE | `/api/products`, `/api/products/{id}` | Créer, modifier ou supprimer un produit (administration) |
| GET / POST | `/api/category` | Lister ou créer une catégorie |
| GET / PUT / DELETE | `/api/category/{id}` | Charger, modifier ou supprimer une catégorie |

### Panier et commandes

| Méthode | Chemin | Fonction |
|---|---|---|
| GET / DELETE | `/api/cart` | Charger ou vider le panier serveur |
| POST | `/api/cart/items` | Ajouter un article |
| PUT / DELETE | `/api/cart/items/{variantId}` | Modifier la quantité ou retirer un article |
| GET / POST | `/api/addresses` | Charger ou créer une adresse |
| PUT / DELETE | `/api/addresses/{id}` | Modifier ou supprimer une adresse |
| GET / POST | `/api/orders` | Charger l’historique ou créer une commande |
| GET | `/api/orders/{id}` | Charger une commande |

### Administration et avis

| Méthode | Chemin | Fonction |
|---|---|---|
| GET | `/api/admin/users` | Lister les utilisateurs |
| GET | `/api/admin/orders` | Lister les commandes |
| GET | `/api/admin/orders/{id}` | Charger le détail d’une commande |
| PUT | `/api/admin/orders/{id}/status` | Modifier le statut d’une commande |
| GET | `/api/reviews/product/{productId}` | Charger les avis d’un produit |
| GET | `/api/reviews/product/{productId}/rating` | Charger la note moyenne et le nombre d’avis |
| POST | `/api/reviews` | Publier un avis |
| DELETE | `/api/reviews/{id}` | Supprimer un avis |

---

## 8. Démarrage

### Prérequis

- Node.js compatible avec Vite 6
- npm
- Backend Soko disponible sur `http://localhost:8080`, ou une autre adresse définie dans `.env`

### Installation

```bash
npm ci
cp .env.example .env
npm run dev
```

Vite affiche l’adresse locale à ouvrir dans le navigateur. Pour utiliser une autre adresse backend, renseignez `VITE_API_URL` dans `.env` :

```env
VITE_API_URL=http://localhost:8080
```

### Vérifications

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

---

## 9. Structure du projet

```text
soko/
├── README.md
├── package.json                 # Dépendances et commandes
├── vite.config.ts                # Vite, alias et proxy de développement
├── vitest.config.ts              # Configuration des tests
├── .env.example                  # Adresse de l’API
├── docs/
│   ├── frontend.md               # Notes techniques du frontend
│   └── frontend-plan.md          # Plan de travail
└── src/
    ├── api/                      # Appels à l’API par domaine
    ├── components/
    │   ├── navigation/           # Navigation principale
    │   ├── pages/                # Boutique, compte, commande et admin
    │   └── ui/                   # Icônes, modals et étapes
    ├── hooks/                    # Hooks d’authentification et panier
    ├── store/                    # Store et slices Redux
    ├── test/                     # Configuration et données de test
    ├── types/                    # Types TypeScript
    └── utils/                    # Validation, JWT, panier et erreurs
```

---

## 10. Tests

Les tests utilisent **Vitest**, **Testing Library** et **jsdom**. Ils couvrent notamment le panier, la fusion du panier invité, les validations, les routes protégées, la navigation et le paiement.

Pour exécuter tous les tests :

```bash
npm run test
```

Pour vérifier les types sans générer de fichiers :

```bash
npm run typecheck
```

Documentation technique : [docs/frontend.md](docs/frontend.md).
