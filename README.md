# 🛒 FreshCart — MERN Grocery Delivery App

A production-ready full-stack grocery delivery web application built with MongoDB, Express, React, and Node.js.

---

<img width="959" height="461" alt="image" src="https://github.com/user-attachments/assets/84dd98c3-f871-4a7d-a01d-16b825e12131" />

<img width="959" height="460" alt="image" src="https://github.com/user-attachments/assets/d03513c0-c898-4c2d-8ef1-c4c402b6895d" />
<img width="959" height="460" alt="image" src="https://github.com/user-attachments/assets/c9e3b6aa-742c-406d-b928-87af86393b04" />

<img width="959" height="458" alt="image" src="https://github.com/user-attachments/assets/42ed65c5-8401-4a6e-9eca-001a104564b4" />
<img width="678" height="440" alt="image" src="https://github.com/user-attachments/assets/cb2434c8-f2ae-4d4c-af1a-f055fbbadbcd" />
<img width="605" height="202" alt="image" src="https://github.com/user-attachments/assets/5ff48906-6ad4-455a-a98e-898f0447c348" />
<img width="959" height="448" alt="image" src="https://github.com/user-attachments/assets/e4545d0b-23de-4e58-ba20-0a26e46db2db" />
<img width="957" height="325" alt="image" src="https://github.com/user-attachments/assets/ed07ce24-d355-429a-9728-aba48cc6bc49" />

## 📁 Project Structure

```
freshcart/
├── backend/
│   ├── config/         # DB connection + seed script
│   ├── controllers/    # Business logic
│   ├── middleware/     # JWT auth + validation handler
│   ├── models/         # Mongoose schemas
│   ├── routes/         # Express routers
│   ├── validators/     # express-validator rules
│   ├── server.js
│   └── .env
└── frontend/
    ├── src/
    │   ├── components/ # Navbar, ProductCard, SearchBar, UI
    │   ├── context/    # AuthContext, CartContext
    │   ├── pages/      # All pages + admin/
    │   └── services/   # Axios API layer
    └── .env
```

---

## ⚙️ Environment Variables

### Backend — `backend/.env`
```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/freshcart?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

### Frontend — `frontend/.env`
```env
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 🚀 Local Setup

### 1. Clone & install

```bash
# Backend
cd freshcart/backend
npm install

# Frontend
cd freshcart/frontend
npm install
```

### 2. Configure MongoDB Atlas
- Create a free cluster at https://cloud.mongodb.com
- Whitelist your IP (or 0.0.0.0/0 for dev)
- Copy the connection string into `backend/.env`

### 3. Seed the database

```bash
cd freshcart/backend
npm run seed
```

This creates **30 products** and an **admin account**:
- Email: `admin@freshcart.com`
- Password: `admin123`

### 4. Run development servers

```bash
# Terminal 1 — Backend
cd freshcart/backend
npm run dev        # runs on http://localhost:5000

# Terminal 2 — Frontend
cd freshcart/frontend
npm start          # runs on http://localhost:3000
```

---

## 🌐 API Endpoints

| Method | Endpoint                    | Auth     | Description              |
|--------|-----------------------------|----------|--------------------------|
| POST   | /api/auth/register          | Public   | Register user            |
| POST   | /api/auth/login             | Public   | Login user               |
| GET    | /api/auth/profile           | User     | Get profile              |
| PUT    | /api/auth/profile           | User     | Update profile           |
| GET    | /api/auth/users             | Admin    | List all users           |
| GET    | /api/products               | Public   | List products (search/filter) |
| POST   | /api/products               | Admin    | Create product           |
| PUT    | /api/products/:id           | Admin    | Update product           |
| DELETE | /api/products/:id           | Admin    | Delete product           |
| POST   | /api/orders                 | User     | Place order              |
| GET    | /api/orders/my              | User     | My orders                |
| GET    | /api/orders/admin/all       | Admin    | All orders               |
| GET    | /api/orders/admin/stats     | Admin    | Dashboard stats          |
| PUT    | /api/orders/:id/status      | Admin    | Update order status      |
| GET    | /api/wallet                 | User     | Get wallet balance       |
| POST   | /api/wallet/add             | User     | Add money to wallet      |

---

## ☁️ Deployment

### Backend → Render
1. Push `backend/` to GitHub
2. Create a new **Web Service** on Render
3. Set environment variables in Render dashboard
4. Build command: `npm install`
5. Start command: `npm start`

### Frontend → Vercel
1. Push `frontend/` to GitHub
2. Import project on Vercel
3. Set `REACT_APP_API_URL=https://your-render-url.onrender.com/api`
4. Deploy — Vercel auto-runs `npm run build`

### Update CORS
In `backend/server.js`, add your Vercel URL to the `origin` array.

---

## ✨ Features

**User**
- JWT register/login with Formik + Yup validation
- Browse by category, search with debounce
- Add/remove/update cart (persisted in localStorage)
- Checkout with delivery slot selection
- Wallet top-up and payment
- Order history with quick reorder

**Admin**
- Dashboard with revenue, order stats, top products
- Full product CRUD with image preview
- Order management with status updates
- User directory

---

## 🛠 Tech Stack

| Layer      | Technology                          |
|------------|-------------------------------------|
| Frontend   | React 18, Tailwind CSS 3, Formik, Yup, Axios |
| Backend    | Node.js, Express, express-validator |
| Database   | MongoDB Atlas, Mongoose             |
| Auth       | JWT, bcryptjs                       |
| Deployment | Vercel (frontend), Render (backend) |
