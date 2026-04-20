<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=180&section=header&text=AnandVan&fontSize=72&fontColor=ffffff&animation=fadeIn&fontAlignY=35&desc=Forest%20of%20Joy%20%E2%80%94%20Where%20Craft%20Meets%20Purpose&descAlignY=62&descSize=20" width="100%"/>

<div align="center">

[![Typing SVG](https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&pause=1000&color=4A6741&center=true&vCenter=true&width=700&lines=🌿+Handcrafted+by+Unbroken+Spirits;🛒+Shop+Ethical+Artisan+Goods;❤️+Donate+to+Empower+Lives;🎥+Watch+Real+Artisan+Stories;🌦️+Live+Farm+Weather+on+the+Homepage)](https://git.io/typing-svg)

<br/>

[![Live Demo](https://img.shields.io/badge/🌐_Live_Demo-Visit_Now-4A6741?style=for-the-badge)](https://anandvan-delta.vercel.app/)
&nbsp;
[![Status](https://img.shields.io/badge/Status-Live_&_Deployed-43aa8b?style=for-the-badge&logo=vercel)](https://anandvan-delta.vercel.app/)

<br/>

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)

<br/>

*A full-stack platform where marginalized artisans sell their work, donors fund their lives, and the world finally listens to their story.*

</div>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" />

## 🎯 About

AnandVan (meaning **"Forest of Joy"**) is a sanctuary in Pune where physically challenged individuals — many recovering from leprosy, severe disability, or social ostracization — find purpose through traditional weaving and artisanship. This platform is their digital storefront, donation channel, and storytelling stage — all in one.

You can browse and buy handcrafted sarees, kurtas, cloth paintings, and more. You can donate ₹500 or ₹50,000. You can watch a 2-minute video of an artisan weaving on a traditional pit loom and understand exactly where your money goes. Every feature exists to close the distance between the artisan and the world.

The site itself is a technical flex too — canvas sparks, real-time weather from the farm, GPS city detection, printable donation receipts, and a live donor leaderboard all built into a silky-smooth, dark-mode-ready interface.

> [!NOTE]
> AnandVan began in 2010 with 50 acres of barren wasteland. By 2015, 20 artisans had found shelter. By 2020, 100% organic certification. By 2024 — this website.

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" />

## 🌐 Live Demo

<div align="center">

[![Visit AnandVan](https://img.shields.io/badge/🌿_Open_AnandVan-anandvan--delta.vercel.app-blueviolet?style=for-the-badge)](https://anandvan-delta.vercel.app/)

*Open it. Click anywhere. Golden sparks will greet you.*

</div>

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" />

## 🔄 How It Works

1. 🏡 **Land on the homepage** — You're greeted by a full-viewport hero with an animated title, two glowing CTA buttons, and a live weather card showing the current temperature, wind, and humidity *at the actual AnandVan farm* in Pune. No API key. Just vibes and Open-Meteo.

2. ✨ **Click anywhere** — Golden sparks burst out from your cursor. Every single click. A custom canvas animation fires 8 spark particles in all directions and fades them out smoothly. It's tiny and it's delightful.

3. 🛍️ **Browse the shop** — You see sarees, kurtas, dupattas, bedcovers, bags, and cloth paintings all laid out in a responsive grid. Filter by category or type in the search bar — results update live. Click a product to open its detail page.

4. 🛒 **Add to cart** — A slide-in drawer opens from the right. Your cart count badge updates instantly on the navbar icon.

5. 🎥 **Meet the artisans** — Head to Community. Watch four auto-playing looped videos of artisans at their pit looms. Next to each video, read their story — "The Struggle" (what they overcame) and "The Process" (what they do now). Click the video for a full-screen lightbox. Flip to the Gallery tab for 12 real photos in a dynamic bento grid.

6. ❤️ **Donate** — Pick ₹500, ₹1000, ₹2000, ₹5000, or type any custom amount. Toggle between one-time and monthly. Add a message. Hit donate. A login gate appears if you're not signed in — one click with Google and you're through. A success modal with a pulsing animated heart confirms your gift. The recent supporters sidebar updates live.

7. 📊 **Check your dashboard** — After logging in via Google OAuth, your personal dashboard has four tabs: profile info (with GPS city auto-detection), full order history, your donation receipts (printable!), and account settings.

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" />

## ✨ Features

### 🌿 Core Experience

- 🌦️ **Live Farm Weather Widget** — The homepage hero shows real-time temperature, wind speed, and humidity for AnandVan's Pune coordinates, fetched from Open-Meteo with zero API keys required. It appears as a glassmorphic card floating in the hero section.

- ✨ **ClickSpark Effect** — A custom canvas-based particle system fires 8 golden spark lines from wherever you click on the page. They radiate outward, fade gracefully, and run at 60fps using `requestAnimationFrame`. It's wholesome every time.

- 📜 **Scroll Progress Bar** — A thin green line tracks how far you've scrolled down any page, sitting fixed at the very top of the viewport.

- 🌙 **Full Dark Mode** — Every single component has a dark variant. Toggle it from the navbar. The transition is smooth and system-wide, including the glassmorphic navbar, product cards, and modals.

- 🎬 **Animated Loading Screen** — Plays on first load before the main content appears.

> [!TIP]
> The ClickSpark is built entirely from scratch using a canvas element that sits fixed at 100vw × 100vh with `pointerEvents: none`, so it never blocks any UI interaction. Clean engineering, satisfying result.

### 🛒 Shop & Products

- 🔍 **Live Product Search** — Type anything in the search bar and the product grid filters in real time without a page reload.

- 🏷️ **Category Filters** — One-click filter pills: All / Clothing / Home / Accessories / Cloth Painting. Active state animates with a shadow lift and colour change.

- 📦 **Product Detail Pages** — Each product has its own route (`/product/:id`) with full details, fabric, colors, sizes, and maker info.

- 🛍️ **Slide-In Cart Drawer** — Your cart slides in from the right edge of the screen. Cart item count shows as a live badge on the shopping bag icon in the navbar.

### ❤️ Donate

- 💰 **Preset + Custom Amounts** — Four preset buttons (₹500 / ₹1000 / ₹2000 / ₹5000) plus a free-input custom amount field. Digits only, validated.

- 🔁 **One-Time or Monthly** — A smooth toggle lets you switch donation frequency. The button label updates dynamically.

- 🏆 **Live Recent Supporters Sidebar** — Shows the 3 most recent donors with their names, amounts, and a "minutes ago" timestamp in real time.

- 🥇 **Community Leaderboard Modal** — Click "View Community Leaderboard" to see all donors ranked with their messages in a scrollable modal.

- 🔐 **Login Gate** — If you try to donate without being signed in, a polished modal pops up prompting Google sign-in. It even shows the exact amount you were about to donate.

- 🎉 **Success Modal** — After a successful donation, an animated pulsing heart fills the screen with your name and amount. Feels genuinely good.

> [!TIP]
> The donation system uses Razorpay under the hood and sends 80G tax exemption receipts via Nodemailer. The leaderboard fetches from a live `/donations/leaderboard` API endpoint.

### 🎥 Community & Stories

- 📹 **Artisan Video Stories** — Four auto-playing, muted, looping videos of real artisans at work. Each is paired with a "The Struggle" card (what they overcame) and "The Process" card (what they do now) laid out in alternating left-right flow.

- 🖼️ **Photo Gallery** — 12 real photos in a responsive bento masonry grid (2-to-4 columns). Hover any image for a scale + heart overlay animation. Click for a full-screen lightbox.

- 🔦 **Lightbox Modal** — Works for both videos and images. The backdrop blurs, the content springs in with Framer Motion, and there's a close button in the top-right corner.

### 👤 Dashboard (Logged-In Users)

- 📋 **Profile Tab** — Edit your Indian phone number (with a static `+91` prefix label and 10-digit validation) and your city. The "Locate Me" button uses your browser's geolocation and reverse-geocodes it via BigDataCloud — no API key.

- 📦 **Order History** — A full table of your past orders with sequential Order IDs (`#0001`, `#0002`…), dates, item names, totals, and colour-coded status badges (pending / confirmed / shipped / delivered / cancelled). You can self-mark an order as delivered.

- 🧾 **Donation Receipts** — Every donation appears in a card with amount, date, frequency, and cause. Click "Receipt" to open a styled modal with your full receipt — donor name, email, amount, transaction ID — with a "Print" button that triggers `window.print()`.

- ⚙️ **Settings Tab** — Shows your Google profile picture, email, role, phone, city, and member-since date. One-click sign-out.

> [!NOTE]
> The dashboard is a protected route — unauthenticated users are redirected. Authentication is handled via Google OAuth 2.0 through Passport.js on the backend, with JWTs stored in httpOnly cookies.

### 🎨 UI & Polish

- 🌊 **Glassmorphic Navbar** — A floating pill-shaped nav that transitions from transparent to frosted glass as you scroll. The active page gets an animated underline indicator powered by Framer Motion's `layoutId`.

- 💥 **Animated Content Reveals** — Sections across every page use a custom `AnimatedContent` component that triggers scroll-based entrance animations (slide up, left, right).

- 🌅 **LightRays Effect** — Atmospheric radial light beams render behind the hero and about page headers.

- 🍞 **Toast Notifications** — `react-hot-toast` pops up contextual success/error messages for every user action — profile saves, order updates, failed fetches — in the bottom-right corner with glassmorphic styling.

- 🔴 **Floating Donate Widget** — A persistent heart button floats on every page, linking to the donate page so the call-to-action is never more than one click away.

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" />

## 💡 Who Can Use This?

<div align="center">

| 👤 Who | 🎯 What they do with it |
|--------|------------------------|
| 🧵 Textile lovers | Browse and buy authentic handwoven sarees, kurtas, and dupattas made on traditional pit looms |
| 💚 Conscious shoppers | Find 100% organic, fairly-traded goods that directly pay the artisan who made them |
| 🙏 Donors & philanthropists | Make one-time or monthly donations and download a printable 80G tax-exempt receipt |
| 📱 NGO supporters | Track their giving history, see recent donations in the leaderboard, and feel part of a movement |
| 🎓 Students & researchers | Explore a real working model of inclusive economy — disability + craft + technology |
| 🌿 Sustainability advocates | Shop home goods (bedcovers, bags) and accessories that carry zero fast-fashion guilt |
| 🎨 Art collectors | Pick up original cloth paintings — Swan and Flowers, Plumeria — made by resident artisans |
| 🏥 Healthcare workers | Refer patients to AnandVan's model of rehabilitation through craft and community |

</div>

> [!IMPORTANT]
> Every purchase from the shop directly funds an artisan's daily wages, medical care, and housing at AnandVan. This isn't charity — it's fair trade between you and the maker.

> [!TIP]
> Monthly donations are especially impactful — they let AnandVan plan long-term purchases of raw materials (seeds, threads, wood) rather than living hand-to-mouth on one-off contributions.

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" />

## 🛠️ Built With

<div align="center">

| Technology | What it does in this project |
|---|---|
| ![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB) | Powers every interactive UI component — the shop, the cart, the dashboard, the modals |
| ![Vite](https://img.shields.io/badge/Vite_8-646CFF?style=for-the-badge&logo=vite&logoColor=white) | Builds and serves the frontend at lightning speed with HMR during development |
| ![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white) | Drives every entrance animation, the navbar indicator, lightbox spring physics, and tab transitions |
| ![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white) | Handles all styling with custom `earth-*` and `nature-*` colour tokens for the earthy palette |
| ![Recharts](https://img.shields.io/badge/Recharts-FF6B6B?style=for-the-badge&logo=chartdotjs&logoColor=white) | Renders the Village Dashboard data visualisations on the About page |
| ![React Router](https://img.shields.io/badge/React_Router_v7-CA4245?style=for-the-badge&logo=reactrouter&logoColor=white) | Handles all client-side routing including the protected dashboard route |
| ![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white) | Runs the Express API server that powers auth, orders, products, and donations |
| ![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white) | Stores users, products (with text search indexes), orders, donations, and residents |
| ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=for-the-badge&logo=mongoose&logoColor=white) | Defines schemas for Products, Residents, Orders, Donations — with auto-slugs and virtuals |
| ![Passport](https://img.shields.io/badge/Passport.js_Google_OAuth-34A853?style=for-the-badge&logo=google&logoColor=white) | Handles the complete Google OAuth 2.0 login flow on the backend |
| ![JWT](https://img.shields.io/badge/JWT-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white) | Issues httpOnly cookie-based tokens to keep sessions secure after Google login |
| ![Razorpay](https://img.shields.io/badge/Razorpay-02042B?style=for-the-badge&logo=razorpay&logoColor=3395FF) | Payment gateway wired up to process real donations |
| ![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=for-the-badge&logo=cloudinary&logoColor=white) | Hosts all product images, gallery photos, and artisan media in the cloud |
| ![PDFKit](https://img.shields.io/badge/PDFKit-FF0000?style=for-the-badge&logo=adobeacrobatreader&logoColor=white) | Generates printable donation receipt documents from the backend |
| ![Nodemailer](https://img.shields.io/badge/Nodemailer-0A9EDC?style=for-the-badge&logo=maildotru&logoColor=white) | Sends 80G tax documentation and donation confirmation emails |
| ![Open-Meteo](https://img.shields.io/badge/Open--Meteo_API-00b4d8?style=for-the-badge&logo=icloud&logoColor=white) | Fetches live weather for the farm's GPS coordinates — no API key required |
| ![BigDataCloud](https://img.shields.io/badge/BigDataCloud_API-f72585?style=for-the-badge&logo=mapbox&logoColor=white) | Reverse-geocodes GPS coordinates to a city name for the profile "Locate Me" button |
| ![Helmet](https://img.shields.io/badge/Helmet.js-blueviolet?style=for-the-badge&logo=helmet&logoColor=white) | Adds security headers to every API response to prevent common web attacks |
| ![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white) | Deploys the frontend globally with zero config |
| ![Render](https://img.shields.io/badge/Render-46E3B7?style=for-the-badge&logo=render&logoColor=black) | Hosts the Express backend with auto-deploy from `render.yaml` |

</div>

The stack is a full MERN application (MongoDB, Express, React, Node) — but with a lot of personality layered on top. Two zero-key public APIs (Open-Meteo + BigDataCloud) power the most surprisingly delightful features. The frontend deploys to Vercel, the backend to Render, and they talk through Axios with cookie-based auth.

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" />

## 🤓 Did You Know?

> [!NOTE]
> 💬 The ClickSpark component calculates a fresh `getBoundingClientRect()` on every single click — not once on mount — so the sparks always appear at the exact pixel you clicked, even on scrolled pages.

> [!NOTE]
> 💬 The weather widget uses **WMO Weather Interpretation Codes** to decide which icon to show — codes ≤ 3 show a sun ☀️, codes ≤ 69 show rain 🌧️, and anything else gets a cloud ☁️. It maps weather science directly to React components.

> [!NOTE]
> 💬 Every product in the Mongoose schema has a **text index across `name`, `description`, and `fabric`** — meaning the MongoDB backend can do full-text fuzzy search across all three fields with a single query.

> [!NOTE]
> 💬 The About page's journey timeline goes back to **2010** — 15 years of AnandVan's history is encoded directly into the component. The whole platform is also a historical record.

> [!NOTE]
> 💬 The Resident model has a **virtual field** called `products` that auto-populates all items a specific artisan made — so every product in the shop is traceable back to the human hands that made it.

<img src="https://raw.githubusercontent.com/andreasbm/readme/master/assets/lines/rainbow.png" />

<div align="center">

Made with ❤️ by the **AnandVan Team**

*For the weavers, the dreamers, and the unbroken.*

[![Visit AnandVan](https://img.shields.io/badge/🌿_anandvan--delta.vercel.app-Visit_Now-43aa8b?style=for-the-badge)](https://anandvan-delta.vercel.app/)

</div>

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=6,11,20&height=120&section=footer" width="100%"/>
