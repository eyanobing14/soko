# Frontend Soko

Frontend React 19 + TypeScript strict + Vite + Tailwind 4 + Redux Toolkit.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm run dev` | Serveur de développement Vite (proxy `/api` vers `http://localhost:8080`) |
| `npm run typecheck` | Vérification TypeScript (`tsc --noEmit`) |
| `npm run lint` | ESLint |
| `npm run build` | Build de production |
| `npm run test` | Tests Vitest (une passe) |

## Configuration

Copier `.env.example` en `.env` et régler `VITE_API_URL` (par défaut `http://localhost:8080`).
L'URL est lue dans `src/api/config.ts`. Le serveur Vite proxifie aussi `/api` en développement.

## Structure

- `src/api/` : clients API par domaine (`apiClient`, `CartService`, `OrderService`, `AdminService`, etc.).
- `src/store/features/` : slices Redux (`cartSlice`, `userSlice`, ...).
- `src/hooks/` : `useAuth`, `useCart`, hooks typés Redux.
- `src/utils/` : `cartHelpers` (panier serveur et fusion), `validation` (adresse), `apiError`, `constants`.
- `src/components/pages/` : pages (boutique, panier, paiement, profil, admin, auth).
- `src/components/SessionLoader.tsx` : recharge le profil et le panier serveur au démarrage.
- `src/components/ProtectedRoute.tsx` : protège les routes connectées et le rôle `ADMIN`.
- `src/test/` : configuration Vitest et données de test.

## Règle du panier

- Visiteur : panier local dans `localStorage` (`cart`).
- Connexion : `mergeLocalCartIntoServer` envoie chaque article local au serveur, vide le stockage local, puis charge le panier serveur.
- Connecté : le panier serveur (`/api/cart`) est la seule source. `loadCartFromServer` n'écrit pas dans `localStorage`.
- Commande : le serveur vide le panier et décrémente le stock. Le front vide l'état local après la commande.

## UI

- `src/components/ui/Icons.tsx` : jeu d'icônes SVG au trait, utilisé partout (navigation, panier, paiement, profil, admin).
- `src/components/ui/Modal.tsx` : fenêtre modale accessible (Échap, focus piégé, fond cliquable).
- `src/components/ui/Steps.tsx` : indicateur d'étapes pour les modals.
- Modals avec étapes : création et modification de produit, de catégorie et d'adresse ; changement de statut d'une commande.
- Écrans de connexion, d'inscription et de vérification : mise en page en deux panneaux, labels visibles, bouton afficher/masquer le mot de passe.

## Accessibilité

- Champs avec labels associés (`htmlFor` / `id`) ou `aria-label`.
- Messages avec `role="status"` / `role="alert"` et `aria-live`.
- Focus visible global dans `src/Shop.css`, respect de `prefers-reduced-motion`.
- Menu mobile : `aria-expanded`, `aria-controls`, fermeture avec Échap et retour du focus au bouton.
- Images décoratives avec `alt=""`, images de produit avec `alt` utile.

## Tests

Vitest + Testing Library (environnement jsdom), configuration dans `vitest.config.ts`.
Les tests couvrent :

- `src/store/features/__tests__/cartSlice.test.ts` : ajout, quantité, suppression, vidage, total, panier serveur.
- `src/utils/__tests__/cartHelpers.test.ts` : fusion du panier invité et chargement serveur.
- `src/utils/__tests__/validation.test.ts` : validation du formulaire d'adresse.
- `src/components/__tests__/ProtectedRoute.test.tsx` : protection des routes et rôle admin.
- `src/components/pages/Checkout/__tests__/CheckoutPage.test.tsx` : adresse vide refusée, panier vidé après commande.
- `src/components/__tests__/Navigation.test.tsx` : menu mobile au clavier et noms accessibles.
