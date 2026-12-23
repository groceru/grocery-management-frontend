# FreshCart - Grocery Management System Frontend

A beginner-friendly React + Vite frontend prototype for a single-store grocery management system.

## Run locally

1. Extract the ZIP.
2. Open the extracted `grocery-management-frontend` folder in VS Code.
3. Open Terminal in VS Code.
4. Run:

   ```bash
   npm install
   npm run dev
   ```

5. Open the local URL printed by Vite (usually http://localhost:5173).

## Demo accounts

- Customer: register a new account from the Register page (demo-only local storage).
- Admin: `admin@freshcart.com` / `admin123`

## Included

- Customer home, product listing/search/category filters, cart, checkout, login/register, order history.
- Admin dashboard, product management, order management.
- Demo data and cart/orders persisted in browser localStorage.
- Axios API service placeholder for later Spring Boot integration.

## Backend integration note

This is frontend-only. Login, checkout, and admin actions currently use local demo data in the browser. They are not secure and do not save data to MySQL. Replace the demo functions in `src/services/api.js` and the local demo state with Spring Boot API calls when the backend is ready.
