# E-pijaca

E-pijaca is a Serbian-language mobile marketplace prototype for buying and selling local produce. A buyer can fill a basket and place an order. A seller can manage products and track orders from a separate set of screens.

## Try it locally

Use Node.js 22.12 or newer and npm. From the repository root run

```sh
npm ci
npm start
```

Choose a target in the Expo terminal. Use `npm run web` for a browser preview, `npm run android` for an Android emulator or `npm run ios` for an iOS simulator on macOS with Xcode.

## Walkthrough

| Role | What to try |
| --- | --- |
| Buyer (Kupac) | Search products, open a product, choose a quantity, review the basket and place an order. Check the order history. |
| Seller (Prodavac) | Enter farm details, create or edit a listing, then review incoming and past orders. |

The prototype uses React Context and AsyncStorage for local state. Use sample information. The phone and SMS screens demonstrate onboarding. They do not verify phone ownership. Data stays on the current device or browser and does not synchronize across accounts on different devices.

## Project structure

- [src/app](src/app) contains the Expo Router screens and navigation.
- [src/context](src/context) manages the cart, orders, products and user profiles.
- [assets](assets) contains the product images and app artwork.

## Web build

Run `npx expo export --platform web` to generate the web build in `dist/`. This checks the web target. Test the native screens separately on a device or simulator.
