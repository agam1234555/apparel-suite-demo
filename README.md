# Clothing shop: shopping app and admin panel

[![Test and deploy](https://github.com/agam1234555/apparel-suite-demo/actions/workflows/pages.yml/badge.svg)](https://github.com/agam1234555/apparel-suite-demo/actions/workflows/pages.yml)

A shopping app for customers and an admin panel for the owner of a clothing shop. Customers browse, check delivery and order. The owner manages products and moves orders from placed to delivered.

**[Try the live demo](https://agam1234555.github.io/apparel-suite-demo/)**. It runs in your browser with sample data.

**[Open the live version](https://marigold-thread.web.app)**. This is the same sample shop running on Firebase with a real database: customers order as guests with cash on delivery, and the admin panel needs a sign-in. Orders are saved but nothing is delivered, so please do not enter real details.

![Admin dashboard with sample orders](screenshots/admin-dashboard-desktop.png)

**Stack:** React Native (Expo 51, Expo Router), React Native for Web, TypeScript, Zustand, React 19, Vite, Firebase (Auth, Firestore, Cloud Functions), Razorpay, Google Maps, GitHub Actions, live demo on GitHub Pages. The demo itself uses none of the live services.

## Contents

1. [What it does](#1-what-it-does)
2. [Screenshots](#2-screenshots)
3. [What to try](#3-what-to-try)
4. [How it works](#4-how-it-works)
5. [Bugs found and fixed](#5-bugs-found-and-fixed)
6. [Known limits](#6-known-limits)
7. [Interview cheat sheet](#7-interview-cheat-sheet)

## 1. What it does

**Shopping app**

- Search, category and tag filters, price sorting
- Cart with sizes and quantities
- Delivery check by pincode: free to 3 km, ₹49 to 7 km, ₹79 to 10 km, refused beyond that
- Cash on delivery, or online payment (pretend in the demo)
- Order page that follows the status

**Admin panel**

- Order list with a status filter and status updates
- Add and delete products, with stock status worked out from the quantity
- Works on a phone

## 2. Screenshots

| Home | Catalogue | Product |
|---|---|---|
| ![Home](screenshots/shop-home-phone.png) | ![Catalogue](screenshots/shop-catalogue-phone.png) | ![Product](screenshots/shop-product-phone.png) |

| Checkout | Order placed | My orders |
|---|---|---|
| ![Checkout](screenshots/shop-checkout-phone.png) | ![Order](screenshots/shop-order-phone.png) | ![Orders](screenshots/shop-orders-phone.png) |

![Moving an order along](screenshots/admin-update-status-desktop.png)

| Orders | Products |
|---|---|
| ![Orders](screenshots/admin-orders-desktop.png) | ![Products](screenshots/admin-products-desktop.png) |

The admin panel on a phone: [dashboard](screenshots/admin-dashboard-phone.png), [orders](screenshots/admin-orders-phone.png).

## 3. What to try

1. Open the shopping app, pick a product and a size, and go to checkout.
2. Enter pincode 999901, 999902 or 999903 to see the delivery charge change. 999904 is out of range.
3. Place a cash on delivery order and find it under Orders.
4. Sign out, then sign in with any 10-digit number and the code 123456.
5. Open the admin panel, move an order to the next status, and add a product.

Reload to reset everything.

## 4. How it works

```mermaid
flowchart LR
  A[Shopping app<br/>React Native] --> S{Build mode}
  B[Admin panel<br/>React] --> S
  S -->|normal| F[Firebase, Razorpay,<br/>Google Maps]
  S -->|demo| M[In-memory store<br/>with sample data]
```

The screens are the same code in both modes. The demo build swaps the service modules for in-memory ones, so no live service code or key is in the published files.

## 5. Bugs found and fixed

| Bug | Cause | Fix |
|---|---|---|
| The shopping app would not start | Packages, two service files and a database export were missing | Added them |
| The tab bar crashed | The cart badge called a number as if it were a function | Pass the number |
| The home page search went nowhere | It linked to a page that does not exist | It opens the shop page |
| Admin tables did not fit on a phone | The layout had a fixed sidebar and no small-screen rules | Added a phone layout |

## 6. Known limits

- Everything is sample data, including the shop name. No payment is taken, and in the demo nothing you enter leaves the browser. Fonts and icons load from public font hosts.
- The two apps do not share data in the demo, and a reload resets both.
- The dashboard's summary cards and charts are fixed example figures.
- Customers, Inventory, Delivery Zones, WhatsApp, Sales, Invoices and Settings in the admin panel are placeholders, and so are its search, export, filter and edit buttons. In the app, wishlist and saved addresses are placeholders and the promo code is not applied.
- This repository holds only the built site. The source is private because it was built for a real shop.

## 7. Interview cheat sheet

**How does the demo run without a backend?** The build replaces the Firebase modules with a small in-memory store that supports the same queries, updates and live listeners the screens use.

**How do you know nothing private is published?** The build searches its own output for keys, live service addresses and shop details, and fails if it finds any.

**Why one codebase for phone and browser?** The app is written in React Native with Expo, and React Native for Web renders the same screens in a browser.

**Why show an order list that updates live?** The normal version listens to Firestore, so a status change reaches an open screen without a refresh. The demo store copies that behaviour.
