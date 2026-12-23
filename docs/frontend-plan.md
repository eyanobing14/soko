# Plan de travail — Frontend Soko

Établi après lecture du code (React 19, Vite, TypeScript, Tailwind 4, Redux Toolkit) et de l'API backend. Les skills utilisés pour ce plan : brainstorming (partir de l'existant, choisir l'approche avant de coder) et frontend-design (états vides et d'erreur utiles, textes clairs, accessibilité, responsive).

## État actuel

- 19 fichiers modifiés non commités (travail responsive antérieur).
- Pages en place : accueil, listes Homme/Femmes/Enfants, détail produit, panier, paiement, confirmation, profil, commandes, recherche, login/register/vérification.
- Le backend couvre : auth JWT, profil, catégories, produits, panier en base, adresses, commandes, avis, routes admin.
- Problèmes relevés :
  1. L'adresse de l'API est écrite en dur (`http://localhost:8080`) dans 4 fichiers, pas de `.env`.
  2. Le panier a deux sources : `cartSlice` (localStorage) et l'API panier. Le paiement lit le panier local, pas celui du serveur.
  3. Aucune interface admin, alors que le backend a les routes admin.
  4. `getUserFromToken` lit `sub` (un UUID) comme email et `roles` qui n'existe pas dans le jeton.
  5. `alert()` pour les erreurs de paiement, formulaires sans labels, messages peu clairs.
  6. Fichiers en double ou inutilisés : `routes.tsx`, `store/store.tsx`, `store/features/user.tsx`, `api/Authentication.tsx`, `api/constant.tsx`, `fetchProducts/fetchCategories` vs `ProductService/CategoryService`.
  7. Aucun test frontend. Types `User.phone` alors que le backend renvoie `phone` et `phoneNumber`.
  8. Pas de page 404 ni de frontière d'erreur.

## Phase 1 — Base saine (priorité 1)

1. Commiter le travail responsive en cours.
2. Créer `.env.example` avec `VITE_API_URL=http://localhost:8080` et `src/api/config.ts` qui lit `import.meta.env.VITE_API_URL`. Remplacer les 4 adresses en dur.
3. Nettoyer les doublons (supprimer les fichiers inutilisés après vérification des imports), mettre `apiClient` en un seul point.
4. Corriger `getUserFromToken` (ou supprimer) et aligner le type `User` sur la réponse backend (`phoneNumber`, `phone`, `roles`).
5. Ajouter une page 404 et un composant d'erreur réutilisable.

Résultat attendu : `npm run typecheck` et `npm run build` passent, un seul client API, URLs configurables.

## Phase 2 — Panier serveur comme source unique (priorité 1)

1. Décider la règle : invité → panier local ; connecté → panier serveur (`/api/cart`).
2. À la connexion : fusionner le panier local dans le panier serveur (POST `/api/cart/items` pour chaque article), puis vider le panier local.
3. `CartPage`, `AddToCartBtn`, la barre de navigation et `CheckoutPage` lisent le panier serveur quand l'utilisateur est connecté. `cartSlice` devient l'état d'affichage, plus la source de vérité.
4. Afficher les erreurs du serveur (stock refusé 409, quantité invalide 400), le stock restant sur la fiche produit, et désactiver Ajouter si stock 0.
5. Au paiement : afficher le total renvoyé par le serveur, pas le total local.

Résultat attendu : après commande, le panier est vide partout (serveur + affichage). Après déconnexion/reconnexion ou rechargement, le panier correspond à la base.

## Phase 3 — Parcours d'achat et profil solides (priorité 2)

1. Paiement : remplacer `alert()` par des messages dans la page, valider l'adresse (rue, ville, État, code postal, pays, téléphone), gérer le 409 « stock insuffisant » avec un message clair.
2. Confirmation : si la page est rechargée, relire la commande via `/api/orders/{id}` (ou `/api/orders`) au lieu de dépendre de `location.state`.
3. Profil : modifier prénom, nom, téléphone, email avec messages d'erreur (409 email déjà utilisé) ; lister et gérer les adresses (modifier, supprimer).
4. Commandes : afficher le statut (`CONFIRMED`, `SHIPPED`, `DELIVERED`, `CANCELLED`) et le numéro de suivi ; gérer les états vide/chargement/erreur.
5. Avis : afficher la note moyenne, permettre d'écrire, modifier/supprimer son avis, gérer le doublon (409).

## Phase 4 — Espace administrateur (priorité 2)

1. Route `/admin` protégée par `ProtectedRoute requiredRole="ADMIN"` (après correction des rôles : le jeton ne contient pas les rôles, donc lire les rôles depuis `/api/user/profile` au démarrage).
2. Pages admin :
   - Produits : liste, création, modification, suppression (message de confirmation, affichage du 409 si le produit est dans une commande).
   - Catégories : liste, création, modification, suppression (409 si utilisée).
   - Commandes : liste, détail, changement de statut avec liste déroulante.
   - Utilisateurs : liste en lecture.
3. Lien « Administration » visible seulement pour un admin dans le menu.

Résultat attendu : toutes les routes admin du backend ont un écran.

## Phase 5 — Qualité, accessibilité, tests (priorité 3)

1. Accessibilité : labels associés aux champs, `aria-live` pour les messages, focus visible, contraste, alt sur les images, navigation clavier du menu mobile.
2. Design (skill frontend-design) : harmoniser la page panier, paiement, admin et profil avec le reste du site ; états vides utiles ; textes en français simple ; garder le style sobre déjà en place (noir, blanc, gris).
3. Tests : installer Vitest + Testing Library ; tester le panier (fusion, vidage après commande), la validation du formulaire d'adresse, la protection des routes et la logique de total.
4. `eslint` sans erreur, `typecheck` et `build` verts.
5. Ajouter une courte doc frontend (`docs/README` ou section dans `PLAN.md`).

## Ordre proposé et taille

| Étape | Contenu | Taille |
| --- | --- | --- |
| 1 | Phase 1 : base saine | Petite |
| 2 | Phase 2 : panier serveur | Moyenne |
| 3 | Phase 3 : achat + profil | Moyenne |
| 4 | Phase 4 : espace admin | Moyenne à grande |
| 5 | Phase 5 : accessibilité + tests | Moyenne |

## Points à confirmer avant de coder

1. Faut-il commencer par la phase 2 (panier serveur) ou par la phase 4 (espace admin) ?
2. Pour le panier des invités : garder le panier local puis fusionner à la connexion, ou exiger la connexion pour ajouter au panier ?
3. Langue de l'interface : rester en français partout (comme les pages récentes) ?
