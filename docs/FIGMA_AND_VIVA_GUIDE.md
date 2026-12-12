# FOODIE – Wireframe Plan, Figma Guide, Presentation Outline & Viva Q&A

---

## 1. Wireframe Plan (All 13 Screens)

| # | Screen | Key Structural Blocks | Primary User Action |
|---|---|---|---|
| 1 | **Splash Screen** | Brand Logo, Illustration, Tagline, Primary CTA | Tap **Get Started** |
| 2 | **Login & Signup** | Auth Mode Tabs, Form Fields, Validation Hints, Demo Login | Sign In / Create Account |
| 3 | **Home Dashboard** | Greeting Header, Search Bar, Promo Banner, Categories, Popular Restaurants, Recommended Dishes, Special Offers, Bottom/Top Nav | Browse & Select Food/Restaurant |
| 4 | **Search & Explore** | Live Search Input, Category Chips, Price & Rating Filters, Sort Dropdown, Results Grid | Filter & Pick Dish/Restaurant |
| 5 | **Restaurant Details** | Hero Banner, Metadata (Rating, Time, Fee), Menu Filter, Dish Cards with Add Buttons | Add Dish / Open Food Details |
| 6 | **Food Details** | Large Food Photo, Price, Rating, Description, Notes Input, Quantity Stepper, Add to Cart CTA | Configure Qty & Add to Cart |
| 7 | **Shopping Cart** | Cart Item Rows (Img, Qty, Remove), Bill Breakdown Card (Subtotal, Delivery, Discount, Total), Checkout CTA | Adjust Qty & Proceed to Checkout |
| 8 | **Checkout** | Saved Address Selector, New Address Form, Contact Info, Coupon Input + Chips, Order Summary | Validate & Continue to Payment |
| 9 | **Payment (Demo)** | Demo Disclaimer Banner, COD / UPI / Card Radio Cards, Conditional Demo Inputs, Place Order CTA | Select Method & Place Demo Order |
| 10 | **Order Confirmation** | Success Illustration, Generated Order ID, ETA Badge, Ordered Items Summary, Track Order CTA | Track Order or Return Home |
| 11 | **Order Tracking** | Order Header, 4-Stage Stepper (Confirmed → Preparing → Out for Delivery → Delivered), Auto/Manual Simulator | Monitor Simulated Progress |
| 12 | **My Orders** | Order History Cards (ID, Date, Items, Total, Status Pill), Track & Reorder Buttons, Empty State | Reorder Past Meals |
| 13 | **User Profile** | Avatar & User Info, Edit Profile Form, Saved Addresses Manager, Order History Shortcut, Logout Button | Manage Account & Addresses |

---

## 2. Step-by-Step Figma Design Instructions

Follow these steps if recreating or presenting the FOODIE design system in **Figma**:

1. **Create a New Figma File & Pages**:
   - Page 1: `🎨 Design System`
   - Page 2: `📐 Wireframes (Low-Fi)`
   - Page 3: `📱 High-Fidelity Screens`
   - Page 4: `🔗 Interactive Prototype`
2. **Set Up Color Styles (`🎨 Design System`)**:
   - `Brand/Primary`: `#FF6B35`
   - `Brand/Secondary`: `#FF8C42`
   - `Surface/Background`: `#FFF9F5`
   - `Surface/Card`: `#FFFFFF`
   - `Text/Primary`: `#222222`
   - `Text/Secondary`: `#777777`
   - `Status/Success`: `#22C55E`
   - `Status/Error`: `#EF4444`
3. **Set Up Text Styles (`Poppins`)**:
   - `H1 / Display`: Poppins Bold, `28px`, Line Height `1.2`
   - `H2 / Screen Title`: Poppins Bold, `22px`, Line Height `1.3`
   - `H3 / Section Header`: Poppins SemiBold, `18px`, Line Height `1.35`
   - `Body / Regular`: Poppins Regular, `14px`, Line Height `1.5`
   - `Caption / Badge`: Poppins Medium, `12px`, Line Height `1.4`
4. **Configure Layout Grid**:
   - Mobile Frames (`iPhone 14/15` — `390 × 844`): 4-column grid, `16px` margin, `12px` gutter.
   - Desktop Frames (`1440 × 900`): 12-column grid, `120px` margin, `24px` gutter.
5. **Build Reusable Components (Auto Layout)**:
   - **Primary Button**: Horizontal Auto Layout, padding `14px 24px`, corner radius `14px`, fill `#FF6B35`.
   - **Food Card**: Vertical Auto Layout, `16px` radius, `1px` border `#F2E8E1`, Drop Shadow (`Y: 8, Blur: 24, #222222 @ 6%`).
   - **Category Pill**: Horizontal Auto Layout, `999px` radius, Active (`#FF6B35` fill, `#FFFFFF` text) vs Default (`#FFFFFF` fill, `#222222` text).
   - **Bottom Nav Bar**: Fixed `390 × 72` component with 5 icon+label slots and an orange badge variant for Cart.
