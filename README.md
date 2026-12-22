# Sample App

A small shop app built with Expo / React Native and TypeScript, based on the product details layout in the task.

It has:

- **Product details**: the main screen from the layout. Image (tap it to open fullscreen), title, price, sizes, colors, add to bag, description, and "see more products".
- **Product list**: opens when you tap a category (MEN, WOMEN, KIDS, FTW, ACCESSORIES) or search from the header.
- **Bag**: items you've added, with quantity, remove and checkout.
- **My Account**: the "logged in" user, loaded from the [Rick and Morty API](https://rickandmortyapi.com/).

## Getting started

Requirements: Node 20+, npm, and the Expo Go app on your phone (or an iOS simulator / Android emulator).

```bash
npm install
cp .env.example .env    # optional, see "API" below
npm start
```

Then press `i` for iOS, `a` for Android, or scan the QR code with Expo Go.

Other scripts:

```bash
npm run lint          # eslint (expo config), fails on any warning
npm run typecheck     # tsc --noEmit
npm run format        # prettier
npm run format:check  # prettier, without writing
npm test              # jest: unit, component and functional tests
```

The same checks run on GitHub Actions for every push to `main` and every pull request (`.github/workflows/ci.yml`).

## Testing

Unit tests for the store, thunks, API and utils, component tests for the small components, and functional tests that run the whole app (real store and navigation, only `fetch` mocked). There are also Maestro flows for end-to-end runs on a build. The approach, how to run everything and the full list of test scenarios are in [TESTING.md](./TESTING.md).

## Deployment

iOS and Android builds are made with EAS Build, and JS changes go out over the air with EAS Update. Build links, the published update and the commands are in [DEPLOYMENT.md](./DEPLOYMENT.md).

## How the layout works

| Element | What it does |
| --- | --- |
| LOGO | Goes back to the first screen in the stack (does nothing when you're already there) |
| Bag icon | Opens the bag. The badge shows the item count |
| Categories | Open the product list filtered by that category. On the list screen, switching category or searching again replaces the list instead of stacking a new one |
| Search | Searches product titles (press enter or the search icon) |
| Product image | Opens a fullscreen preview. The image changes with the selected color |
| Available sizes | Pick a size. You can't add to bag until a size is picked |
| Colors | Switches the color and the image |
| Add to bag button | Adds the item to the bag. The same product, size and color goes into one line |
| See more products | Opens that product's details. The cards wrap to a new line on small screens |

Images use `expo-image`, which caches them in memory and on disk. Shared components are wrapped in `React.memo` and get stable callbacks (`useCallback`) from the screens.

Every button is at least 44x44pt (`TOUCH_SIZE` in `app/theme`) and dims while pressed (`pressedStyle`). In the bag, + is disabled at the max quantity (10) and − at 1.

## API

All product data comes from one remote json file:

```
https://swapconnect-assets.s3.eu-central-1.amazonaws.com/products.json
```

The file is hosted on AWS S3 (bucket `swapconnect-assets`, `eu-central-1`). A copy of the same file is kept in [`api/products.json`](./api/products.json) as the source. If you change it, upload it to the bucket too. This copy is also bundled into the app (including EAS builds and updates): if S3 can't be reached (offline, blocked network, 10s timeout, rate limit) or the remote file doesn't match the product schema (`app/services/schemas.ts`, zod), the products are loaded from it instead. The file has a `products` array, and each item is a full product:

```json
{
  "products": [
    {
      "id": "tiger-medium-red",
      "title": "Tiger Medium Red",
      "price": 250,
      "currency": "AED",
      "category": "men",
      "thumbnail": "https://...",
      "sizes": ["S", "M", "L", "XL"],
      "colors": [{ "id": "red", "name": "Red", "hex": "#D62B2B", "image": "https://..." }],
      "description": "...",
      "highlights": ["Short-sleeved T-shirt.", "..."],
      "relatedProductIds": ["tiger-medium-green", "tiger-light-blue"]
    }
  ]
}
```

The app loads the file once (RTK Query caches it) and uses it everywhere:

- **Product details** finds the product by `id`.
- **See more products** turns `relatedProductIds` into products from the same array. Unknown ids are skipped, and the section is hidden when nothing is left.
- **Product list** filters the array by `category` or by search text.

The base url is set in `app/config/index.ts`. To load the data from somewhere else (another bucket, a CDN), set `EXPO_PUBLIC_API_URL` in `.env` to the folder that has `products.json`, then restart with `npx expo start -c`:

```
EXPO_PUBLIC_API_URL=https://my-bucket.s3.eu-west-1.amazonaws.com/api
```

For EAS builds and updates the same variable can be set per environment on EAS (`eas env:list --environment preview`). It wins over the default url.

If the request fails (no internet, timeout after 10s, bad json), the bundled copy is shown instead. Product images are placeholders from placehold.co, so you can swap them for real image URLs in the json.

The user on the account screen comes from `https://rickandmortyapi.com/api/character/1`. Since there is no login, character `1` stands in for the logged-in user.

## State management

Everything goes through Redux Toolkit:

- **RTK Query** (`app/services/productApi.ts`) fetches products. Caching, loading and error states come for free, so screens just call `useGetProductsQuery`.
- Both APIs have a 10s timeout (`REQUEST_TIMEOUT` in `app/config`) and their responses are checked with zod schemas before they reach the store.
- **Redux thunk** handles the rest:
  - `addToBag` (`app/store/thunks/cartThunks.ts`) checks the current cart and either adds a new line or increases the quantity (max 10).
  - `fetchCurrentUser` (`app/store/slices/userSlice.ts`) is a `createAsyncThunk` that loads the user from the Rick and Morty API.
- UI state like the selected size or color stays local in the screen, because nothing else needs it.

## Project structure

```
App.tsx                    -> providers (redux, safe area) + navigator
jest.setup.ts              -> jest setup (safe area mock, cleanup)
test/                      -> test helpers: fixtures, fetch mock, render with store
.maestro/                  -> end-to-end flows
api/products.json          -> source copy of the remote product data (S3), bundled as offline fallback
app/
  config/                  -> api urls, constants
  navigation/              -> bottom tabs (Shop, Account) + shop stack
  services/                -> RTK Query api, zod schemas for the remote json
  store/                   -> store, slices, thunks, selectors, typed hooks
  theme/                   -> colors and spacing
  types/                   -> product, cart and user types
  utils/
  view/
    components/            -> Header, SizePicker, ColorPicker, ProductCard, ...
    screens/
      ProductDetailsScreen/  -> ProductDetailsScreen.tsx, index.ts, styles.ts
      ProductListScreen/
      BagScreen/
      AccountScreen/
```

Every screen and component has its own folder with the component, its `styles.ts` and an `index.ts`.

### Import aliases

Path aliases are set in `tsconfig.json` (Expo's Metro reads them, so no babel plugin is needed):

| Alias | Folder |
| --- | --- |
| `@view/*` | `app/view/*` |
| `@navigation/*` | `app/navigation/*` |
| `@store`, `@store/*` | `app/store` |
| `@services/*` | `app/services/*` |
| `@app-types/*` | `app/types/*` |
| `@utils/*` | `app/utils/*` |
| `@config` | `app/config` |
| `@theme` | `app/theme` |
| `@test/*` | `test/*` (tests only) |

```ts
import ColorPicker from '@view/components/ColorPicker';
import ProductDetailsScreen from '@view/screens/ProductDetailsScreen';
```

Files in the same folder (like `./styles`) are still imported relatively. If you add a new alias, restart Metro with `npx expo start -c`.

### Import order

Imports are grouped in this order, with a comment above each app group:

1. Packages: `react`, `react-native`, then other libraries
2. `// Core`: config, services (api), store, navigation
3. `// Screens` / `// Components`: `@view/*`
4. `// Utils`
5. `// Types`
6. `// Theme`: `@theme` and the local `./styles`

Screens and components declare their props as `type Props = ...` right after the imports.

## Navigation

I used React Navigation instead of Expo Router, because the task asks for screens under `app/view/screens` and Expo Router treats the `app/` folder as routes.

- Tabs: **Shop** and **My Account**
- Shop stack: `ProductDetails` -> `ProductList` / `Bag`. Products are opened with `push`, so going back from a related product returns to the previous one.

## Working process

Each step of the task has its own branch. Steps 1 to 4 and 6 start from the previous step. Step 5 (tests) was done last, so it starts from `main` and tests the final code (`git log --oneline --all --graph`):

1. `feature/step-1-layout`: Expo + TypeScript project, navigation, path aliases, theme, components, and the product details and product list screens built from the layout, using local mock data.
2. `feature/step-2-state-management`: Redux Toolkit store, cart slice, `addToBag` thunk, bag screen and the cart badge in the header.
3. `feature/step-3-api-data`: all products in one json file (`api/product.json`), served from a remote GitHub raw url and loaded with RTK Query, with loading and error states. The local mock is removed.
4. `feature/step-4-account-screen`: user slice with a `createAsyncThunk` for the Rick and Morty API, the My Account screen and bottom tabs.
5. `feature/step-5-tests`: Jest + React Native Testing Library setup, unit, component and functional tests, Maestro flows and the test scenarios in [TESTING.md](./TESTING.md).
6. `feature/step-6-eas`: EAS Build profiles (iOS simulator + Android APK), EAS Update on the `preview` channel, this README and [DEPLOYMENT.md](./DEPLOYMENT.md).

Later fixes (products moved from GitHub to AWS S3, bundled `products.json` fallback, account screen changes) and the step 5 branch are merged into `main`.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).

## What I'd do next

- Persist the bag (redux-persist + AsyncStorage)
- Real product images and a proper image gallery with swipe
- Run the Maestro flows on EAS builds
- Pagination for the product list once there are more products
