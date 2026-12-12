# FOODIE – Smart Food Ordering App: UI/UX Design Documentation

> **Subject:** Fundamentals of UI/UX  
> **Project Title:** FOODIE – Smart Food Ordering Application  
> **Tagline:** *"Good Food, Good Mood!"*  
> **Note on Academic Integrity:** The user personas, empathy map, and usability testing scenarios in this document are **illustrative sample artifacts** created to demonstrate standard UI/UX methodology for a college project and do not represent real-world empirical survey data.

---

## 1. Project Introduction

FOODIE is a responsive, user-centric Smart Food Ordering web application designed to streamline how students, working professionals, and families discover local restaurants, browse menus, customize meals, apply discounts, and place food orders online. Built using pure HTML5, CSS3, and Vanilla JavaScript, the project emphasizes clean visual hierarchy, minimal cognitive load, error prevention, and fast task completion.

---

## 2. Problem Statement

Many existing food delivery applications overwhelm users with cluttered promotions, hidden delivery fees revealed only at the final step, inconsistent navigation patterns, and slow multi-step checkout forms. First-time and hurried users often experience friction when:
- Comparing prices and ratings quickly across categories.
- Finding transparent subtotal, delivery fee, and discount breakdowns before checkout.
- Switching delivery addresses or payment methods without losing cart items.

---

## 3. Project Objectives

1. **Reduce Ordering Friction:** Enable users to go from discovery to order confirmation in a clear, predictable flow.
2. **Design Visual Clarity:** Apply a warm, appetizing color system (`#FF6B35` / `#FFF9F5`) paired with `Poppins` typography for instant scannability.
3. **Ensure Price Transparency:** Display live item subtotals, delivery fees, coupon discounts, and final totals in the cart and checkout screens.
4. **Provide Continuous Feedback:** Inform users at every action (adding to cart, applying coupons, form validation, simulated order tracking).
5. **Support Cross-Device Responsiveness:** Provide an ergonomic bottom navigation bar on mobile viewports and an expanded top navigation header on tablet/desktop screens.

---

## 4. Target Audience

- **Primary Users:** College students and young professionals (ages 18–32) ordering quick weekday lunches, late-night snacks, or group meals via smartphones and laptops.
- **Secondary Users:** Busy households and remote workers (ages 30–48) looking for reliable dinner options with saved addresses and easy one-click reordering.

---

## 5. User Research (Sample College Project Methodology)

To ground the design in user-centered thinking, a **sample qualitative research framework** was structured around common food-ordering pain points observed in informal peer interviews and heuristic audits of delivery apps:

- **Research Methods Defined:**
  - *Competitive Heuristic Analysis:* Evaluating navigation depth, cart visibility, and filter clarity across popular food apps.
  - *Task Observation Scenarios (Sample):* Observing how users search for a specific cuisine under a budget and complete checkout.
- **Key Illustrative Insights:**
  1. Users abandon checkout when extra fees appear unexpectedly at the payment step.
  2. Visible category chips and rating filters reduce search time significantly.
  3. Users prefer one-tap coupon suggestions over memorizing promo codes.
  4. Persistent cart state prevents frustration if the browser tab is accidentally refreshed.

---

## 6. User Persona *(Sample Persona)*

> *Disclaimer: The following persona is a fictional sample created for UI/UX coursework.*

| Attribute | Details |
|---|---|
| **Name** | Aarav Sharma (Sample Persona) |
| **Age / Role** | 21, Final-Year Computer Science Student |
| **Location** | Hostel / Off-Campus Apartment, Bengaluru |
| **Tech Comfort** | High — uses mobile apps & laptop daily |
| **Goals** | Order affordable, tasty meals between lectures or during project sprints within 2 minutes; apply student-friendly coupons effortlessly. |
| **Pain Points** | Cluttered screens, hidden delivery charges, tedious address re-entry, slow search filtering. |
| **Quote** | *"I just want to filter by rating and price, apply a coupon without hunting for codes, and know when my food arrives."* |

---

## 7. Empathy Map *(Sample Empathy Map for Aarav)*

| Quadrant | Illustrative Observations |
|---|---|
| **SAYS** | *"Why is the final price so much higher than the menu price?"* / *"Show me quick combos under ₹250."* |
| **THINKS** | *"I only have a 20-minute break—I need something fast and well-rated."* |
| **DOES** | Scrolls quickly through categories, checks star ratings first, compares delivery times, tests promo codes at checkout. |
| **FEELS** | Hungry and impatient when flows are slow; relieved and delighted when cart math is clear and order confirmation is instant. |

---

## 8. User Journey Map