6. **Wire Prototype Flows**:
   - Connect `Get Started` → `Login` → `Home` → `Restaurant` → `Food Details` → `Cart` → `Checkout` → `Payment` → `Order Confirmation` → `Order Tracking` using `Smart Animate (300ms, Ease Out)`.

---

## 3. College Presentation Outline (11-Slide Deck)

- **Slide 1: Title Slide** — *FOODIE: Smart Food Ordering App ("Good Food, Good Mood!")*, Student Name, Roll No., Subject: *Fundamentals of UI/UX*.
- **Slide 2: Problem Statement & Motivation** — Friction in existing apps (clutter, hidden fees, slow checkout).
- **Slide 3: Project Objectives & Target Audience** — Fast ordering, transparent pricing, responsive design.
- **Slide 4: User Research & Sample Persona** — Illustrative persona (*Aarav Sharma*), goals & frustrations, Empathy Map.
- **Slide 5: Information Architecture & User Flow** — Flowchart from Splash to Delivered.
- **Slide 6: Low-Fidelity Wireframes** — Side-by-side wireframe sketches of Home, Cart, and Tracking.
- **Slide 7: Brand Identity & Design System** — `#FF6B35` palette, `Poppins` typography, WCAG contrast, component library.
- **Slide 8: High-Fidelity Screen Walkthrough (Part 1)** — Splash, Auth, Home, Search & Filters.
- **Slide 9: High-Fidelity Screen Walkthrough (Part 2)** — Restaurant, Food Details, Cart, Checkout & Demo Payment.
- **Slide 10: Order Confirmation, Simulated Tracking & Usability Improvements** — 4-stage tracker, one-tap coupons, empty states.
- **Slide 11: Live Demo & Conclusion** — Live browser walkthrough via VS Code Live Server + Future Scope + Q&A.

---

## 4. Viva Questions and Answers

**Q1. What is the difference between UI and UX in your FOODIE project?**  
**A:** **UI (User Interface)** refers to the visual layer—the `#FF6B35` orange buttons, `Poppins` typography, rounded cards, icons, and spacing. **UX (User Experience)** is how the user feels moving through the journey—such as seeing transparent prices in the cart, having one-tap promo codes, instant validation feedback, and smooth navigation from discovery to tracking.

**Q2. Why did you choose `#FF6B35` (Orange) and `#FFF9F5` (Warm Cream) for a food app?**  
**A:** Warm colors like orange and red psychologically stimulate appetite and convey energy and speed, while `#FFF9F5` creates a soft, inviting canvas that avoids harsh pure-white glare and makes white food cards (`#FFFFFF`) stand out cleanly.

**Q3. Which UX laws or heuristics did you apply?**  
**A:**
- **Jakob's Law:** Familiar bottom navigation on mobile and recognizable cart/checkout conventions.
- **Hick's Law:** Category pills and filters narrow down choices quickly instead of dumping everything in one long list.
- **Visibility of System Status (Nielsen's Heuristic #1):** Toast notifications, live cart badge count, and the 4-stage order tracker.
- **Error Prevention (#5):** Inline form validation for email, password, phone number, and address before placing an order.

**Q4. How did you ensure accessibility (a11y) in FOODIE?**  
**A:** High contrast (`#222222` text on `#FFFFFF`/`#FFF9F5` exceeds WCAG AA), clear form `<label>` elements, keyboard-focusable buttons, `aria-live` status updates for toasts, semantic HTML5 landmarks, and legible `Poppins` font sizes.

**Q5. Why use Vanilla HTML, CSS, and JavaScript instead of React or a backend?**  
**A:** Keeping the stack pure HTML5, CSS3, and Vanilla JS highlights foundational frontend and UI/UX engineering without framework overhead, ensures zero build steps, and runs reliably anywhere using VS Code Live Server.

**Q6. How does data persist across page reloads without a database?**  
**A:** We use the browser's `localStorage` API (`JSON.stringify` / `JSON.parse`) to store the authenticated demo user, profile updates, saved addresses, shopping cart items, active coupon, favorites, and placed order history.

**Q7. How did you handle empty states and edge cases?**  
**A:** Empty states are explicitly designed for Search (no matches), Shopping Cart (no items), and My Orders (no orders yet), each providing an illustration and an actionable CTA button to guide the user back to browsing. Checkout also validates empty addresses, invalid phone numbers, and expired/wrong coupon codes.

**Q8. Does the app collect real payment or GPS data?**  
**A:** No. Both Payment (COD, UPI, Demo Card) and Order Tracking (4-stage progression) are clearly labeled **simulated demo flows** designed strictly for UI/UX coursework demonstration.

**Q9. How does your layout adapt between mobile and desktop?**  
**A:** CSS media queries (`768px` and `1024px` breakpoints) adapt single-column mobile feeds into multi-column grids, switch the mobile bottom navigation bar to a sticky desktop top navigation bar, and display the Cart & Checkout summaries side-by-side on larger screens.

**Q10. What improvements could be made in a future version?**  
**A:** Adding a real Node.js/Express or Firebase backend for live restaurant inventory, real-time WebSocket delivery updates, dark mode toggle, and multi-language support.
