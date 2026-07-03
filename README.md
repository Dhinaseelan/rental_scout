# 🏠 Rental Scout Full-Stack v1

## 📖 Overview
Rental Scout is a full-stack application designed to help renters browse and compare homes.  
The v1 release focuses on building a simple listings system with a clean frontend and a functional backend API.

---

## ✨ Features
- View all rental listings in a grid format
- See detailed information for each listing
- Responsive design for desktop and mobile
- Backend API for fetching listings data

---

## 📊 Data Model
Each rental listing includes:
- `id` – Unique identifier
- `title` – Short headline (e.g., “Cozy 2BHK in Chennai”)
- `location` – City, neighborhood, or address
- `price` – Monthly rent
- `bedrooms` – Number of bedrooms
- `description` – Detailed property info
- `imageUrl` – Photo of the property

*(Optional for future versions: bathrooms, squareFeet, amenities, contactInfo)*

---

## ⚙️ Backend
**Tech Stack:** Node.js, Express, postgres.sql

**Routes:**
- `GET /api/listings` → Fetch all listings
- `GET /api/listings/:id` → Fetch single listing details

*(Future additions: POST, PUT, DELETE for admin use)*

---

## 🖥️ Frontend
**Tech Stack:** React + TailwindCSS (or Material UI)

**Pages:**
- **Listings Page** → Displays all rentals with filters
- **Listing Details Page** → Shows property details with image, description, and price
- **home page** -> contain both login and logout 

---

## 🚀 Deployment
- **Backend:** Render / Heroku / AWS
- **Frontend:** Vercel / Netlify
- **Database:** MongoDB Atlas or Supabase
- **Version Control:** GitHub with CI/CD pipeline

---

## 📦 Installation

### Backend
```bash
cd backend
npm install
npm run dev
