# 🛍️ SOKO — Plan d'Implémentation

## Vue d'ensemble

Application e-commerce fullstack :
- **Frontend :** React 19 + Vite + TailwindCSS 4 + Redux Toolkit → **migration TypeScript**
- **Backend :** Spring Boot 3.4.5 + PostgreSQL + JWT + OAuth2
- **Groupe :** com.eyano

---

## État actuel

### ✅ Déjà en place
| Module | Frontend | Backend |
|--------|----------|---------|
| Auth (login/register/verify) | ✅ | ✅ JWT + email verification |
| Liste produits | ✅ avec filtres | ✅ ProductController |
| Détail produit | ✅ variantes couleurs | ✅ ProductVariant + Resources |
| Catégories | ✅ fetch + Redux | ✅ CategoryController |
| Panier (localStorage) | ✅ Redux slice | ❌ Pas d'API cart |
| JWT helper | ✅ isTokenValid/saveToken | ✅ JWTTokenHelper |
| Swagger | — | ✅ springdoc-openapi |

### ❌ À implémenter
- Panier synchronisé avec le backend
- Wishlist
- Checkout + paiement
- User profile / dashboard
- Reviews & Ratings
- Search
- Admin panel
- Docker
- Tests
- Sécurité (rate limiting, CORS prod, secrets)

---

## Phase 0 — Migration TypeScript (Frontend)

**Durée estimée :** 1-2 jours

### Étapes
1. Ajouter TypeScript + `@types/react`, `@types/react-dom`
2. Créer `tsconfig.json` (mode strict)
3. Renommer tous les `.jsx` → `.tsx`, `.js` → `.ts`
4. Créer les types :
   ```ts
   // src/types/product.ts
   export interface Product {
     id: string;
     name: string;
     description: string;
     price: number;
     brand: string;
     rating: number;
     isNewArrival: boolean;
     slug: string;
     category: Category;
     categoryType: CategoryType;
     productVariants: ProductVariant[];
     resources: Resource[];
     createdAt: string;
     updatedAt: string;
   }

   export interface ProductVariant {
     id: string;
     color: string;
     size: string;
     stock: number;
     price: number;
   }

   export interface Resource {
     id: string;
     url: string;
     type: string;
   }

   export interface Category {
     id: string;
     name: string;
     categoryTypes: CategoryType[];
   }

   export interface CategoryType {
     id: string;
     name: string;
   }

   export interface CartItem {
     product: Product;
     variant: ProductVariant;
     quantity: number;
   }

   export interface User {
     id: string;
     email: string;
     firstName: string;
     lastName: string;
     roles: string[];
   }

   export interface Order {
     id: string;
     orderDate: string;
     totalAmount: number;
     orderStatus: OrderStatus;
     paymentMethod: string;
     orderItemList: OrderItem[];
   }

   export interface OrderItem {
     id: string;
     product: Product;
     variant: ProductVariant;
     quantity: number;
     price: number;
   }

   export type OrderStatus = 'PENDING' | 'CONFIRMED' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED';
   ```
5. Typer toutes les slices Redux
6. Typer tous les composants et API calls
7. Ajouter `eslint-plugin-typescript`

---

## Phase 1 — Auth amélioré + User Profile

**Durée estimée :** 2-3 jours

### Backend
| Fichier | Action |
|---------|--------|
| `auth/entities/User.java` | Ajouter `firstName`, `lastName`, `phone`, `avatar` |
| `auth/dto/` | Créer `UpdateProfileRequest`, `UserProfileDto` |
| `auth/controller/UserDetailController.java` | GET/PUT profil, GET commandes utilisateur |
| `auth/services/CustomUserService.java` | Méthode updateProfile |

### Frontend
| Fichier | Action |
|---------|--------|
| `pages/Profile/ProfilePage.tsx` | Page profil utilisateur |
| `pages/Profile/OrderHistory.tsx` | Historique commandes |
| `store/features/user.ts` | Redux slice user (remplacer le fichier vide) |
| `components/ProtectedRoute.tsx` | Route guard avec JWT |
| `api/UserService.ts` | API calls profil |

---

## Phase 2 — Cart synchronisé + Wishlist

**Durée estimée :** 2-3 jours

### Backend
| Fichier | Action |
|---------|--------|
| `entities/Cart.java` | Entity panier (user + items) |
| `entities/CartItem.java` | Item du panier (product + variant + quantity) |
| `repositories/CartRepository.java` | CRUD panier |
| `services/CartService.java` | Logique panier |
| `controllers/CartController.java` | GET/POST/PUT/DELETE panier |
| `dto/CartDto.java`, `CartItemRequest.java` | DTOs |

