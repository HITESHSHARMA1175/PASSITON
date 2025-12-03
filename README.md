Pass IT On (formerly CampusThrift)

Pass IT On — a student-only marketplace to buy & sell items inside your college.
This repo contains two parts:

backend/ — Express + MongoDB API server

frontend/ — React (Vite) UI

Table of Contents

Project overview

Tech stack

Features

Folder structure

Environment variables (samples)

Setup & run (dev)

Backend API list (endpoints & purpose)

Frontend notes (important)

Cloudinary: setup & common errors

How to change signup email validation (format a2023cse9360)

How to change site name text (CampusThrift → Pass IT On)

Troubleshooting & tips

Contributing

License

1. Project overview

Pass IT On is a campus-only marketplace project that allows students to list items (books, electronics, furniture, etc.) for sale, view public listings, and contact the seller. Backend handles products, users, orders, image uploads (local or Cloudinary), and admin actions (blacklist). Frontend is a modern React app with pages for product listing, create product, dashboard, policies, etc.

2. Tech stack

Backend

Node.js (v18+ / v20+ recommended)

Express

MongoDB (Atlas) via mongoose

Cloudinary (optional) for image hosting

Multer for file uploads

Frontend

React + Vite

Redux (slices) for products/auth

Tailwind CSS / custom UI components

Dev tools

nodemon (backend)

vite dev server (frontend)
3. Features

User signup/login (JWT)

Create / update / delete product listings

Upload up to 4 images per product (local or Cloudinary)

Admin blacklist/un-blacklist products

Product search, filtering, and seller profile

Dashboard: my-products, create-product, settings

Policy pages (terms, privacy, shipping, refunds)
/backend
  /controllers
    authController.js
    productController.js
    orderController.js
    settingController.js
  /db
    db.js
  /middlewares
    authMiddleware.js
    multer.js
    verifyToken.js
  /models
    User.js
    Product.js
    Order.js
  /routes
    authRoutes.js
    productRoutes.js
    orderRoutes.js
    settingRoute.js
  uploads/             # local uploads (if not using Cloudinary)
  utils/
    cloudinary.js      # helper that configures cloudinary from env
  app.js
  package.json
  test-cloudinary.js   # small script for Cloudinary testing
  .env                 # backend env
/frontend
  src/
    components/
    pages/
    redux/
    App.jsx
  package.json
  .env                 # frontend env
README.md


5. Environment variables
Backend backend/.env (example)

PORT=4000

MONGO_URI="mongodb+srv://<user>:<pass>@cluster.mongodb.net/<db>?retryWrites=true&w=majority"

JWT_SECRET=superSecretKey123
SESSION_SECRET=sessionSecret123
CLIENT_URL=http://localhost:5173

# Optional: Cloudinary (if you want cloud uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret


Important: Do not wrap the Cloudinary values in quotes when using them programmatically in cloudinary.config({...}). Save .env in backend folder.

Frontend .env (example for Vite)
VITE_API_URL=http://localhost:4000/api

6. Setup & run (development)
Backend

cd backend

npm install

Create backend/.env with values above.

If using Cloudinary generate API keys in the Cloudinary dashboard and put them in .env.

Run server:
npx nodemon app.js
or node app.js (nodemon is recommended).

Frontend

cd frontend (or repo root if single frontend folder)

npm install

Create .env with VITE_API_URL.

Run dev server:
npm run dev (Vite)

7. Backend API list (summary)

All routes prefixed with /api (app.js registers routes under /api).

Auth routes

POST /api/signup — create account (validates allowed email domain/pattern)

POST /api/login — login, return JWT

GET /api/get-user — authenticated, fetch current user (via token)

Product routes (routes/productRoutes.js)

POST /api/create-product — create product (verifyToken, multer images)
request: form-data (images files under images field)

GET /api/get-products — list public products

GET /api/get-product-by-slug/:slug — get single product by slug or id

GET /api/get-product-by-name/:name — search products by name

GET /api/get-seller/:id — get seller contact

GET /api/get-my-products — get products for logged-in seller (verifyToken)

PUT /api/update-product/:id — update product metadata (verifyToken)

PUT /api/update-product-images/:id — replace product images (verifyToken + multer)
This route will remove old images (Cloudinary/public_id or local) then upload new ones and replace product.images.

DELETE /api/delete-product/:id — delete product (verifyToken)

PUT /api/blacklist-product/:id — admin only

PUT /api/remove-blacklist-product/:id — admin only

Orders, Settings, etc.

Routes available under /api/orderRoutes.js, /api/settingRoute.js — similar patterns.

8. Frontend notes (important)

product.images can be either:

Array of strings (["/uploads/abc.jpg"]) — local file path

Array of objects ([{ url, public_id }, ...]) — Cloudinary stored images

Make image rendering robust by using a helper which extracts a URL from either format:

// in any frontend component
const getImageUrl = (product) => {
  if (!product?.images || product.images.length === 0) return "/placeholder.png";
  const first = product.images[0];
  if (typeof first === "string") return first;
  if (first && first.url) return first.url;
  return "/placeholder.png";
};
Replace src={product.image.url} usages with src={getImageUrl(product)}.
9. Cloudinary: setup & common errors
How to get Cloudinary credentials

Sign in to https://cloudinary.com

Dashboard → Settings → API Keys

Copy:

Cloud name

API key

API secret

Add them to backend/.env:

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=1234567890
CLOUDINARY_API_SECRET=your_secret_here

