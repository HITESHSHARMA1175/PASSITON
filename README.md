# Pass IT On (formerly CampusThrift)

**Pass IT On** is a student-only campus marketplace that allows college students to buy and sell items securely within their institution.

This repository contains **both backend and frontend** code:

- `backend/` — Express + MongoDB REST API  
- `frontend/` — React (Vite) frontend application  

---

## 📑 Table of Contents
1. Project Overview  
2. Tech Stack  
3. Features  
4. Folder Structure  
5. Environment Variables  
6. Setup & Run (Development)  
7. Backend API List  
8. Frontend Notes  
9. Cloudinary Setup & Common Errors  
10. Signup Email Validation (IMSEC format)  
11. Change Site Name (CampusThrift → Pass IT On)  
12. Troubleshooting & Tips  
13. Contributing  
14. License  

---

## 1. Project Overview

**Pass IT On** is a campus-only marketplace where students can list items such as books, electronics, and furniture.  
Users can browse listings, contact sellers, and manage their own products via a dashboard.

The backend handles:
- Authentication
- Products
- Orders
- Image uploads (local or Cloudinary)
- Admin actions (blacklisting)

The frontend is a modern React application with clean UI and multiple pages.

---

## 2. Tech Stack

### Backend
- Node.js (v18+ recommended)
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Multer (file uploads)
- Cloudinary (optional image hosting)

### Frontend
- React.js
- Vite
- Redux Toolkit
- Tailwind CSS / Custom UI

### Developer Tools
- nodemon
- Vite Dev Server
- Postman
- Git & GitHub

---

## 3. Features

- Student-only signup & login (JWT)
- Create, update, delete product listings
- Upload up to 4 images per product
- Local or Cloudinary-based image storage
- Product search & filtering
- Seller profile & contact info
- Dashboard (My Products, Create Product, Settings)
- Admin product blacklist / un-blacklist
- Policy pages (Terms, Privacy, Shipping, Refunds)

---

## 4. Folder Structure
/backend
/controllers
/db
/middlewares
/models
/routes
/uploads
/utils
app.js
test-cloudinary.js
package.json
.env

/frontend
src/
components/
pages/
redux/
App.jsx
package.json
.env

README.md


---

## 5. Environment Variables

### Backend (`backend/.env`)
PORT=4000
MONGO_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/<db>
JWT_SECRET=superSecretKey123
SESSION_SECRET=sessionSecret123
CLIENT_URL=http://localhost:5173

Optional (Cloudinary)

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret


⚠️ Do not wrap Cloudinary values in quotes.

---

### Frontend (`frontend/.env`)
VITE_API_URL=http://localhost:4000/api

---

## 6. Setup & Run (Development)

### Backend
```bash
cd backend
npm install
npx nodemon app.js

cd frontend
npm install
npm run dev


---

## 7. Backend API List (Summary)

All routes are prefixed with `/api`.

### Auth
- `POST /api/signup` — Create account (email validation applied)
- `POST /api/login` — Login & return JWT
- `GET /api/get-user` — Get current authenticated user

### Products
- `POST /api/create-product`
- `GET /api/get-products`
- `GET /api/get-product-by-slug/:slug`
- `GET /api/get-product-by-name/:name`
- `GET /api/get-my-products`
- `PUT /api/update-product/:id`
- `PUT /api/update-product-images/:id`
- `DELETE /api/delete-product/:id`
- `PUT /api/blacklist-product/:id`
- `PUT /api/remove-blacklist-product/:id`

---

## 8. Frontend Notes (Important)

`product.images` may be stored as:
- Local paths: `["/uploads/image.jpg"]`
- Cloudinary objects: `{ url, public_id }`

Use a safe helper:

```js
const getImageUrl = (product) => {
  if (!product?.images || product.images.length === 0) return "/placeholder.png";
  const first = product.images[0];
  if (typeof first === "string") return first;
  if (first?.url) return first.url;
  return "/placeholder.png";
};
9. Cloudinary Setup & Common Errors
Setup

Sign in to https://cloudinary.com

Dashboard → API Keys

Copy Cloud Name, API Key, API Secret

Add them to backend/.env and restart the server.

Test Upload
cd backend
Common Issues

Invalid signature → wrong API secret or .env not loaded

API key undefined → running server from wrong folder

Always restart nodemon after env changes

10. Signup Email Validation (IMSEC Format)

Allowed email format:a2023cse9360@imsec.ac.in

Regex used:/^a(202[0-9])[a-z]{2,4}\d{4}@imsec\.ac\.in$/i

Apply in authController.js inside the signup handler.

11. Troubleshooting & Tips

Restart backend after .env updates

Ensure all controller functions are exported properly

Check backend logs for detailed error messages

Ensure Cloudinary config runs before image uploads

If avoiding Cloudinary, fall back to local uploads

12. Contributing

Create a feature branch

Make and test changes locally

Commit with a clear message

Open a Pull Request

13. License

This project is licensed under the MIT License.

👤 Author

Hitesh Sharma

GitHub: https://github.com/HITESHSHARMA1175

LinkedIn: https://www.linkedin.com/in/hiteshsharma01


---

If you want, I can now:
- Add **badges & screenshots**
- Split README into **frontend / backend**
- Write a **resume-ready project description**
- Add **deployment steps (Vercel + Render)**

Just tell me the next step.

node test-cloudinary.js

