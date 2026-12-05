# ShopNest (React + Tailwind v4)
npm install && npm run dev
Backend hook-up: replace `src/data/products.js` with API calls (e.g. in Shop/Home/ProductDetails),
and replace `login/signup` in `src/context/AuthContext.jsx` with fetch calls. Checkout order is submitted in `src/pages/Checkout.jsx`.

## Backend (server/)
cd server && npm install && cp .env.example .env
npm run seed   # loads sample products into MongoDB
npm run dev    # http://localhost:5000
Endpoints: POST /api/auth/signup, POST /api/auth/login, GET /api/products, GET /api/products/:id, POST /api/orders (Bearer token), GET /api/orders/my

## Run everything
1) Start MongoDB  2) cd server && npm install && cp .env.example .env && npm run seed && npm run dev
3) In project root: npm install && npm run dev   (open http://localhost:5173)
Frontend talks to http://localhost:5000/api (override with VITE_API_URL).
