# PriceTracker Full Stack frontend update

## Setup
1. Keep the existing `server` folder and `.env` on your machine.
2. In `client`, create `.env` from `.env.example`:
   `VITE_API_URL=http://localhost:5000/api`
3. Run `npm install` in `client` if needed.
4. Run `npm run dev` in `server`, then `npm run dev` in `client`.

## Implemented screens
- Dashboard backed by `/products` and `/alerts`
- Product management: create, update, delete, search
- Product details and price history chart
- Notifications: read one, read all, delete
- Protected routes and sidebar logout

## Notes
- Price updates are manual through the product form/API. No automatic retailer scraping is implemented.
- The backend API is preserved from the supplied archive.
- Check `server/.env` locally; do not commit or share secrets.
