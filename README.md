<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Georgia&size=40&duration=3000&pause=1000&color=4A7C59&center=true&vCenter=true&width=700&lines=🌿+AnandVan;Artisan+Crafts+%26+Organic+Living;Empowering+Lives+Through+Community" alt="Typing SVG" />

<br/>

<p align="center">
  <em>"A community born out of compassion — empowering physically challenged artisans and promoting organic, sustainable living."</em>
</p>

<br/>

[![Live Site](https://img.shields.io/badge/🌐%20Live%20Site-AnandVan-4A7C59?style=for-the-badge&logoColor=white)](https://anandvan-delta.vercel.app)
&nbsp;
[![GitHub](https://img.shields.io/badge/⭐%20Star%20on%20GitHub-yash5123%2FAnandvan-181717?style=for-the-badge&logo=github)](https://github.com/yash5123/Anandvan)
&nbsp;
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br/>

![React](https://img.shields.io/badge/React%2018-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=flat-square&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=flat-square&logo=mongodb&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)
![Render](https://img.shields.io/badge/Render-46E3B7?style=flat-square&logo=render&logoColor=black)

</div>

---

## 📖 Table of Contents

- [🏡 About](#-about-the-project)
- [✨ Features](#-features)
- [🛠️ Tech Stack](#️-tech-stack)
- [📡 API Reference](#-api-reference)
- [🚀 Getting Started](#-getting-started)
- [🔑 Environment Variables](#-environment-variables)
- [🌐 Deployment](#-deployment)
- [🔒 Security](#-security)
- [📊 Village Data](#-village-data)

---

## 🏡 About the Project

**AnandVan** (also known as Anandwan) is a real ashram-village in **Warora, Maharashtra, India**, founded by Dr. Vikas Amte under Maharogi Sewa Samiti. The village is home to over **1,757 residents** — including differently-abled individuals, leprosy survivors, and their families — who practice organic farming, artisan crafts, and community-led self-reliance.

This web application is AnandVan's **complete digital presence**, built to:

| 🎯 Purpose | 💡 How |
|---|---|
| 🛒 Reach global buyers | Handcrafted products shop with cart + payments |
| 💝 Accept donations | Secure donation portal with leaderboard |
| 🌾 Share the village story | Census data, timelines, resident spotlights |
| 👤 Build trust | Personal dashboards with order and donation history |

---

## ✨ Features

<details>
<summary>🛍️ <strong>Artisan Shop</strong></summary>
<br/>

- Browse products across **5 categories**: Sarees, Kurtas & Kurtis, Shawls & Dupattas, Kids' Wear, Accessories
- Full-text **search** across names, descriptions, and fabric types
- **Filter** by category, price range, color, and fabric
- Product pages with **Cloudinary** image galleries and artisan bios
- **Persistent cart** (localStorage) — requires Google login to checkout
- **Razorpay** payment integration + Cash on Delivery
- Sequential order numbers `#0001–#9999` with auto-wrap

</details>

<details>
<summary>💝 <strong>Donation System</strong></summary>
<br/>

- One-time or **monthly recurring** donations
- Preset amounts (**₹500, ₹1,000, ₹2,000, ₹5,000**) or any custom amount
- Live **Community Leaderboard** of recent supporters
- Animated **success modal** on donation completion
- **80G tax receipt** sent automatically via Gmail
- Full donation history with **printable receipts** in dashboard

</details>

<details>
<summary>🔐 <strong>Authentication</strong></summary>
<br/>

- **Google OAuth 2.0** via Passport.js — one-click sign in
- Session via `httpOnly` JWT cookie — no token exposed to JavaScript
- New users → `/welcome` page + welcome email
- Returning users → `/dashboard`
- Cart add is **auth-gated** with a toast prompting Google login

</details>

<details>
<summary>👤 <strong>User Dashboard</strong></summary>
<br/>

- 📋 **Profile** — edit phone (Indian +91 format) and city
- 📍 **GPS City Detect** — BigDataCloud reverse geocode (no API key needed)
- 📦 **Order History** — status badges, item names, totals, mark as delivered
- 💚 **Donation History** — full list with printable PDF-style receipts
- ⚙️ **Settings** — Google account info, role, member since date, sign out

</details>

<details>
<summary>🏘️ <strong>Village Dashboard (About Page)</strong></summary>
<br/>

- Live **Census 2011 data** auto-seeded on every backend deploy
- Population, SC/ST, literacy, sex ratio fact cards
- Interactive **charts** and stat summaries
- **Google Maps** embed for exact village location

</details>

<details>
<summary>🏠 <strong>Homepage</strong></summary>
<br/>

- Animated **Hero** with floating decorative elements
- **Impact Marquee** scrolling real-time statistics
- Village **History Timeline** with milestones
- **Featured Products** strip from shop
- **Resident Spotlight** — showcasing individual artisans
- **Newsletter** signup with sparkle animation
- **Floating Donate Widget** — persistent across all pages

</details>

---

## 🛠️ Tech Stack

### 🖥️ Frontend

| Technology | Purpose |
|---|---|
| ⚛️ React 18 + Vite | UI framework + dev server |
| 🎨 TailwindCSS v4 | Utility-first styling |
| 🔀 React Router v6 | Client-side routing |
| 🎬 Framer Motion | Page transitions, animations |
| 🌐 Axios | API calls with `withCredentials` |
| 🗃️ React Context API | Auth & Cart global state |
| 🔔 React Hot Toast | Notifications |
| 🖱️ Lucide React | Icon set |
| 🚀 Vercel | Hosting + SPA redirect rules |

### ⚙️ Backend

| Technology | Purpose |
|---|---|
| 🟢 Node.js 18+ | Server runtime |
| 🚂 Express.js | REST API framework |
| 🍃 MongoDB + Mongoose | Database + ODM |
| 🔑 Passport.js (Google) | OAuth 2.0 authentication |
| 🍪 JWT (httpOnly cookies) | Secure session management |
| ☁️ Cloudinary + Multer | Image upload (memory storage) |
| 📧 Nodemailer | Gmail SMTP email sending |
| 🛡️ Helmet + CORS | Security headers |
| 🚦 express-rate-limit | API rate limiting |
| 📜 Morgan | HTTP request logging |
| 🌐 Render | Cloud hosting |

---

## 📡 API Reference

Base URL: `https://anandvan.onrender.com/api`

### 🔑 Authentication

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/auth/google` | Public | Start Google OAuth flow |
| `GET` | `/auth/google/callback` | Public | OAuth callback handler |
| `GET` | `/auth/me` | 🔒 | Get current user |
| `POST` | `/auth/logout` | Public | Clear cookie + end session |

### 🛍️ Products

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/products` | Public | List with `?category=&search=&minPrice=&maxPrice=&sort=&page=&limit=` |
| `GET` | `/products/featured` | Public | Up to 6 featured in-stock products |
| `GET` | `/products/by-resident/:id` | Public | Products by a specific artisan |
| `GET` | `/products/:slug` | Public | Single product + 3 related |

### 📦 Orders

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/orders` | 🔒 | Create a new order |
| `GET` | `/orders/:id` | 🔒 | Get order detail |
| `PATCH` | `/orders/:id/deliver` | 🔒 | Mark as delivered |

### 💝 Donations

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/donations/mock-donate` | Public | Record a donation |
| `GET` | `/donations/leaderboard` | Public | Recent supporters `?limit=5` |

### 👤 Users (Self)

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `PUT` | `/users/me/profile` | 🔒 | Update phone + city |
| `GET` | `/users/me/orders` | 🔒 | All user orders |
| `GET` | `/users/me/donations` | 🔒 | All user donations |

### 🏘️ Village & Health

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `GET` | `/village` | Public | Full census and demographic data |
| `GET` | `/health` | Public | API health check |

---

## 🚀 Getting Started

### Prerequisites

- ![Node](https://img.shields.io/badge/Node.js-v18+-339933?style=flat-square&logo=node.js) 
- ![npm](https://img.shields.io/badge/npm-v9+-CB3837?style=flat-square&logo=npm)
- MongoDB Atlas account (free tier)
- Google Cloud project with OAuth 2.0 credentials
- Cloudinary account (free tier)

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/yash5123/Anandvan.git
cd Anandvan
```

### 2️⃣ Set Up the Backend

```bash
cd backend
npm install
cp .env.example .env   # fill in all values
npm run dev            # starts on http://localhost:5000
```

> 💡 On first run, the Village census data is **auto-seeded** into MongoDB — no manual step needed.

### 3️⃣ Set Up the Frontend

```bash
cd frontend
npm install
cp .env.example .env.local   # set VITE_API_URL=http://localhost:5000/api
npm run dev                   # starts on http://localhost:5173
```

### 4️⃣ Configure Google OAuth Redirect

In [Google Cloud Console](https://console.cloud.google.com/) → Credentials → OAuth Client ID → add:
```
http://localhost:5000/api/auth/google/callback
```

---

## 🔑 Environment Variables

### Backend (`backend/.env`)

| Variable | Required | Description |
|---|---|---|
| `MONGODB_URI` | ✅ | MongoDB Atlas connection string |
| `GOOGLE_CLIENT_ID` | ✅ | Google OAuth Client ID |
| `GOOGLE_CLIENT_SECRET` | ✅ | Google OAuth Client Secret |
| `JWT_SECRET` | ✅ | Min 32-char random secret |
| `RAZORPAY_KEY_ID` | ❌ | Razorpay Key ID |
| `RAZORPAY_KEY_SECRET` | ❌ | Razorpay Key Secret |
| `CLOUDINARY_CLOUD_NAME` | ✅ | Cloudinary cloud name |
| `CLOUDINARY_API_KEY` | ✅ | Cloudinary API key |
| `CLOUDINARY_API_SECRET` | ✅ | Cloudinary API secret |
| `SMTP_EMAIL` | ✅ | Gmail address for sending emails |
| `SMTP_PASSWORD` | ✅ | Gmail App Password |
| `FRONTEND_URL` | ✅ | Vercel deployment URL (for CORS) |
| `NODE_ENV` | ✅ | `development` or `production` |

### Frontend (`frontend/.env.local`)

| Variable | Required | Description |
|---|---|---|
| `VITE_API_URL` | ✅ | Backend API base URL |
| `VITE_RAZORPAY_KEY_ID` | ❌ | Razorpay publishable key |

> ⚠️ Never commit `.env` or `.env.local` — only `.env.example` files are in the repo.

---

## 🌐 Deployment

### Frontend → Vercel

| Setting | Value |
|---|---|
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| SPA Rewrite | Handled by `vercel.json` |

### Backend → Render

| Setting | Value |
|---|---|
| Root Directory | `backend` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Auto-Deploy | ✅ On push to `main` |

---

## 🔒 Security

| Feature | Implementation |
|---|---|
| 🍪 Session | `httpOnly`, `secure`, `sameSite: none` JWT cookie |
| 🛡️ Headers | Helmet.js on all routes |
| 🚦 Rate Limiting | Stricter on `/auth`, general on all routes |
| 🌐 CORS | Restricted to `FRONTEND_URL` only |
| ☁️ Uploads | Memory storage — files never touch server disk |
| 🔐 Secrets | All via `process.env`, zero in source code |

---

## 📊 Village Data

> Source: **Census of India 2011** · [VillageInfo.org/540197](https://villageinfo.org/village/540197)

| 📈 Metric | 🔢 Value |
|---|---|
| 👥 Total Population | 1,757 |
| 👨 Male / 👩 Female | 873 / 884 |
| 🏠 Households | 453 |
| 📚 Literacy Rate | 57.31% |
| ♿ SC Population | 265 (15.08%) |
| 🌿 ST Population | 271 (15.42%) |
| ⚖️ Sex Ratio | 1,013 per 1,000 males |
| 📍 Location | Warora, Chandrapur, Maharashtra |

---

## 🤝 Contributing

1. 🍴 Fork the repository
2. 🌿 Create a branch: `git checkout -b feature/your-feature`
3. ✏️ Make changes + test locally
4. 💬 Commit: `git commit -m "feat: your feature description"`
5. 🚀 Push: `git push origin feature/your-feature`
6. 🔁 Open a Pull Request against `main`

---

## 📞 Contact

<div align="center">

**Maharogi Sewa Samiti — AnandWan**
At & Post Anandwan, Tal. Warora, Dist. Chandrapur, Maharashtra — 442914

📞 `+91-7176-282034` &nbsp;|&nbsp; 📧 `anandwan@gmail.com` &nbsp;|&nbsp; 📘 [Facebook](https://www.facebook.com/Anandwansmartvillage/)

</div>

---

<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Georgia&size=20&duration=3000&pause=2000&color=4A7C59&center=true&vCenter=true&width=600&lines=Every+purchase+empowers+a+life.;Every+donation+seeds+hope.;Thank+you+for+being+part+of+Anandvan+🌿" alt="Footer typing" />

<br/>

⭐ **If this project inspired you, please give it a star!** ⭐

</div>