### Frontend
| Fichier | Action |
|---------|--------|
| `pages/Cart/CartPage.tsx` | Page panier complète |
| `components/Cart/CartItem.tsx` | Item du panier |
| `components/Cart/CartSummary.tsx` | Résumé commandes |
| `store/features/cart.ts` | Modifier pour sync backend (si auth) + localStorage (si guest) |
| `api/CartService.ts` | API calls panier |

### Logique
- **Guest :** panier dans localStorage (comme actuellement)
- **Connecté :** synchronisation avec le backend au login
- **Merge :** au login, merger le localStorage avec le panier backend

---

## Phase 3 — Checkout + Payment

**Durée estimée :** 3-4 jours

### Backend
| Fichier | Action |
|---------|--------|
| `entities/Payment.java` | ✅ déjà existant |
| `entities/Order.java` | ✅ déjà existant |
| `services/OrderService.java` | Créer commande depuis le panier |
| `services/PaymentService.java` | Logique paiement |
| `controllers/CheckoutController.java` | POST checkout |
| `dto/CheckoutRequest.java`, `OrderResponse.java` | DTOs |
| `config/StripeConfig.java` | Configuration Stripe (ou autre) |

### Frontend
| Fichier | Action |
|---------|--------|
| `pages/Checkout/CheckoutPage.tsx` | Page checkout |
| `pages/Checkout/AddressForm.tsx` | Formulaire adresse |
| `pages/Checkout/PaymentMethod.tsx` | Sélection paiement |
| `pages/Checkout/OrderConfirmation.tsx` | Confirmation |
| `pages/Order/OrderDetailPage.tsx` | Détail commande |
| `api/OrderService.ts` | API calls |

---

## Phase 4 — Reviews & Ratings

**Durée estimée :** 2 jours

### Backend
| Fichier | Action |
|---------|--------|
| `entities/Review.java` | Entity review (user, product, rating, comment) |
| `repositories/ReviewRepository.java` | CRUD reviews |
| `services/ReviewService.java` | Logique reviews |
| `controllers/ReviewController.java` | GET/POST reviews par produit |
| `dto/ReviewRequest.java`, `ReviewDto.java` | DTOs |

### Frontend
| Fichier | Action |
|---------|--------|
| `components/Reviews/ReviewList.tsx` | Liste des avis |
| `components/Reviews/ReviewForm.tsx` | Formulaire d'avis |
| `components/Reviews/RatingStars.tsx` | Composant étoiles |
| `pages/ProductDetailPage/ProductDetails.tsx` | Intégrer les reviews |

---

## Phase 5 — Search + Filters avancés

**Durée estimée :** 2 jours

### Backend
| Fichier | Action |
|---------|--------|
| `controllers/ProductController.java` | Ajouter endpoint search (query param `q`) |
| `repositories/ProductRepository.java` | Recherche avec Specification (déjà en place) |
| `specification/ProductSpecification.java` | Filtres dynamiques |

### Frontend
| Fichier | Action |
|---------|--------|
| `components/Search/SearchBar.tsx` | Barre de recherche |
| `components/Search/SearchResults.tsx` | Résultats |
| `pages/Search/SearchPage.tsx` | Page recherche |
| `api/SearchService.ts` | API search |
| `components/Filters/AdvancedFilters.tsx` | Filtres combinés |

---

## Phase 6 — Admin Panel

**Durée estimée :** 4-5 jours

### Backend
| Fichier | Action |
|---------|--------|
| `controllers/AdminController.java` | Dashboard stats |
| `controllers/admin/AdminProductController.java` | CRUD produits |
| `controllers/admin/AdminOrderController.java` | Gestion commandes |
| `controllers/admin/AdminUserController.java` | Gestion users |
| `config/AdminSecurityConfig.java` | Sécurité admin |
| `dto/AdminDashboardDto.java` | Stats |

### Frontend
| Fichier | Action |
|---------|--------|
| `pages/Admin/AdminLayout.tsx` | Layout admin |
| `pages/Admin/Dashboard.tsx` | Tableau de bord |
| `pages/Admin/Products.tsx` | Gestion produits |
| `pages/Admin/Orders.tsx` | Gestion commandes |
| `pages/Admin/Users.tsx` | Gestion utilisateurs |
| `components/Admin/Sidebar.tsx` | Navigation admin |
| `components/Admin/StatsCard.tsx` | Cartes stats |

### Sécurité
- Role `ADMIN` requis
- Route `/admin/**` protégée côté backend
- Redirection si non-admin côté frontend

---

## Phase 7 — Docker & DevOps

**Durée estimée :** 1-2 jours

### Fichiers à créer
```
/
├── Dockerfile              # Backend Spring Boot
├── docker-compose.yml      # Backend + PostgreSQL + Frontend
├── frontend/
│   └── Dockerfile          # Frontend Nginx
├── .env                    # Variables d'environnement
└── .env.example            # Template
```

