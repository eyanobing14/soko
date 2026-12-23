# Soko — Frontend

Frontend React 19 + TypeScript + Vite pour la boutique Soko.

## Démarrage

```bash
cp .env.example .env
npm install
npm run dev
```

Le backend Spring Boot doit tourner sur `http://localhost:8080`.

## Vérifications

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

Documentation détaillée : [docs/frontend.md](docs/frontend.md).
Plan de travail : [docs/frontend-plan.md](docs/frontend-plan.md).

## UML

Le README ne contenait pas de diagramme UML parce que le dépôt frontend a été
initialisé depuis le modèle Vite, alors que les diagrammes UML étaient dans le
dépôt backend (`sokobackendspringboot/docs/uml/`). Les diagrammes du frontend
sont maintenant ci-dessous.

### Diagramme de composants

```mermaid
flowchart LR
    U[Utilisateur] --> R[React 19 + React Router]
    R --> P[Pages et composants]
    P --> H[Hooks useAuth et useCart]
    P --> RD[Redux Toolkit<br/>userSlice / cartSlice]
    H --> RD
    H --> API[apiClient Axios]
    API --> B[Backend Spring Boot<br/>localhost:8080]
    RD --> LS[(localStorage<br/>panier invité et jeton)]
    B --> DB[(PostgreSQL soko)]
    P --> M[Modals avec étapes<br/>admin et adresses]
```

### Diagramme de séquence — panier invité, connexion et commande

```mermaid
sequenceDiagram
    actor V as Visiteur
    participant UI as Frontend React
    participant LS as localStorage
    participant B as Backend Spring Boot
    participant DB as PostgreSQL

    V->>UI: Ajouter un produit au panier
    UI->>LS: Enregistrer le panier invité
    V->>UI: Se connecter
    UI->>B: POST /api/auth/login
    B-->>UI: Jeton JWT + profil
    UI->>LS: Lire le panier invité
    loop Pour chaque article local
        UI->>B: POST /api/cart/items
        B->>DB: Enregistrer cart_items
    end
    UI->>LS: Supprimer la clé cart
    UI->>B: GET /api/cart
    B-->>UI: Panier serveur
    V->>UI: Confirmer la commande
    UI->>B: POST /api/orders
    B->>DB: Créer orders + order_items, décrémenter stock
    B->>DB: Vider cart_items
    B-->>UI: Commande créée
    UI->>UI: dispatch(clearCart())
    UI-->>V: Page de confirmation
```

### Diagramme de classes — types et services frontend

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
        +string slug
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
    class CartItem {
        +Product product
        +ProductVariant variant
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
        +string phoneNumber
        +string country
    }
    class Order {
        +string id
        +string orderStatus
        +number totalAmount
        +OrderItem[] orderItemList
        +Address address
    }
    class OrderItem {
        +string id
        +Product product
        +ProductVariant variant
        +number quantity
        +number price
    }
    class cartService {
        +getCart()
        +addToCart(data)
        +updateQuantity(id, qty)
        +removeFromCart(id)
        +clearCart()
    }
    class orderService {
        +getAddresses()
        +createAddress(data)
        +checkout(data)
        +getOrders()
        +getOrderById(id)
    }
    class adminService {
        +getUsers()
        +getOrders()
        +updateOrderStatus(id, status)
    }

    Product "1" --> "*" ProductVariant
    CartItem "*" --> "1" Product
    CartItem "*" --> "1" ProductVariant
    Order "1" --> "*" OrderItem
    OrderItem "*" --> "1" Product
    Order "1" --> "1" Address
    cartService ..> CartItem
    orderService ..> Order
    orderService ..> Address
    adminService ..> Order
    adminService ..> User
```

### Diagramme d'états — statut d'une commande

```mermaid
stateDiagram-v2
    [*] --> PENDING
    PENDING --> CONFIRMED
    PENDING --> CANCELLED
    CONFIRMED --> SHIPPED
    CONFIRMED --> CANCELLED
    SHIPPED --> DELIVERED
    DELIVERED --> [*]
    CANCELLED --> [*]
```