| Stage | User Action | Touchpoint | Emotion | Opportunity |
|---|---|---|---|---|
| **1. Awareness / Entry** | Opens FOODIE & logs in | Splash & Auth Screens | Curious | Fast demo login & clear value proposition |
| **2. Discovery** | Browses categories or searches | Home & Explore Screens | Engaged | Instant filters (category, price, rating, sort) |
| **3. Selection** | Views restaurant & dish details | Restaurant & Food Screens | Deciding | Large imagery, clear pricing, veg/non-veg cues |
| **4. Cart Review** | Adjusts quantities & checks fees | Shopping Cart Screen | Cautious | Transparent subtotal, delivery fee, live updates |
| **5. Checkout & Pay** | Picks address, coupon & payment | Checkout & Payment Screens | Focused | One-click promo chips & inline field validation |
| **6. Post-Order** | Views confirmation & tracks stages | Confirmation & Tracking | Satisfied | Clear Order ID, 4-step tracker, 1-click Reorder |

---

## 9. Information Architecture

```mermaid
flowchart TD
    Root["FOODIE App"] --> Splash["Splash Screen"]
    Splash --> Auth["Login / Sign Up"]
    Auth --> Home["Home Dashboard"]
    Home --> Explore["Search & Explore"]
    Home --> Restaurant["Restaurant Details"]
    Explore --> Restaurant
    Restaurant --> Food["Food Details"]
    Home --> Food
    Explore --> Food
    Food --> Cart["Shopping Cart"]
    Home --> Cart
    Cart --> Checkout["Checkout"]
    Checkout --> Payment["Payment (Demo)"]
    Payment --> Confirmation["Order Confirmation"]
    Confirmation --> Tracking["Order Tracking"]
    Home --> Orders["My Orders"]
    Orders --> Tracking
    Home --> Profile["User Profile"]
```

---

## 10. User Flow Diagram

```mermaid
flowchart LR
    A["Splash Screen"] --> B["Login / Signup"]
    B --> C["Home Dashboard"]
    C --> D["Search / Filter Food"]
    D --> E["Select Restaurant"]
    E --> F["Select Food Item"]
    F --> G["Add to Cart"]
    G --> H["Review Cart"]
    H --> I["Checkout & Coupon"]
    I --> J["Select Address"]
    J --> K["Select Payment Method"]
    K --> L["Place Demo Order"]
    L --> M["Order Confirmation"]
    M --> N["Track Order (Simulated)"]
    N --> O["Delivered"]
```

---

## 11. Low-Fidelity Wireframes

### Home Dashboard (Mobile Wireframe)
```text
+-----------------------------------+
| [Logo] Hi, Aarav!      [Avatar]   |
| [Location: Hostel Block B v]      |
+-----------------------------------+
| [ Search food or restaurants... ] |
+-----------------------------------+
| +-------------------------------+ |
| | PROMO BANNER: 20% OFF         | |
| | Code: FOODIE50   [Order Now]  | |
| +-------------------------------+ |
| Categories: [All][Pizza][Burger]  |
|                                   |
| Popular Restaurants               |
| +-------------+  +-------------+  |
| | [Image]     |  | [Image]     |  |
| | Spice Villa |  | Burger Hub  |  |
| | 4.8* | 25m  |  | 4.6* | 20m  |  |
| +-------------+  +-------------+  |
|                                   |
| Recommended Dishes                |
| +-------------------------------+ |
| | [Img] Saffron Biryani  ₹289 + | |
| +-------------------------------+ |
+-----------------------------------+
| [Home] [Explore] [Cart(2)] [Ord]  |
+-----------------------------------+
```

### Cart & Checkout Flow (Wireframe)
```text
+-----------------------------------+
| <- Shopping Cart                  |
+-----------------------------------+
| [Img] Margherita Pizza            |
|       ₹299         [-] 1 [+] [X]  |
+-----------------------------------+
| [Img] Choco Lava Cake             |
|       ₹149         [-] 2 [+] [X]  |
+-----------------------------------+
| Subtotal                   ₹597   |
| Delivery Charge            ₹0     |
| Discount                   -₹0    |
| --------------------------------- |
| Total                      ₹597   |
| [     Proceed to Checkout ->    ] |
+-----------------------------------+
```

---

## 12. High-Fidelity UI Designs