### docker-compose.yml
```yaml
version: '3.8'
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_DB: soko
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  backend:
    build: .
    ports:
      - "8080:8080"
    environment:
      SPRING_DATASOURCE_URL: jdbc:postgresql://db:5432/soko
      JWT_AUTH_SECRET: ${JWT_SECRET}
    depends_on:
      - db

  frontend:
    build: ./frontend
    ports:
      - "5173:80"
    depends_on:
      - backend

volumes:
  pgdata:
```

---

## Phase 8 — Sécurité & Performance

**Durée estimée :** 2-3 jours

### Sécurité
| Action | Détail |
|--------|--------|
| Variables d'env | Sortir passwords du `application.properties` |
| Rate limiting | `spring-boot-starter-data-redis` + bucket4j |
| CORS prod | Configurer les origins en prod |
| HTTPS | Reverse proxy Nginx |
| CSRF | Activer CSRF si cookies utilisés |
| Input validation | `@Valid` sur tous les DTOs |
| SQL injection | JPA protège nativement |

### Performance
| Action | Détail |
|--------|--------|
| Cache | `spring-boot-starter-cache` + Redis |
| Pagination | Ajouter pagination sur les listes |
| Lazy loading | ✅ déjà en place sur les relations |
| Image optimization | Compression + CDN |
| Bundle analysis | `rollup-plugin-visualizer` |
| Code splitting | `React.lazy()` sur les routes |

---

## Architecture cible

```
soko/
├── src/
│   ├── types/           # Types TypeScript
│   │   ├── product.ts
│   │   ├── cart.ts
│   │   ├── order.ts
│   │   ├── user.ts
│   │   └── api.ts
│   ├── api/             # Services API (axios + types)
│   │   ├── apiClient.ts
│   │   ├── ProductService.ts
│   │   ├── CartService.ts
│   │   ├── OrderService.ts
│   │   ├── AuthService.ts
│   │   └── UserService.ts
│   ├── store/           # Redux (slices typés)
│   │   ├── store.ts
│   │   └── features/
│   │       ├── productSlice.ts
│   │       ├── cartSlice.ts
│   │       ├── userSlice.ts
│   │       ├── orderSlice.ts
│   │       └── commonSlice.ts
│   ├── components/
│   │   ├── ui/          # Composants réutilisables
│   │   ├── layout/      # Header, Footer, Sidebar
│   │   ├── product/     # Card, List, Detail
│   │   ├── cart/        # CartItem, CartSummary
│   │   ├── checkout/    # AddressForm, Payment
│   │   ├── reviews/     # ReviewList, RatingStars
│   │   ├── search/      # SearchBar, Results
│   │   └── admin/       # Dashboard, CRUD
│   ├── pages/
│   │   ├── Home/
│   │   ├── Product/
│   │   ├── Cart/
│   │   ├── Checkout/
│   │   ├── Profile/
│   │   ├── Orders/
│   │   ├── Search/
│   │   ├── Auth/
│   │   └── Admin/
│   ├── hooks/           # Custom hooks
│   │   ├── useAuth.ts
│   │   ├── useCart.ts
│   │   └── useDebounce.ts
│   └── utils/
│       ├── jwt.ts
│       └── constants.ts
├── Dockerfile
├── docker-compose.yml
├── tsconfig.json
├── vite.config.ts
└── package.json
```

---

## Ordre de priorité recommandé

```
Phase 0 (TypeScript)  ──────────────────────────┐
Phase 1 (Auth/Profile) ────────────────────────┐ │
Phase 2 (Cart sync)    ──────────────────────┐ │ │
Phase 3 (Checkout)     ────────────────────┐ │ │ │
Phase 4 (Reviews)      ──────────────────┐ │ │ │ │
Phase 5 (Search)       ────────────────┐ │ │ │ │ │
Phase 6 (Admin)       ──────────────┐ │ │ │ │ │ │
Phase 7 (Docker)       ────────────┐ │ │ │ │ │ │ │
Phase 8 (Security)      ──────────┘ │ │ │ │ │ │ │ │
                                    ▼ ▼ ▼ ▼ ▼ ▼ ▼ ▼
                                    Chaque phase dépend
                                    de la précédente
```

---

## Estimation totale : **18-24 jours**

| Phase | Jours | Priorité |
|-------|-------|----------|
| 0. TypeScript | 1-2 | 🔴 Haute |
| 1. Auth/Profile | 2-3 | 🔴 Haute |
| 2. Cart sync | 2-3 | 🔴 Haute |
| 3. Checkout | 3-4 | 🟠 Moyenne |
| 4. Reviews | 2 | 🟠 Moyenne |
| 5. Search | 2 | 🟡 Basse |
| 6. Admin | 4-5 | 🟡 Basse |
| 7. Docker | 1-2 | 🟠 Moyenne |
| 8. Security | 2-3 | 🔴 Haute |
