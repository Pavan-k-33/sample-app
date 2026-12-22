# Testing

This file explains how the app is tested, how to run the tests, and which scenarios are covered.

## Approach

Three levels, from fastest and most numerous to slowest and fewest:

| Level | What it checks | Tools | Where |
| --- | --- | --- | --- |
| **Unit** | Reducers, thunks, selectors, the API layer, utils and the product data | Jest (`jest-expo` preset) | `app/**/__tests__/*.test.ts` |
| **Component** | One component on its own: what it renders and what it calls back | Jest + React Native Testing Library | `app/view/components/**/__tests__` |
| **Functional (integration)** | Whole user flows through the real app: real store, real navigation, real screens. Only `fetch` is mocked | Jest + React Native Testing Library | `app/view/screens/**/__tests__` |
| **End-to-end** | Same flows on a real build in a simulator or emulator, with the real APIs | [Maestro](https://maestro.mobile.dev) | `.maestro/flows` |

Some rules the tests follow:

- **Test behaviour, not implementation.** Queries use what a user sees: text, accessibility labels and roles (`getByRole('button', { name: 'M' })`). A `testID` is used only where nothing visible fits (the main image and the bag counter).
- **Mock at the edge.** The only thing mocked is `global.fetch` (`test/mockFetch.ts`). Redux, RTK Query, thunks and navigation all run for real, so a functional test fails if the pieces don't fit together.
- **Real data.** The fixtures load `api/products.json`, the same file that is served from S3. A broken change to the data (for example a related id that doesn't exist) fails the tests.
- **A fresh store for each test.** `setupStore()` in `app/store/index.ts` creates a new store, so tests never share state.

## Running the tests

```bash
npm test               # all unit, component and functional tests
npm run test:watch     # re-runs on save
npm run test:coverage  # with a coverage report (coverage/lcov-report/index.html)
npm run typecheck
```

Current result: **14 suites, 73 tests, all passing.** Line coverage is about 93%.

On GitHub Actions (`.github/workflows/ci.yml`) every push to `main` and every pull request runs lint, typecheck, the prettier check and the tests.

### End-to-end (Maestro)

The flows need an installed build of the app, not Expo Go, because they start the app by its bundle id `com.sampleapp.shop`.

```bash
# 1. install maestro: https://maestro.mobile.dev/getting-started/installing-maestro
curl -fsSL "https://get.maestro.mobile.dev" | bash

# 2. install the app on a simulator / emulator
#    (EAS "preview" build from DEPLOYMENT.md, or `npx expo run:ios` / `npx expo run:android`)

# 3. run all flows
maestro test .maestro
```

The Maestro flows were written for this app but have not been run yet, because Maestro needs an installed build. Run them once against the first build and adjust any selectors that differ.

### Test helpers (`test/`)

| File | What it does |
| --- | --- |
| `fixtures.ts` | Products from `api/products.json`, plus a Rick and Morty character |
| `mockFetch.ts` | `mockFetch([{ match, status, body, error }])` answers requests by URL |
| `apiMocks.ts` | `mockApis()`: the happy path for both APIs |
| `render.tsx` | `renderWithStore()` and `renderApp()` (the whole app with navigation) |
| `../jest.setup.ts` | Mocks safe-area-context and cleans up after each test (unmount, RTK Query timers, mocks) |

## Test scenarios

✅ automated in Jest · 🤖 also covered by a Maestro flow · 👀 manual

### Product details (main screen)

| ID | Scenario | Expected | Covered by |
| --- | --- | --- | --- |
| PD-01 | Open the app | Default product loads from the API: title, price, sizes, colors, description, highlights | ✅ 🤖 `ProductDetailsScreen.test.tsx` |
| PD-02 | Look at "See more products" | Every id in `relatedProductIds` is shown, in order | ✅ |
| PD-03 | Press the button without a size | Nothing is added and the button says "SELECT A SIZE" | ✅ 🤖 |
| PD-04 | Pick a size and color, add to bag | Alert shows the item, the badge shows 1, the store has the right size and color | ✅ 🤖 |
| PD-05 | Add the same item twice | One line, quantity 2, badge 2 | ✅ `cartThunks.test.ts`, `ProductDetailsScreen.test.tsx` |
| PD-06 | Same product with a different size or color | Separate lines in the bag | ✅ `cartThunks.test.ts` |
| PD-07 | Add more than 10 of one item | Stops at 10 and shows "Limit reached" | ✅ limit in `cartThunks.test.ts`, 👀 alert |
| PD-08 | Change the color | Main image and color name change | ✅ 🤖 |
| PD-09 | Tap the image | Fullscreen preview opens and closes with ✕ | ✅ 🤖 |
| PD-10 | Tap a related product | That product's details open, and back returns to the previous one | ✅ 🤖 |
| PD-11 | The remote `products.json` returns an error | Products load from the bundled `api/products.json`, no error screen | ✅ |
| PD-12 | No internet / S3 not reachable / slow network (10s timeout) | Same as PD-11, the bundled data is shown | ✅ `productApi.test.ts`, 👀 airplane mode on an EAS build |
| PD-13 | Product id not in the data | "This product is not available." | 👀 |

### Header, categories and search

| ID | Scenario | Expected | Covered by |
| --- | --- | --- | --- |
| HD-01 | Tap a category | List shows only that category, with a heading | ✅ 🤖 `ProductListScreen.test.tsx` |
| HD-02 | Search (any case) | Matching titles only, with "Results for ..." | ✅ 🤖 |
| HD-03 | Search with empty text | No search runs | ✅ |
| HD-04 | Search with no matches | "No products found" | ✅ |
| HD-05 | Tap a product in the list | Its details open | ✅ 🤖 |
| HD-06 | Tap the logo | Goes back to the first product | ✅ 🤖 |
| HD-07 | Tap the logo on the first screen | Nothing happens, no unhandled `POP_TO_TOP` warning | ✅ `ProductListScreen.test.tsx` |
| HD-08 | Switch category or search again on the list | The list is replaced, screens don't stack up | ✅ |
| HD-09 | Pull to refresh on the list | Data is fetched again | 👀 |

### Bag

| ID | Scenario | Expected | Covered by |
| --- | --- | --- | --- |
| BG-01 | Open an empty bag | "Your bag is empty", no checkout button | ✅ `BagScreen.test.tsx` |
| BG-02 | Bag with an item | Title, size, color, line price and total | ✅ 🤖 |
| BG-03 | + / − quantity | Quantity and total update. − stops at 1, + stops at 10 | ✅ 🤖 `BagScreen.test.tsx`, `cartSlice.test.ts` |
| BG-04 | Remove an item | Line removed, empty state shown | ✅ |
| BG-05 | Checkout | "Order placed" alert, bag cleared, badge gone | ✅ 🤖 |
| BG-06 | Count and total with several lines | Correct sums | ✅ `selectors.test.ts` |
| BG-07 | Quantity at 1 / at the max (10) | − is disabled at 1, + is disabled at 10 | ✅ `BagScreen.test.tsx` |

### My account

| ID | Scenario | Expected | Covered by |
| --- | --- | --- | --- |
| AC-01 | Open My Account | User from the Rick and Morty API: avatar, name, status and species, member since, customer id and gender | ✅ 🤖 `AccountScreen.test.tsx` |
| AC-02 | API error (e.g. 404) | Error message and "Try again", which loads the user | ✅ |
| AC-03 | Network error | Friendly "check your internet connection" message | ✅ `userSlice.test.ts`, `AccountScreen.test.tsx` |
| AC-04 | Pull to refresh fails while a profile is shown | The profile stays and the error is shown above it | ✅ `AccountScreen.test.tsx` |
| AC-05 | Rick and Morty API doesn't answer | Gives up after 10s with "The request timed out" | ✅ `userSlice.test.ts` |
| AC-06 | Response is not a character | "We received unexpected data" | ✅ `userSlice.test.ts` |
| AC-07 | Pull to refresh | User is fetched again, old data stays visible meanwhile | ✅ (state) `userSlice.test.ts`, 👀 gesture |

### Data and API

| ID | Scenario | Expected | Covered by |
| --- | --- | --- | --- |
| API-01 | Products request | Calls `<API_URL>/products.json` (by default `https://swapconnect-assets.s3.eu-central-1.amazonaws.com/products.json`) and returns the `products` array | ✅ `productApi.test.ts` |
| API-02 | Error status (e.g. 404) | Falls back to the bundled `api/products.json` | ✅ |
| API-03 | Network error | Falls back to the bundled `api/products.json` | ✅ |
| API-04 | Response without a `products` array | Falls back to the bundled data, no crash | ✅ |
| API-05 | Remote data differs from the bundled copy | The remote data is used | ✅ |
| API-06 | A remote product has the wrong shape (zod schema) | Falls back to the bundled data | ✅ |
| API-07 | Second request | Served from cache, `fetch` is called once | ✅ |
| API-08 | Data integrity | The bundled file matches the schema. Every related id exists. Every product has sizes and colors | ✅ |

### Manual checks before a release 👀

- iOS and Android, a small phone (iPhone SE) and a large one: the layout matches the design, and the category row fits.
- Every button is at least 44x44pt and dims while pressed, and the "See more products" cards wrap instead of running off a 375pt screen (iPhone SE).
- Dark mode is off (`userInterfaceStyle: light`) and the app still looks right.
- VoiceOver / TalkBack read sizes, colors, the bag button and the quantity buttons.
- Airplane mode on launch: products still show (bundled data), My Account shows the error, then online and "Try again".
- After an OTA update (see `DEPLOYMENT.md`), the new JS is loaded on the next launch.

## What I would add next

- Run the Maestro flows on the EAS builds ([EAS Workflows](https://docs.expo.dev/eas/workflows/get-started/) can run Maestro).
- Visual regression screenshots of the product details screen against the layout.
