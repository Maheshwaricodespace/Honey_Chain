# HoneyChain — Frontend

React + Vite web app for the SIH26021 "Honey Chain" prototype.

## Login & Modules

There's now a **Login page** (`/login`) where you pick a role — no password needed, it's a
demo login for the prototype.

- **Beekeeper module** (`/beekeeper/...`) — full monitoring suite:
  - **Dashboard** — overview stats, hive weight trend, yield prediction
  - **Batches** — list of all logged honey batches, with a "Show QR" button per batch to
    generate the label QR code customers will scan
  - **Log Batch** — form to log a new harvest
  - **Hive Monitor** — live ESP32/DHT22/HX711 sensor charts + AI disease-risk image check

- **Customer module** (`/scan`) — deliberately minimal, scan-and-verify only:
  - Enter or scan a batch ID from a jar label
  - See origin, beekeeper, harvest date, and lab test result
  - No access to beekeeper data-entry or monitoring pages

Each role is locked to its own routes — a customer account can't reach `/beekeeper/*` and vice
versa (see `src/ProtectedRoute.jsx`). Login state is kept in `localStorage` so refreshing the
page keeps you signed in.

## How to run (in VS Code)

1. Install [Node.js](https://nodejs.org/) (LTS version) if you don't have it.
2. Open this folder (`honeychain-frontend`) in VS Code.
3. Open a terminal in VS Code (`` Ctrl+` ``) and run:
   ```bash
   npm install
   npm run dev
   ```
4. Open the URL shown in the terminal (usually `http://localhost:5173`).

## Mock data (no backend needed yet)

By default, `src/api.js` has `USE_REAL_BACKEND = false`, so the whole app runs on realistic
mock data — you can build and demo the entire UI without a backend or hardware connected.

Once your Node.js/Express backend is ready and receiving real ESP32 sensor data:
1. Open `src/api.js`
2. Set `USE_REAL_BACKEND = true`
3. Update `BASE_URL` if your backend runs on a different port/URL

No other code changes needed — every page already calls through `api.js`.

## Next steps
- Backend API (Node.js/Express) to receive ESP32 sensor POSTs and serve batch data
- Optional: real blockchain smart contract (Solidity on Polygon Amoy testnet) instead of the
  mock batch store