Common errors & fixes

Invalid Signature ... String to sign - 'folder=...&timestamp=...' (http_code: 401)

Usually caused by wrong API secret, or the secret in .env not loaded by Node at runtime.

Make sure environment variables are loaded from the correct .env (in backend), not root.

Ensure you restarted nodemon after changing .env.

Confirm cloudinary.config({ cloud_name, api_key, api_secret }) is being called before any upload.

Must supply api_key or api_key length 0

Means process.env.CLOUDINARY_API_KEY is undefined. Check:

Are you running server from backend folder?

Does backend/.env exist and contain keys without extra quotes or trailing spaces?

Run quick check:

Common errors & fixes

Invalid Signature ... String to sign - 'folder=...&timestamp=...' (http_code: 401)

Usually caused by wrong API secret, or the secret in .env not loaded by Node at runtime.

Make sure environment variables are loaded from the correct .env (in backend), not root.

Ensure you restarted nodemon after changing .env.

Confirm cloudinary.config({ cloud_name, api_key, api_secret }) is being called before any upload.

Must supply api_key or api_key length 0

Means process.env.CLOUDINARY_API_KEY is undefined. Check:

Are you running server from backend folder?

Does backend/.env exist and contain keys without extra quotes or trailing spaces?

Run quick check:
Test script

test-cloudinary.js is a small script in backend/ to verify upload works. Run from backend folder:

node test-cloudinary.js


If it errors, the console output will show whether keys are present and the actual error (signature, key missing, etc).

10. How to change signup email validation to aYYYYbranchNNNN@imsec.ac.in format

You mentioned you want to allow only emails that follow the pattern like a2023cse9360@imsec.ac.in where:

starts with a

4-digit year in 2020-2029 (or adjust as needed)

branch string (letters) like cse, ece — accept [a-z]+

4-digit roll number

domain @imsec.ac.in

Suggested regex (allow years 2020–2029 and branch 2–4 letters, roll 4 digits):

const allowedRegex = /^a(202[0-9])([a-z]{2,4})(\d{4})@imsec\.ac\.in$/i;


Example change in backend/controllers/authController.js (signup handler):

// before: if (!email.endsWith("@imsec.ac.in")) ...
const { email } = req.body;

const allowedRegex = /^a(202[0-9])[a-z]{2,4}\d{4}@imsec\.ac\.in$/i;
if (!allowedRegex.test(email)) {
  return res.status(400).json({
    success: false,
    message: "Signup allowed only for IMSEC students. Use format a2023cse9360@imsec.ac.in",
  });
}


Make sure to restart backend after updating authController.js.

If you want the year range to be broader (2020–2029) or different, change the regex accordingly.
11. How to change site title/text (CampusThrift → Pass IT On)

You said frontend still shows CampusThrift. To change:

Search the frontend for the string CampusThrift (VSCode: global search). Replace with Pass IT On or the desired name.

Common files to update:

src/components/Hero.jsx (hero header)

src/pages/TermsAndConditions.jsx / PrivacyTerms.jsx / policy pages (they might contain the old name)

index.html title tag

any header/footer components (Navbar)

Example:

Replace <h1>CampusThrift</h1> → <h1>Pass IT On</h1>

Rebuild/refresh frontend dev server.

12. Troubleshooting & tips

Backend nodemon shows updateProductImages is not defined
Make sure updateProductImages is exported in productController.js (as exports.updateProductImages = ...) and productRoutes.js imports it from ../controllers/productController. If you used module.exports = { ... } pattern, ensure the function is included in the exported object.

Cloudinary keys not picked up

Verify you are running nodemon/node from backend/ folder (where .env lives), or pass path to dotenv in test commands.

On Windows PowerShell executing node -e "require('dotenv').config({ path: './backend/.env' }); ..." requires dotenv installed. Run that from the repo root with correct path. Simpler: cd backend then node -e "require('dotenv').config(); console.log(process.env.CLOUDINARY_API_KEY)".

If product create fails with server error

Check backend logs — errors printed with console.error("Product creation error:", err). The log will show whether Cloudinary errored (401 signature) or other issue (validation missing fields).

If you want to ignore Cloudinary and use local uploads: remove Cloudinary upload block or ensure your code falls back to imageArray = req.files.map(f => '/uploads/' + f.filename).

Front-end image sources broken

Adjust getImageUrl helper and ensure <img src={getImageUrl(product)} />.

If using Cloudinary, ensure result.secure_url was saved into product.images[*].url.

13. Contributing

Create a branch: git checkout -b feat/describe-change

Make changes, test frontend & backend locally.

Commit & open PR.

Add tests or manual test instruction in PR description.

14. License

Add your preferred license. Example: MIT.

Quick check: Common commands
# Backend
cd backend
npm install
# put .env in backend/
npx nodemon app.js

# To test Cloudinary script
node test-cloudinary.js

# Frontend
cd frontend
npm install
npm run dev

Final suggestions (based on what I saw in your project)

Cloudinary: double-check the API secret and that .env is loaded. Restart nodemon after editing .env.

Routes: Ensure updateProductImages exists and exported in productController.js. Your productRoutes.js uses it — controller must export it.

Frontend: Replace hardcoded strings CampusThrift across the repo to Pass IT On. Use the getImageUrl helper for images.

Auth email: Update authController.js signup validation using the regex above and test with sample emails like a2023cse9360@imsec.ac.in.