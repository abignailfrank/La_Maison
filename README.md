# La Maison — Restaurant Website

A full-stack restaurant website built with **React (Vite)** + **Node.js/Express**.

---

## 📁 Project Structure

```
restaurant-app/
├── index.html
├── vite.config.js
├── package.json            ← Frontend deps
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css
│   ├── context/
│   │   └── AuthContext.jsx  ← JWT auth state
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx
│   └── pages/
│       ├── Home.jsx
│       ├── Menu.jsx
│       ├── About.jsx
│       ├── Contact.jsx
│       ├── Login.jsx
│       └── Signup.jsx
└── server/
    ├── package.json        ← Backend deps
    └── index.js            ← Express API
```

---

## 🚀 Getting Started

### 1. Install Frontend Dependencies

```bash
cd restaurant-app
npm install
```

### 2. Install Backend Dependencies

```bash
cd restaurant-app/server
npm install
```

### 3. Run Both Servers

**Terminal 1 — Backend (port 5000):**
```bash
cd restaurant-app/server
npm run dev
```

**Terminal 2 — Frontend (port 3000):**
```bash
cd restaurant-app
npm run dev
```

Open **http://localhost:3000** in your browser.

---

## 🔌 API Endpoints

| Method | Route | Auth | Description |
|--------|-------|------|-------------|
| POST | `/api/auth/signup` | No | Register a new user |
| POST | `/api/auth/login` | No | Login, returns JWT |
| GET | `/api/menu` | No | Get full menu |
| POST | `/api/reservation` | No | Submit a reservation |
| GET | `/api/reservations/mine` | ✅ JWT | Get user's reservations |
| GET | `/api/health` | No | Health check |

---

## 🌐 Pages

| Route | Page |
|-------|------|
| `/` | Home — Hero, Features, Specials, CTA |
| `/menu` | Menu — Tabbed by category |
| `/about` | About — Story, Values, Team |
| `/contact` | Contact — Info + Reservation Form |
| `/login` | Login page |
| `/signup` | Sign Up page |

---

## 🛠️ Tech Stack

- **Frontend:** React 18, Vite 5, React Router v6, Axios
- **Backend:** Node.js, Express 4, bcryptjs, jsonwebtoken
- **Styling:** Pure CSS (no framework) with CSS custom properties

---

## ⚠️ Notes

- The backend uses **in-memory storage** — data resets on server restart. Replace with MongoDB or PostgreSQL for production.
- JWT secret is hardcoded for development. Use environment variables in production.