- **Layout Grid:** Mobile single-column (`max-width: 100%`, `16px` horizontal padding) scaling seamlessly to a centered `1200px` max-width responsive grid (2-column and 3-column restaurant/dish cards, 2-column cart + summary layout on desktop).
- **Card Anatomy:** `16px–20px` border radius, `1px` subtle warm border (`rgba(255, 107, 53, 0.08)`), soft elevation shadow (`0 8px 24px rgba(34, 34, 34, 0.06)`), `16:10` crisp food imagery with subtle hover zoom (`scale(1.04)`).
- **Interactive Micro-interactions:** Smooth `0.25s cubic-bezier` transitions, floating toast notifications, cart badge bounce, and active navigation pill indicators.

---

## 13. Colour Palette

| Role | Hex Code | Contrast & Rationale |
|---|---|---|
| **Primary Orange** | `#FF6B35` | Energetic, appetite-stimulating brand focal color for buttons and active states. |
| **Secondary Orange** | `#FF8C42` | Warm gradient partner and promotional highlight color. |
| **Canvas Background** | `#FFF9F5` | Soft warm cream canvas reducing harsh glare compared to pure white. |
| **Surface White** | `#FFFFFF` | Clean card containers creating clear figure-ground separation. |
| **Primary Text** | `#222222` | Deep charcoal providing > 13:1 contrast against `#FFFFFF` and `#FFF9F5`. |
| **Secondary Text** | `#777777` | Accessible muted gray for supporting labels and delivery metadata. |
| **Success** | `#22C55E` | Clear positive confirmation for delivered states, coupons, and veg tags. |
| **Error** | `#EF4444` | High-visibility feedback for invalid form fields and item removal. |

---

## 14. Typography

- **Font Family:** `Poppins` (Google Fonts) — geometric, friendly, and highly legible across numbers and UI labels.
- **Type Scale:**
  - **Display / Splash Title:** `2rem–2.5rem`, Weight `800`
  - **Screen Headings (`h1`/`h2`):** `1.35rem–1.75rem`, Weight `700`
  - **Section Titles (`h3`):** `1.1rem–1.25rem`, Weight `600`
  - **Card Titles:** `1rem`, Weight `600`
  - **Body Text:** `0.92rem–0.95rem`, Weight `400/500`, line-height `1.5`
  - **Metadata / Badges:** `0.75rem–0.82rem`, Weight `500/600`

---

## 15. UI Components

- **Buttons:** Primary gradient pill/rounded CTA, Secondary outlined button, Ghost icon button, Quantity stepper (`- 1 +`).
- **Cards:** Restaurant Card, Dish Card, Offer Promo Card, Address Selection Card, Order History Card.
- **Navigation:** Mobile Fixed Bottom Tab Bar (5 tabs with live cart badge) + Desktop Sticky Top Navbar.
- **Feedback Elements:** Accessible Toast notifications (`aria-live="polite"`), Inline form error hints, Empty State illustrations, 4-stage Progress Stepper.

---

## 16. Usability Testing *(Sample Test Plan & Illustrative Observations)*

> *Disclaimer: The following represents a simulated usability evaluation scenario designed for academic demonstration.*

- **Test Scenarios:**
  1. *Task 1 (Discovery & Filter):* Find a Pizza under ₹350 rated 4.5★+ and add 2 quantities to cart.
  2. *Task 2 (Coupon & Checkout):* Apply promo code `FOODIE50`, select a delivery address, and place an order via UPI (demo).
  3. *Task 3 (Tracking & Reorder):* Watch order stages advance to Delivered, then navigate to My Orders and click Reorder.
- **Simulated Observations:**
  - Users immediately spotted the quick coupon pills on the Checkout screen without needing external help.
  - Adding a manual *"Simulate Next Stage"* button alongside automatic tracking timers made live classroom demos effortless.
  - Showing inline `- qty +` buttons directly on menu cards reduced back-and-forth clicks.

---

## 17. Improvements Based on Testing

1. **One-Tap Coupon Chips:** Added clickable coupon badges (`FOODIE50`, `WELCOME100`, `FREEDEL`) directly beneath the coupon input so users never have to guess codes.
2. **Demo Quick-Login:** Added a `"Continue as Demo User"` button on Screen 2 alongside full validated Signup/Login forms.
3. **Inline Menu Steppers:** Upgraded restaurant menu items so once an item is in the cart, the `"Add"` button transforms into a `- qty +` stepper.
4. **Clear Empty States:** Added dedicated illustrated empty states for Cart, Search Results, and My Orders with clear recovery CTAs.

---

## 18. Conclusion

FOODIE successfully translates **Fundamentals of UI/UX** theory into a fully functional, responsive 13-screen frontend prototype. By uniting warm visual design, clear information hierarchy, real-time validation, transparent pricing, and persistent `localStorage` state in clean Vanilla HTML/CSS/JS, the application delivers an intuitive, fast, and enjoyable ordering experience ready for academic presentation and evaluation.
