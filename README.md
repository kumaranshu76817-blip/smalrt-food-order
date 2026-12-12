# 🍔 FOODIE – Smart Food Ordering App

> **"Good Food, Good Mood!"**  
> A modern, responsive, interactive Smart Food Ordering web application built with **HTML5, CSS3, and Vanilla JavaScript** for the **Fundamentals of UI/UX** college project.

---

## 📌 Project Overview

**FOODIE** demonstrates core UI/UX design principles—consistency, visual hierarchy, accessibility, user control, error prevention, and immediate feedback—implemented in a complete 13-screen frontend prototype with persistent `localStorage` state.

### ✨ Key Features
- **13 Complete Interactive Screens**:
  1. Splash Screen
  2. Login & Sign Up (Demo Authentication + Validation)
  3. Home Dashboard (Categories, Popular Restaurants, Recommended Dishes, Special Offers)
  4. Search & Explore (Live Search, Category/Price/Rating Filters, Sorting)
  5. Restaurant Details (Restaurant Info & Interactive Menu)
  6. Food Details (High-Res Preview, Quantity Stepper, Special Instructions)
  7. Shopping Cart (Live Subtotal, Delivery Fee, Discount Calculation, Empty State)
  8. Checkout (Address Selection, Contact Validation, Promo Coupons)
  9. Payment (Demo COD, UPI, Credit/Debit Card — no real payment data collected)
  10. Order Confirmation (Generated Demo Order ID, Summary, ETA)
  11. Order Tracking (4-Stage Simulated Progress: Confirmed → Preparing → Out for Delivery → Delivered)
  12. My Orders (Order History, Status Badges, One-Click Reorder, Empty State)
  13. User Profile (Edit Profile, Manage Saved Addresses, Order History, Logout)
- **Full Persistence**: Cart items, user session, profile details, saved addresses, favorite restaurants, and order history persist in browser `localStorage`.
- **Responsive Design**: Adaptive mobile bottom navigation bar on phones and sleek desktop top navigation bar on tablets/laptops.
- **Zero Frameworks / Paid APIs**: Pure HTML5, CSS3, Vanilla JS, Google Fonts (`Poppins`), and inline crisp SVG icons.

---

## 🗂️ Project Folder Structure

```text
foodie-smart-food-ordering/
│
├── index.html                  # Semantic HTML5 markup for all 13 screens & modals
├── css/
│   └── style.css               # Design system tokens, responsive grid, components & animations
├── js/
│   └── script.js               # State management, routing, filtering, cart, checkout & tracking
├── assets/
│   ├── images/                 # High-resolution food & illustration assets
│   └── icons/                  # Brand logo & empty-state SVG illustrations
├── docs/
│   ├── UI_UX_DOCUMENTATION.md  # Complete 18-section UI/UX case study & documentation
│   └── FIGMA_AND_VIVA_GUIDE.md # Wireframes, Figma guide, PPT outline & Viva Q&A
└── README.md                   # Project setup & testing instructions
```

---

## 🚀 How to Run Locally (VS Code + Live Server)

1. **Open the Project Folder**:
   - Launch **Visual Studio Code**.
   - Click `File` → `Open Folder...` and select `foodie-smart-food-ordering`.
2. **Install Live Server Extension** (if not already installed):
   - Open Extensions (`Ctrl + Shift + X`), search for **Live Server** (by Ritwick Dey), and click **Install**.
3. **Launch the App**:
   - Open `index.html`.
   - Click **Go Live** in the bottom-right status bar (or right-click `index.html` → **Open with Live Server**).
   - The app opens automatically in Google Chrome (e.g., `http://127.0.0.1:5500/index.html`).

---

## 🎟️ Demo Credentials & Coupon Codes

- **Demo Login**: Click **"Continue as Demo User"** on the Login screen, or sign up with any valid email and a password of 6+ characters.
- **Demo Coupon Codes** (enter on the Checkout screen):
  - `FOODIE50` — **20% OFF** (up to ₹150) on orders of ₹200+
  - `WELCOME100` — **Flat ₹100 OFF** on orders of ₹399+
  - `FREEDEL` — **Free Delivery** (waives ₹40 delivery charge)

---

## 🎨 Brand Identity & Design System

| Token | Value | Usage |
|---|---|---|
| Primary Orange | `#FF6B35` | Primary CTAs, active tabs, brand highlights |
| Secondary Orange | `#FF8C42` | Gradients, hover accents, promo badges |
| Background | `#FFF9F5` | Warm app canvas background |
| Surface White | `#FFFFFF` | Cards, inputs, navigation bars |
| Primary Text | `#222222` | Headings and main copy |
| Secondary Text | `#777777` | Metadata, subtitles, captions |
| Success | `#22C55E` | Confirmations, veg badges, delivered status |
| Error | `#EF4444` | Validation errors, destructive actions |
| Font Family | `Poppins` | Google Fonts (400, 500, 600, 700) |

---

## 📚 Additional Documentation

- Read the full 18-chapter **Fundamentals of UI/UX** case study in [`docs/UI_UX_DOCUMENTATION.md`](docs/UI_UX_DOCUMENTATION.md).
- Read the **Wireframe Plan, Figma Step-by-Step Guide, Presentation Outline & Viva Q&A** in [`docs/FIGMA_AND_VIVA_GUIDE.md`](docs/FIGMA_AND_VIVA_GUIDE.md).

---

*Note: All user personas, usability test scenarios, restaurant menus, order IDs, payment flows, and order tracking updates in this project are simulated for educational demonstration purposes.*
