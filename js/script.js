/* ==========================================================================
   FOODIE – Smart Food Ordering App
   Application State, Mock Catalog, Routing, Validation & Interactions
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. INLINE SVG ICON REGISTRY (Lucide-style crisp vector icons)
  ------------------------------------------------------------------------ */
  const ICONS = {
    "home": '<svg viewBox="0 0 24 24"><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>',
    "search": '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg>',
    "shopping-bag": '<svg viewBox="0 0 24 24"><path d="M6 7h12l1 13H5L6 7z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/></svg>',
    "receipt": '<svg viewBox="0 0 24 24"><path d="M5 3v18l3-2 2 2 2-2 2 2 2-2 3 2V3l-3 2-2-2-2 2-2-2-2 2z"/><path d="M9 9h6M9 13h6M9 17h4"/></svg>',
    "user": '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
    "map-pin": '<svg viewBox="0 0 24 24"><path d="M12 21s-6-5.5-6-10a6 6 0 1 1 12 0c0 4.5-6 10-6 10z"/><circle cx="12" cy="11" r="2.2"/></svg>',
    "chevron-down": '<svg viewBox="0 0 24 24"><path d="m6 9 6 6 6-6"/></svg>',
    "arrow-right": '<svg viewBox="0 0 24 24"><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></svg>',
    "arrow-left": '<svg viewBox="0 0 24 24"><path d="M19 12H5"/><path d="m11 6-6 6 6 6"/></svg>',
    "clock": '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    "star": '<svg viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2L12 17.3l-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z"/></svg>',
    "sparkles": '<svg viewBox="0 0 24 24"><path d="m12 3 1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/></svg>',
    "tag": '<svg viewBox="0 0 24 24"><path d="M20 13 11 4H4v7l9 9a2 2 0 0 0 2.8 0l4.2-4.2a2 2 0 0 0 0-2.8z"/><circle cx="7.5" cy="7.5" r="1"/></svg>',
    "truck": '<svg viewBox="0 0 24 24"><path d="M3 6h11v10H3z"/><path d="M14 9h4l3 3v4h-7z"/><circle cx="7.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/></svg>',
    "mail": '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    "lock": '<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    "eye": '<svg viewBox="0 0 24 24"><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5"/></svg>',
    "eye-off": '<svg viewBox="0 0 24 24"><path d="M3 3l18 18"/><path d="M10.6 10.6a2.5 2.5 0 0 0 2.8 2.8"/><path d="M6.5 6.5C4.1 8.1 2 12 2 12s3.5 6 10 6c1.9 0 3.6-.5 5-1.3"/><path d="M9.9 4.2A10.6 10.6 0 0 1 12 4c6.5 0 10 8 10 8a17 17 0 0 1-3.1 4.2"/></svg>',
    "sliders": '<svg viewBox="0 0 24 24"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg>',
    "copy": '<svg viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
    "x": '<svg viewBox="0 0 24 24"><path d="M18 6 6 18M6 6l12 12"/></svg>',
    "heart": '<svg viewBox="0 0 24 24"><path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/></svg>',
    "store": '<svg viewBox="0 0 24 24"><path d="M3 9 5 4h14l2 5"/><path d="M4 9v11h16V9"/><path d="M9 20v-6h6v6"/></svg>',
    "flame": '<svg viewBox="0 0 24 24"><path d="M12 3s5 4.5 5 9a5 5 0 0 1-10 0c0-2.4 1.3-4.6 2.5-6 .5 1.8 1.5 2.5 2.5 2.5 0-2 0-4 0-5.5z"/></svg>',
    "phone": '<svg viewBox="0 0 24 24"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.6a2 2 0 0 1-.5 2.1L8 9.7a16 16 0 0 0 6.3 6.3l1.3-1.3a2 2 0 0 1 2.1-.5c.8.3 1.7.6 2.6.7a2 2 0 0 1 1.7 2z"/></svg>',
    "shield-check": '<svg viewBox="0 0 24 24"><path d="M12 3 4 6v6c0 5 3.4 8.7 8 10 4.6-1.3 8-5 8-10V6z"/><path d="m9 12 2 2 4-4"/></svg>',
    "banknote": '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/></svg>',
    "smartphone": '<svg viewBox="0 0 24 24"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg>',
    "credit-card": '<svg viewBox="0 0 24 24"><rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/></svg>',
    "check-circle": '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m9 12 2 2 4-4"/></svg>',
    "info": '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/></svg>',
    "fast-forward": '<svg viewBox="0 0 24 24"><path d="m13 19 9-7-9-7v14zM2 19l9-7-9-7v14z"/></svg>',
    "edit": '<svg viewBox="0 0 24 24"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>',
    "log-out": '<svg viewBox="0 0 24 24"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/></svg>',
    "trash": '<svg viewBox="0 0 24 24"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"/></svg>',
    "utensils": '<svg viewBox="0 0 24 24"><path d="M4 3v7a3 3 0 0 0 6 0V3M7 3v18M18 3v18M15 3v6a3 3 0 0 0 3 3"/></svg>'
  };

  /* ------------------------------------------------------------------------
     2. MOCK CATALOG DATA (Categories, Restaurants, Dishes, Coupons, Offers)
  ------------------------------------------------------------------------ */
  const CATEGORIES = [
    { id: "all", name: "All", emoji: "🍽️" },
    { id: "Pizza", name: "Pizza", emoji: "🍕" },
    { id: "Burgers", name: "Burgers", emoji: "🍔" },
    { id: "Biryani", name: "Biryani", emoji: "🍛" },
    { id: "Pasta", name: "Pasta", emoji: "🍝" },
    { id: "Sushi", name: "Sushi", emoji: "🍣" },
    { id: "Bowls", name: "Bowls", emoji: "🥗" },
    { id: "Desserts", name: "Desserts", emoji: "🍫" },
    { id: "Drinks", name: "Drinks", emoji: "🥤" }
  ];

  const RESTAURANTS = [
    {
      id: "rest-1",
      name: "Napoli Woodfire Kitchen",
      cuisines: "Pizza · Pasta · Italian",
      categories: ["Pizza", "Pasta"],
      rating: 4.8,
      reviews: "1.2k+",
      deliveryTime: "22–28 mins",
      deliveryFee: 30,
      image: "assets/images/food-pizza.svg",
      badge: "Top Rated",
      description: "Hand-stretched Neapolitan sourdough pizzas baked in a 450°C stone oven alongside creamy artisanal pastas."
    },
    {
      id: "rest-2",
      name: "Smash & Brioche Co.",
      cuisines: "Burgers · Drinks · American",
      categories: ["Burgers", "Drinks"],
      rating: 4.6,
      reviews: "890+",
      deliveryTime: "18–25 mins",
      deliveryFee: 25,
      image: "assets/images/food-burger.svg",
      badge: "Fast Delivery",
      description: "Crispy-edged double smash burgers layered with aged cheddar, house pickles, and toasted butter brioche buns."
    },
    {
      id: "rest-3",
      name: "Royal Saffron Handi",
      cuisines: "Biryani · North Indian · Kebabs",
      categories: ["Biryani", "Drinks"],
      rating: 4.9,
      reviews: "2.4k+",
      deliveryTime: "25–35 mins",
      deliveryFee: 35,
      image: "assets/images/food-biryani.svg",
      badge: "Bestseller",
      description: "Slow-cooked dum biryanis infused with Kashmir saffron, whole roasted spices, caramelized onions, and cool mint raita."
    },
    {
      id: "rest-4",
      name: "GreenBowl Studio",
      cuisines: "Bowls · Healthy · Smoothies",
      categories: ["Bowls", "Drinks"],
      rating: 4.7,
      reviews: "640+",
      deliveryTime: "20–25 mins",
      deliveryFee: 20,
      image: "assets/images/food-bowl.jpg",
      badge: "Fresh & Fit",
      description: "Wholesome Mediterranean grain bowls, avocado salads, and cold-pressed fruit smoothies crafted daily."
    },
    {
      id: "rest-5",
      name: "Kobe Express Sushi",
      cuisines: "Sushi · Japanese · Asian",
      categories: ["Sushi", "Bowls"],
      rating: 4.8,
      reviews: "510+",
      deliveryTime: "28–35 mins",
      deliveryFee: 40,
      image: "assets/images/food-sushi.jpg",
      badge: "Chef's Pick",
      description: "Precision-rolled maki, salmon nigiri, and vibrant poke bowls prepared fresh to order."
    },
    {
      id: "rest-6",
      name: "Cocoa & Cream Patisserie",
      cuisines: "Desserts · Coffee · Shakes",
      categories: ["Desserts", "Drinks"],
      rating: 4.9,
      reviews: "1.5k+",
      deliveryTime: "15–22 mins",
      deliveryFee: 20,
      image: "assets/images/food-dessert.jpg",
      badge: "Sweet Escape",
      description: "Warm molten chocolate cakes, Belgian waffles, and chilled specialty coffees delivered fresh."
    }
  ];

  const DISHES = [
    {
      id: "dish-1",
      restaurantId: "rest-1",
      name: "Artisan Margherita & Pepperoni",
      category: "Pizza",
      price: 299,
      rating: 4.8,
      prepTime: "20 mins",
      calories: "540 kcal",
      isVeg: false,
      recommended: true,
      image: "assets/images/food-pizza.svg",
      description: "Blistered sourdough crust topped with San Marzano tomato sauce, fresh buffalo mozzarella, crispy pepperoni, and basil."
    },
    {
      id: "dish-2",
      restaurantId: "rest-1",
      name: "Truffle Alfredo Penne Pasta",
      category: "Pasta",
      price: 329,
      rating: 4.7,
      prepTime: "18 mins",
      calories: "490 kcal",
      isVeg: true,
      recommended: true,
      image: "assets/images/food-pasta.jpg",
      description: "Al-dente penne tossed in velvety garlic parmesan cream, black truffle oil, roasted cherry tomatoes, and sweet basil."
    },
    {
      id: "dish-3",
      restaurantId: "rest-1",
      name: "Classic Garden Margherita",
      category: "Pizza",
      price: 249,
      rating: 4.6,
      prepTime: "18 mins",
      calories: "460 kcal",
      isVeg: true,
      recommended: false,
      image: "assets/images/food-pizza.svg",
      description: "Stone-baked thin crust with crushed plum tomatoes, creamy mozzarella di bufala, and extra-virgin olive oil."
    },
    {
      id: "dish-4",
      restaurantId: "rest-2",
      name: "Double Smash Cheddar Burger",
      category: "Burgers",
      price: 229,
      rating: 4.7,
      prepTime: "15 mins",
      calories: "610 kcal",
      isVeg: false,
      recommended: true,
      image: "assets/images/food-burger.svg",
      description: "Two seared patties with double melted aged cheddar, crisp iceberg lettuce, heirloom tomato, and smoky signature sauce."
    },
    {
      id: "dish-5",
      restaurantId: "rest-2",
      name: "Crispy Herb Veggie Burger",
      category: "Burgers",
      price: 179,
      rating: 4.4,
      prepTime: "15 mins",
      calories: "440 kcal",
      isVeg: true,
      recommended: false,
      image: "assets/images/food-burger.svg",
      description: "Golden herb-crusted potato & paneer patty with pickled slaw, cheddar slice, and tangy jalapeno mayo on brioche."
    },
    {
      id: "dish-6",
      restaurantId: "rest-3",
      name: "Hyderabadi Saffron Chicken Biryani",
      category: "Biryani",
      price: 289,
      rating: 4.9,
      prepTime: "24 mins",
      calories: "680 kcal",
      isVeg: false,
      recommended: true,
      image: "assets/images/food-biryani.svg",
      description: "Long-grain aged basmati rice layered with spiced tender chicken, saffron milk, fried onions, and mint raita."
    },
    {
      id: "dish-7",
      restaurantId: "rest-3",
      name: "Royal Paneer Dum Biryani",
      category: "Biryani",
      price: 259,
      rating: 4.7,
      prepTime: "22 mins",
      calories: "590 kcal",
      isVeg: true,
      recommended: false,
      image: "assets/images/food-biryani.svg",
      description: "Char-grilled malai paneer cubes slow-steamed with aromatic spices, rose water, cashews, and saffron rice."
    },
    {
      id: "dish-8",
      restaurantId: "rest-4",
      name: "Mediterranean Avocado Buddha Bowl",
      category: "Bowls",
      price: 279,
      rating: 4.8,
      prepTime: "14 mins",
      calories: "390 kcal",
      isVeg: true,
      recommended: true,
      image: "assets/images/food-bowl.jpg",
      description: "Tri-color quinoa, Hass avocado slices, roasted sweet potatoes, spiced chickpeas, baby greens, and lemon tahini drizzle."
    },
    {
      id: "dish-9",
      restaurantId: "rest-4",
      name: "Mango Passion & Iced Latte Duo",
      category: "Drinks",
      price: 169,
      rating: 4.6,
      prepTime: "10 mins",
      calories: "210 kcal",
      isVeg: true,
      recommended: false,
      image: "assets/images/food-drinks.svg",
      description: "Refreshing Alphonso mango smoothie paired with chilled caramel espresso over ice."
    },
    {
      id: "dish-10",
      restaurantId: "rest-5",
      name: "Salmon Nigiri & Avocado Maki Platter",
      category: "Sushi",
      price: 449,
      rating: 4.9,
      prepTime: "25 mins",
      calories: "420 kcal",
      isVeg: false,
      recommended: true,
      image: "assets/images/food-sushi.jpg",
      description: "8-piece chef platter of fresh Atlantic salmon nigiri and sesame-crusted avocado maki served with pickled ginger and wasabi."
    },
    {
      id: "dish-11",
      restaurantId: "rest-5",
      name: "Crispy Tempura Avocado Roll",
      category: "Sushi",
      price: 359,
      rating: 4.5,
      prepTime: "20 mins",
      calories: "380 kcal",
      isVeg: true,
      recommended: false,
      image: "assets/images/food-sushi.jpg",
      description: "8 vegetarian uramaki rolls stuffed with crunchy vegetable tempura, cream cheese, cucumber, and toasted sesame."
    },
    {
      id: "dish-12",
      restaurantId: "rest-6",
      name: "Warm Molten Choco Lava Cake",
      category: "Desserts",
      price: 149,
      rating: 4.9,
      prepTime: "12 mins",
      calories: "360 kcal",
      isVeg: true,
      recommended: true,
      image: "assets/images/food-dessert.jpg",
      description: "Rich 70% dark chocolate fondant cake with a gooey center, served alongside vanilla bean ice cream and fresh berries."
    },
    {
      id: "dish-13",
      restaurantId: "rest-6",
      name: "Iced Caramel Macchiato",
      category: "Drinks",
      price: 139,
      rating: 4.7,
      prepTime: "8 mins",
      calories: "180 kcal",
      isVeg: true,
      recommended: false,
      image: "assets/images/food-drinks.svg",
      description: "Double-shot Arabica espresso poured over cold frothy milk and golden salted caramel."
    }
  ];

  const COUPONS = {
    FOODIE50: {
      code: "FOODIE50",
      type: "percent",
      value: 20,
      maxDiscount: 150,
      minOrder: 200,
      label: "20% OFF (up to ₹150)"
    },
    WELCOME100: {
      code: "WELCOME100",
      type: "flat",
      value: 100,
      minOrder: 399,
      label: "Flat ₹100 OFF on ₹399+"
    },
    FREEDEL: {
      code: "FREEDEL",
      type: "freedel",
      value: 0,
      minOrder: 149,
      label: "Free Delivery"
    }
  };

  const SPECIAL_OFFERS = [
    {
      code: "FOODIE50",
      title: "20% OFF Feast Deal",
      subtitle: "Save up to ₹150 on orders ₹200+",
      category: "Pizza"
    },
    {
      code: "WELCOME100",
      title: "Flat ₹100 Student Saver",
      subtitle: "Valid on group orders ₹399+",
      category: "Biryani"
    },
    {
      code: "FREEDEL",
      title: "Zero Delivery Fee",
      subtitle: "Free doorstep delivery on ₹149+",
      category: "all"
    }
  ];

  const TRACKING_STAGES = [
    {
      title: "Order Confirmed",
      desc: "Restaurant has accepted your demo order and sent it to the kitchen."
    },
    {
      title: "Food Preparing",
      desc: "Chefs are freshly cooking and packing your dishes with care."
    },
    {
      title: "Out for Delivery",
      desc: "Rohan K. has picked up your meal and is heading to your address."
    },
    {
      title: "Delivered",
      desc: "Order delivered! Enjoy your meal — Good Food, Good Mood!"
    }
  ];

  const STORAGE_KEY = "foodie_smart_app_v1";
  const FREE_DELIVERY_THRESHOLD = 499;
  const BASE_DELIVERY_FEE = 40;

  /* ------------------------------------------------------------------------
     3. APPLICATION STATE & LOCALSTORAGE PERSISTENCE
  ------------------------------------------------------------------------ */
  function getDefaultState() {
    return {
      isAuthenticated: true,
      user: {
        name: "Aarav Sharma",
        email: "aarav@foodie.demo",
        phone: "9876543210"
      },
      addresses: [
        {
          id: "addr-1",
          label: "Hostel Block B",
          street: "Room 304, Campus Residency, MG Road",
          city: "Bengaluru",
          pincode: "560001"
        },
        {
          id: "addr-2",
          label: "Home",
          street: "42 Parkview Apartments, Indiranagar",
          city: "Bengaluru",
          pincode: "560038"
        }
      ],
      selectedAddressId: "addr-1",
      cart: [],
      appliedCoupon: null,
      favorites: ["rest-1", "rest-3"],
      orders: []
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      const defaults = getDefaultState();
      return {
        ...defaults,
        ...parsed,
        user: { ...defaults.user, ...(parsed.user || {}) },
        addresses: Array.isArray(parsed.addresses) && parsed.addresses.length ? parsed.addresses : defaults.addresses,
        cart: Array.isArray(parsed.cart) ? parsed.cart : [],
        favorites: Array.isArray(parsed.favorites) ? parsed.favorites : defaults.favorites,
        orders: Array.isArray(parsed.orders) ? parsed.orders : []
      };
    } catch (err) {
      console.warn("Could not read LocalStorage state, resetting to defaults.", err);
      return getDefaultState();
    }
  }

  let state = loadState();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Could not save state to LocalStorage.", err);
    }
  }

  // Runtime UI State (non-persisted view state)
  const ui = {
    currentScreen: "home",
    history: [],
    authMode: "login",
    explore: {
      query: "",
      category: "all",
      price: "all",
      rating: 0,
      sort: "recommended"
    },
    selectedRestaurantId: "rest-1",
    restaurantMenuCategory: "all",
    restaurantMenuQuery: "",
    selectedDishId: "dish-1",
    foodQty: 1,
    checkoutContact: {
      name: "",
      phone: "",
      instructions: ""
    },
    paymentMethod: "cod",
    lastOrderId: null,
    trackingOrderId: null,
    trackingTimer: null
  };

  /* ------------------------------------------------------------------------
     4. UTILITY HELPERS
  ------------------------------------------------------------------------ */
  function $(id) {
    return document.getElementById(id);
  }

  function formatINR(amount) {
    return "₹" + Math.round(Number(amount) || 0);
  }

  function escapeHTML(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitials(name) {
    const parts = (name || "FD").trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }

  function getRestaurantById(id) {
    return RESTAURANTS.find((r) => r.id === id) || RESTAURANTS[0];
  }

  function getDishById(id) {
    return DISHES.find((d) => d.id === id) || null;
  }

  function getSelectedAddress() {
    return state.addresses.find((a) => a.id === state.selectedAddressId) || state.addresses[0] || null;
  }

  function injectIcons(root = document) {
    const slots = root.querySelectorAll(".icon-slot[data-icon]");
    slots.forEach((slot) => {
      const name = slot.getAttribute("data-icon");
      if (ICONS[name]) {
        slot.innerHTML = ICONS[name];
      }
    });
  }

  function showToast(message, type = "default") {
    const container = $("toast-container");
    if (!container) return;
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    const iconName = type === "success" ? "check-circle" : type === "error" ? "info" : "sparkles";
    toast.innerHTML = `<span class="icon-slot">${ICONS[iconName] || ""}</span><span>${escapeHTML(message)}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-8px)";
      toast.style.transition = "all 0.2s ease";
      setTimeout(() => toast.remove(), 220);
    }, 2800);
  }

  function setFieldError(inputEl, errorEl, message) {
    if (errorEl) errorEl.textContent = message || "";
    if (inputEl) {
      if (message) inputEl.classList.add("input-error");
      else inputEl.classList.remove("input-error");
    }
  }

  /* ------------------------------------------------------------------------
     5. CART & BILL CALCULATIONS
  ------------------------------------------------------------------------ */
  function getCartCount() {
    return state.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  function getCartQtyForDish(dishId) {
    const found = state.cart.find((item) => item.dishId === dishId);
    return found ? found.qty : 0;
  }

  function calculateBill() {
    let subtotal = 0;
    const restaurantIds = new Set();

    state.cart.forEach((item) => {
      const dish = getDishById(item.dishId);
      if (dish) {
        subtotal += dish.price * item.qty;
        restaurantIds.add(dish.restaurantId);
      }
    });

    if (subtotal === 0) {
      return { subtotal: 0, deliveryFee: 0, discount: 0, total: 0, coupon: null };
    }

    // Delivery charge based on restaurant or threshold
    let baseDelivery = BASE_DELIVERY_FEE;
    if (restaurantIds.size === 1) {
      const onlyRest = getRestaurantById([...restaurantIds][0]);
      if (onlyRest) baseDelivery = onlyRest.deliveryFee;
    }

    let deliveryFee = subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : baseDelivery;
    let discount = 0;
    let activeCoupon = state.appliedCoupon ? COUPONS[state.appliedCoupon] : null;

    if (activeCoupon) {
      if (subtotal < activeCoupon.minOrder) {
        // Coupon no longer meets minimum order threshold
        activeCoupon = null;
        state.appliedCoupon = null;
        saveState();
      } else if (activeCoupon.type === "percent") {
        discount = Math.min(Math.round((subtotal * activeCoupon.value) / 100), activeCoupon.maxDiscount);
      } else if (activeCoupon.type === "flat") {
        discount = activeCoupon.value;
      } else if (activeCoupon.type === "freedel") {
        deliveryFee = 0;
      }
    }

    const total = Math.max(0, subtotal + deliveryFee - discount);
    return { subtotal, deliveryFee, discount, total, coupon: activeCoupon };
  }

  function addToCart(dishId, qtyToAdd = 1, note = "") {
    const dish = getDishById(dishId);
    if (!dish) return;

    const existing = state.cart.find((item) => item.dishId === dishId);
    if (existing) {
      existing.qty = Math.min(20, existing.qty + qtyToAdd);
      if (note && note.trim()) existing.note = note.trim();
    } else {
      state.cart.push({
        dishId,
        qty: Math.min(20, Math.max(1, qtyToAdd)),
        note: (note || "").trim()
      });
    }

    saveState();
    updateCartBadges();
    showToast(`${dish.name} added to cart!`, "success");
  }

  function updateCartItemQty(dishId, delta) {
    const idx = state.cart.findIndex((item) => item.dishId === dishId);
    if (idx === -1) return;

    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) {
      const removed = getDishById(dishId);
      state.cart.splice(idx, 1);
      if (removed) showToast(`Removed ${removed.name} from cart.`);
    }

    saveState();
    updateCartBadges();
  }

  function removeCartItem(dishId) {
    const dish = getDishById(dishId);
    state.cart = state.cart.filter((item) => item.dishId !== dishId);
    saveState();
    updateCartBadges();
    if (dish) showToast(`Removed ${dish.name} from cart.`);
  }

  function updateCartBadges() {
    const count = getCartCount();
    ["desktop-cart-badge", "bottom-cart-badge", "home-cart-badge", "food-cart-badge"].forEach((id) => {
      const el = $(id);
      if (el) el.textContent = String(count);
    });
  }

  /* ------------------------------------------------------------------------
     6. ROUTING & SCREEN NAVIGATION
  ------------------------------------------------------------------------ */
  const SCREEN_MAP = {
    auth: "screen-auth",
    home: "screen-home",
    explore: "screen-explore",
    restaurant: "screen-restaurant",
    food: "screen-food",
    cart: "screen-cart",
    checkout: "screen-checkout",
    payment: "screen-payment",
    confirmation: "screen-confirmation",
    tracking: "screen-tracking",
    orders: "screen-orders",
    profile: "screen-profile"
  };

  function navigateTo(screenName, { pushHistory = true } = {}) {
    if (!SCREEN_MAP[screenName]) return;

    // Guard checkout/payment when cart is empty
    if ((screenName === "checkout" || screenName === "payment") && state.cart.length === 0) {
      showToast("Add items to your cart before checking out.", "error");
      screenName = "cart";
    }

    if (pushHistory && ui.currentScreen && ui.currentScreen !== screenName) {
      ui.history.push(ui.currentScreen);
      if (ui.history.length > 25) ui.history.shift();
    }

    ui.currentScreen = screenName;

    // Hide all screens, show active
    Object.entries(SCREEN_MAP).forEach(([key, domId]) => {
      const section = $(domId);
      if (!section) return;
      const isActive = key === screenName;
      section.hidden = !isActive;
      section.classList.toggle("active", isActive);
    });

    // Toggle Top & Bottom App Navigation (hidden on Auth)
    const showChrome = screenName !== "auth";
    $("desktop-nav").classList.toggle("hidden", !showChrome);
    $("bottom-nav").classList.toggle("hidden", !showChrome);
    $("app-main").classList.toggle("no-bottom-nav", !showChrome);

    // Sync active nav tab highlight
    const navGroup = screenName === "restaurant" || screenName === "food" ? "explore"
      : screenName === "checkout" || screenName === "payment" ? "cart"
      : screenName === "tracking" || screenName === "confirmation" ? "orders"
      : screenName;

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      const target = btn.getAttribute("data-nav");
      if (btn.classList.contains("desktop-link") || btn.classList.contains("bottom-nav-item")) {
        btn.classList.toggle("active", target === navGroup);
      }
    });

    // Stop auto-tracking interval if leaving tracking screen
    if (screenName !== "tracking") {
      stopTrackingAutoProgress();
    }

    // Render screen-specific content
    renderScreen(screenName);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function goBack(fallback = "home") {
    while (ui.history.length > 0) {
      const prev = ui.history.pop();
      if (prev && prev !== ui.currentScreen) {
        navigateTo(prev, { pushHistory: false });
        return;
      }
    }
    navigateTo(fallback, { pushHistory: false });
  }

  function renderScreen(screenName) {
    updateHeaderUserAndAddress();
    updateCartBadges();

    switch (screenName) {
      case "auth":
        renderAuthScreen();
        break;
      case "home":
        renderHomeScreen();
        break;
      case "explore":
        renderExploreScreen();
        break;
      case "restaurant":
        renderRestaurantScreen();
        break;
      case "food":
        renderFoodDetailScreen();
        break;
      case "cart":
        renderCartScreen();
        break;
      case "checkout":
        renderCheckoutScreen();
        break;
      case "payment":
        renderPaymentScreen();
        break;
      case "confirmation":
        renderConfirmationScreen();
        break;
      case "tracking":
        renderTrackingScreen();
        break;
      case "orders":
        renderOrdersScreen();
        break;
      case "profile":
        renderProfileScreen();
        break;
      default:
        break;
    }
  }

  function updateHeaderUserAndAddress() {
    const addr = getSelectedAddress();
    const addrText = addr ? `${addr.label}, ${addr.city}` : "Select Address";
    if ($("desktop-location-text")) $("desktop-location-text").textContent = addrText;
    if ($("home-address-text")) $("home-address-text").textContent = addrText;

    const firstName = (state.user.name || "Foodie").trim().split(/\s+/)[0];
    if ($("home-welcome")) $("home-welcome").textContent = `Hi ${firstName}, Good Food, Good Mood!`;
    const initials = getInitials(state.user.name);
    if ($("home-avatar-initials")) $("home-avatar-initials").textContent = initials;
  }

  /* ------------------------------------------------------------------------
     7. SHARED CARD RENDERERS
  ------------------------------------------------------------------------ */
  function createRestaurantCardHTML(rest) {
    const isFav = state.favorites.includes(rest.id);
    return `
      <article class="restaurant-card" data-open-restaurant="${rest.id}" tabindex="0" role="button" aria-label="Open ${escapeHTML(rest.name)}">
        <div class="card-media">
          <img src="${rest.image}" alt="${escapeHTML(rest.name)}" loading="lazy" />
          <button type="button" class="card-fav-btn ${isFav ? "active" : ""}" data-toggle-fav="${rest.id}" aria-label="Toggle favorite ${escapeHTML(rest.name)}">
            <span class="icon-slot">${ICONS.heart}</span>
          </button>
          <span class="card-tag-badge">${escapeHTML(rest.badge)}</span>
        </div>
        <div class="card-body">
          <div class="card-title-row">
            <h4>${escapeHTML(rest.name)}</h4>
            <span class="rating-badge">★ ${rest.rating.toFixed(1)}</span>
          </div>
          <p class="card-cuisines">${escapeHTML(rest.cuisines)}</p>
          <div class="card-meta-footer">
            <span><span class="icon-slot">${ICONS.clock}</span> ${escapeHTML(rest.deliveryTime)}</span>
            <span><span class="icon-slot">${ICONS.truck}</span> ${formatINR(rest.deliveryFee)} delivery</span>
          </div>
        </div>
      </article>
    `;
  }

  function createDishCardHTML(dish) {
    const rest = getRestaurantById(dish.restaurantId);
    const qty = getCartQtyForDish(dish.id);
    const actionHTML = qty > 0
      ? `<div class="qty-stepper" data-dish-stepper="${dish.id}">
           <button type="button" class="qty-btn" data-cart-dec="${dish.id}" aria-label="Decrease quantity">−</button>
           <span class="qty-value">${qty}</span>
           <button type="button" class="qty-btn" data-cart-inc="${dish.id}" aria-label="Increase quantity">+</button>
         </div>`
      : `<button type="button" class="btn btn-primary btn-sm" data-quick-add="${dish.id}">+ Add</button>`;

    return `
      <article class="dish-card">
        <div class="card-media" data-open-dish="${dish.id}">
          <img src="${dish.image}" alt="${escapeHTML(dish.name)}" loading="lazy" />
          <span class="diet-dot ${dish.isVeg ? "veg" : "non-veg"}" title="${dish.isVeg ? "Vegetarian" : "Non-Vegetarian"}"></span>
          <span class="card-tag-badge">★ ${dish.rating.toFixed(1)}</span>
        </div>
        <div class="dish-card-body">
          <span class="dish-restaurant-label">${escapeHTML(rest.name)}</span>
          <h4 class="dish-title" data-open-dish="${dish.id}">${escapeHTML(dish.name)}</h4>
          <p class="dish-desc-short">${escapeHTML(dish.description)}</p>
          <div class="dish-card-footer">
            <span class="dish-price">${formatINR(dish.price)}</span>
            ${actionHTML}
          </div>
        </div>
      </article>
    `;
  }

  /* ------------------------------------------------------------------------
     8. SCREEN RENDERERS
  ------------------------------------------------------------------------ */
  // Screen 2: Auth
  function renderAuthScreen() {
    const isSignup = ui.authMode === "signup";
    $("tab-login").classList.toggle("active", !isSignup);
    $("tab-signup").classList.toggle("active", isSignup);
    $("tab-login").setAttribute("aria-selected", String(!isSignup));
    $("tab-signup").setAttribute("aria-selected", String(isSignup));

    $("auth-name-group").classList.toggle("hidden", !isSignup);
    $("auth-heading").textContent = isSignup ? "Create Your Account" : "Welcome Back!";
    $("auth-subheading").textContent = isSignup
      ? "Join FOODIE to save addresses, apply coupons, and track orders."
      : "Sign in to explore delicious meals and track your orders.";
    $("btn-auth-submit").textContent = isSignup ? "Create Account" : "Login to FOODIE";
    $("auth-switch-hint").innerHTML = isSignup
      ? 'Already have an account? <button type="button" class="link-btn" id="btn-switch-auth-mode">Login here</button>'
      : 'New to FOODIE? <button type="button" class="link-btn" id="btn-switch-auth-mode">Create an account</button>';

    const switchBtn = $("btn-switch-auth-mode");
    if (switchBtn) {
      switchBtn.addEventListener("click", () => {
        ui.authMode = isSignup ? "login" : "signup";
        clearAuthErrors();
        renderAuthScreen();
      });
    }
  }

  function clearAuthErrors() {
    setFieldError($("auth-name"), $("auth-name-error"), "");
    setFieldError($("auth-email"), $("auth-email-error"), "");
    setFieldError($("auth-password"), $("auth-password-error"), "");
  }

  // Screen 3: Home Dashboard
  function renderHomeScreen() {
    // Categories strip
    $("home-categories").innerHTML = CATEGORIES.map((cat) => `
      <button type="button" class="category-pill-card" data-home-category="${cat.id}" role="listitem">
        <span class="category-emoji">${cat.emoji}</span>
        <span>${escapeHTML(cat.name)}</span>
      </button>
    `).join("");

    // Popular restaurants (top 6)
    $("home-restaurants").innerHTML = RESTAURANTS.map(createRestaurantCardHTML).join("");

    // Recommended dishes
    const recommended = DISHES.filter((d) => d.recommended);
    $("home-recommended").innerHTML = recommended.map(createDishCardHTML).join("");

    // Special Offers
    $("home-offers").innerHTML = SPECIAL_OFFERS.map((offer) => `
      <div class="offer-card">
        <div>
          <span class="offer-code-tag">${escapeHTML(offer.code)}</span>
          <h4>${escapeHTML(offer.title)}</h4>
          <p>${escapeHTML(offer.subtitle)}</p>
        </div>
        <button type="button" class="btn btn-primary btn-sm" data-use-offer="${offer.code}" data-offer-cat="${offer.category}">
          Apply
        </button>
      </div>
    `).join("");
  }

  // Screen 4: Search & Explore
  function renderExploreScreen() {
    const { query, category, price, rating, sort } = ui.explore;

    $("explore-search-input").value = query;
    $("btn-clear-search").classList.toggle("hidden", !query);
    $("filter-price").value = price;
    $("filter-rating").value = String(rating);
    $("filter-sort").value = sort;

    // Category filter chips
    $("explore-category-chips").innerHTML = CATEGORIES.map((cat) => `
      <button type="button" class="filter-chip ${category === cat.id ? "active" : ""}" data-explore-cat="${cat.id}">
        ${cat.emoji} ${escapeHTML(cat.name)}
      </button>
    `).join("");

    const q = query.trim().toLowerCase();

    // Filter matching restaurants
    const matchingRestaurants = RESTAURANTS.filter((rest) => {
      const catMatch = category === "all" || rest.categories.includes(category);
      const qMatch = !q || rest.name.toLowerCase().includes(q) || rest.cuisines.toLowerCase().includes(q);
      const ratingMatch = rest.rating >= rating;
      return catMatch && qMatch && ratingMatch;
    });

    const restWrap = $("explore-restaurants-wrap");
    if (matchingRestaurants.length > 0) {
      restWrap.classList.remove("hidden");
      $("explore-restaurants-count").textContent = `${matchingRestaurants.length} found`;
      $("explore-restaurants").innerHTML = matchingRestaurants.map(createRestaurantCardHTML).join("");
    } else {
      restWrap.classList.add("hidden");
    }

    // Filter matching dishes
    let matchingDishes = DISHES.filter((dish) => {
      const rest = getRestaurantById(dish.restaurantId);
      const catMatch = category === "all" || dish.category === category;
      const qMatch = !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q) ||
        dish.description.toLowerCase().includes(q) ||
        rest.name.toLowerCase().includes(q);
      const ratingMatch = dish.rating >= rating;
      let priceMatch = true;
      if (price === "under-200") priceMatch = dish.price < 200;
      else if (price === "200-350") priceMatch = dish.price >= 200 && dish.price <= 350;
      else if (price === "above-350") priceMatch = dish.price > 350;

      return catMatch && qMatch && ratingMatch && priceMatch;
    });

    // Sort dishes
    if (sort === "price-asc") {
      matchingDishes.sort((a, b) => a.price - b.price);
    } else if (sort === "price-desc") {
      matchingDishes.sort((a, b) => b.price - a.price);
    } else if (sort === "rating-desc") {
      matchingDishes.sort((a, b) => b.rating - a.rating);
    } else {
      matchingDishes.sort((a, b) => Number(b.recommended) - Number(a.recommended) || b.rating - a.rating);
    }

    $("explore-count").textContent = `${matchingDishes.length} ${matchingDishes.length === 1 ? "dish" : "dishes"}`;
    const resultsEl = $("explore-results");
    const emptyEl = $("explore-empty");

    if (matchingDishes.length === 0) {
      resultsEl.innerHTML = "";
      emptyEl.classList.remove("hidden");
    } else {
      emptyEl.classList.add("hidden");
      resultsEl.innerHTML = matchingDishes.map(createDishCardHTML).join("");
    }
  }

  // Screen 5: Restaurant Details
  function renderRestaurantScreen() {
    const rest = getRestaurantById(ui.selectedRestaurantId);
    const isFav = state.favorites.includes(rest.id);

    $("restaurant-topbar-title").textContent = rest.name;
    $("btn-restaurant-fav").classList.toggle("fav-active", isFav);

    $("restaurant-hero").innerHTML = `
      <div class="restaurant-hero-media">
        <img src="${rest.image}" alt="${escapeHTML(rest.name)}" />
        <span class="card-tag-badge">${escapeHTML(rest.badge)}</span>
      </div>
      <div class="restaurant-hero-body">
        <div class="restaurant-hero-top">
          <div>
            <h2>${escapeHTML(rest.name)}</h2>
            <p class="muted-text">${escapeHTML(rest.cuisines)}</p>
          </div>
          <span class="rating-badge">★ ${rest.rating.toFixed(1)} (${rest.reviews})</span>
        </div>
        <p class="muted-text">${escapeHTML(rest.description)}</p>
        <div class="restaurant-hero-stats">
          <span><span class="icon-slot text-orange">${ICONS.clock}</span> ${escapeHTML(rest.deliveryTime)}</span>
          <span><span class="icon-slot text-orange">${ICONS.truck}</span> Delivery: ${formatINR(rest.deliveryFee)}</span>
          <span><span class="icon-slot text-success">${ICONS["shield-check"]}</span> Hygiene Verified</span>
        </div>
      </div>
    `;

    const allRestDishes = DISHES.filter((d) => d.restaurantId === rest.id);
    const menuCategories = ["all", ...new Set(allRestDishes.map((d) => d.category))];
    if (!menuCategories.includes(ui.restaurantMenuCategory)) {
      ui.restaurantMenuCategory = "all";
    }

    $("restaurant-menu-tabs").innerHTML = menuCategories.map((cat) => `
      <button type="button" class="filter-chip ${ui.restaurantMenuCategory === cat ? "active" : ""}" data-rest-cat="${cat}">
        ${cat === "all" ? "All Items" : escapeHTML(cat)}
      </button>
    `).join("");

    $("restaurant-menu-search").value = ui.restaurantMenuQuery;
    const q = ui.restaurantMenuQuery.trim().toLowerCase();

    const filteredMenu = allRestDishes.filter((dish) => {
      const catMatch = ui.restaurantMenuCategory === "all" || dish.category === ui.restaurantMenuCategory;
      const qMatch = !q || dish.name.toLowerCase().includes(q) || dish.description.toLowerCase().includes(q);
      return catMatch && qMatch;
    });

    $("restaurant-menu-count").textContent = `${filteredMenu.length} items`;

    if (filteredMenu.length === 0) {
      $("restaurant-menu").innerHTML = `
        <div class="empty-state">
          <h4>No dishes match "${escapeHTML(ui.restaurantMenuQuery)}"</h4>
          <p>Try clearing the menu search box to view all dishes at ${escapeHTML(rest.name)}.</p>
        </div>`;
      return;
    }

    $("restaurant-menu").innerHTML = filteredMenu.map((dish) => {
      const qty = getCartQtyForDish(dish.id);
      const ctrl = qty > 0
        ? `<div class="qty-stepper">
             <button type="button" class="qty-btn" data-cart-dec="${dish.id}" aria-label="Decrease quantity">−</button>
             <span class="qty-value">${qty}</span>
             <button type="button" class="qty-btn" data-cart-inc="${dish.id}" aria-label="Increase quantity">+</button>
           </div>`
        : `<button type="button" class="btn btn-primary btn-sm" data-quick-add="${dish.id}">Add to Cart</button>`;

      return `
        <article class="menu-item-row">
          <img src="${dish.image}" alt="${escapeHTML(dish.name)}" class="menu-item-thumb" data-open-dish="${dish.id}" />
          <div class="menu-item-info">
            <h4 data-open-dish="${dish.id}">${escapeHTML(dish.name)}</h4>
            <p>${escapeHTML(dish.description)}</p>
            <div class="menu-item-bottom">
              <div>
                <span class="dish-price">${formatINR(dish.price)}</span>
                <span class="muted-text"> · ★ ${dish.rating.toFixed(1)}</span>
              </div>
              ${ctrl}
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // Screen 6: Food Details
  function renderFoodDetailScreen() {
    const dish = getDishById(ui.selectedDishId) || DISHES[0];
    const rest = getRestaurantById(dish.restaurantId);

    $("food-detail-img").src = dish.image;
    $("food-detail-img").alt = dish.name;
    $("food-detail-rating").textContent = `★ ${dish.rating.toFixed(1)}`;
    $("food-detail-diet").textContent = dish.isVeg ? "🟢 Pure Veg" : "🔴 Non-Veg";
    $("food-detail-restaurant-name").textContent = rest.name;
    $("food-detail-restaurant").setAttribute("data-open-restaurant", rest.id);
    $("food-detail-name").textContent = dish.name;
    $("food-detail-price").textContent = formatINR(dish.price);
    $("food-detail-category").textContent = dish.category;
    $("food-detail-prep").textContent = dish.prepTime;
    $("food-detail-calories").textContent = dish.calories;
    $("food-detail-desc").textContent = dish.description;
    $("food-detail-qty").textContent = String(ui.foodQty);
    $("btn-food-add-label").textContent = `Add to Cart · ${formatINR(dish.price * ui.foodQty)}`;
  }

  // Screen 7: Shopping Cart
  function renderCartScreen() {
    const isEmpty = state.cart.length === 0;
    $("cart-empty").classList.toggle("hidden", !isEmpty);
    $("cart-content").classList.toggle("hidden", isEmpty);
    $("btn-clear-cart").classList.toggle("hidden", isEmpty);

    if (isEmpty) return;

    const bill = calculateBill();
    const banner = $("cart-free-delivery-banner");
    if (bill.deliveryFee === 0) {
      banner.innerHTML = `🎉 <strong>Free Delivery unlocked!</strong> You saved on delivery charges.`;
    } else {
      const remaining = FREE_DELIVERY_THRESHOLD - bill.subtotal;
      banner.innerHTML = `🚚 Add <strong>${formatINR(remaining)}</strong> more for Free Delivery (or use code <strong>FREEDEL</strong> at checkout).`;
    }

    $("cart-items-list").innerHTML = state.cart.map((item) => {
      const dish = getDishById(item.dishId);
      if (!dish) return "";
      const rest = getRestaurantById(dish.restaurantId);
      return `
        <article class="cart-item-card">
          <img src="${dish.image}" alt="${escapeHTML(dish.name)}" class="cart-item-img" />
          <div class="cart-item-details">
            <span class="dish-restaurant-label">${escapeHTML(rest.name)}</span>
            <h4>${escapeHTML(dish.name)}</h4>
            ${item.note ? `<p class="cart-item-note">Note: ${escapeHTML(item.note)}</p>` : ""}
            <div class="cart-item-controls">
              <strong class="dish-price">${formatINR(dish.price * item.qty)}</strong>
              <div class="qty-stepper">
                <button type="button" class="qty-btn" data-cart-dec="${dish.id}" aria-label="Decrease quantity">−</button>
                <span class="qty-value">${item.qty}</span>
                <button type="button" class="qty-btn" data-cart-inc="${dish.id}" aria-label="Increase quantity">+</button>
              </div>
              <button type="button" class="remove-item-btn" data-cart-remove="${dish.id}" aria-label="Remove ${escapeHTML(dish.name)}">
                <span class="icon-slot">${ICONS.trash}</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    $("cart-subtotal").textContent = formatINR(bill.subtotal);
    $("cart-delivery").textContent = bill.deliveryFee === 0 ? "FREE" : formatINR(bill.deliveryFee);
    $("cart-coupon-label").textContent = bill.coupon ? `(${bill.coupon.code})` : "";
    $("cart-discount").textContent = `-${formatINR(bill.discount)}`;
    $("cart-discount-row").classList.toggle("hidden", bill.discount === 0 && !bill.coupon);
    $("cart-total").textContent = formatINR(bill.total);
  }

  // Screen 8: Checkout
  function renderCheckoutScreen() {
    // Render Address Options
    $("checkout-address-list").innerHTML = state.addresses.map((addr) => {
      const checked = addr.id === state.selectedAddressId;
      return `
        <label class="address-radio-card ${checked ? "selected" : ""}">
          <input type="radio" name="checkout-address" value="${addr.id}" ${checked ? "checked" : ""} />
          <div>
            <strong>${escapeHTML(addr.label)}</strong>
            <p class="muted-text">${escapeHTML(addr.street)}, ${escapeHTML(addr.city)} - ${escapeHTML(addr.pincode)}</p>
          </div>
        </label>
      `;
    }).join("");

    // Prefill contact inputs if empty
    if (!$("checkout-name").value) $("checkout-name").value = ui.checkoutContact.name || state.user.name || "";
    if (!$("checkout-phone").value) $("checkout-phone").value = ui.checkoutContact.phone || state.user.phone || "";
    if (!$("checkout-instructions").value) $("checkout-instructions").value = ui.checkoutContact.instructions || "";

    // Order Summary
    const bill = calculateBill();
    $("checkout-items-summary").innerHTML = state.cart.map((item) => {
      const dish = getDishById(item.dishId);
      if (!dish) return "";
      return `
        <div class="checkout-mini-item">
          <span>${item.qty} × ${escapeHTML(dish.name)}</span>
          <strong>${formatINR(dish.price * item.qty)}</strong>
        </div>
      `;
    }).join("");

    $("checkout-subtotal").textContent = formatINR(bill.subtotal);
    $("checkout-delivery").textContent = bill.deliveryFee === 0 ? "FREE" : formatINR(bill.deliveryFee);
    $("checkout-coupon-tag").textContent = bill.coupon ? `(${bill.coupon.code})` : "";
    $("checkout-discount").textContent = `-${formatINR(bill.discount)}`;
    $("checkout-total").textContent = formatINR(bill.total);

    if (bill.coupon) {
      $("checkout-coupon-input").value = bill.coupon.code;
      $("checkout-coupon-feedback").innerHTML = `<span class="text-success">✓ ${escapeHTML(bill.coupon.code)} applied (${escapeHTML(bill.coupon.label)})</span> <button type="button" class="link-btn text-error" id="btn-remove-coupon">Remove</button>`;
      const rmBtn = $("btn-remove-coupon");
      if (rmBtn) {
        rmBtn.addEventListener("click", () => {
          state.appliedCoupon = null;
          saveState();
          $("checkout-coupon-input").value = "";
          $("checkout-coupon-feedback").textContent = "";
          renderCheckoutScreen();
          showToast("Coupon removed.");
        });
      }
    } else {
      $("checkout-coupon-feedback").textContent = "";
    }
  }

  // Screen 9: Payment
  function renderPaymentScreen() {
    const bill = calculateBill();
    $("payment-total-display").textContent = formatINR(bill.total);
    $("btn-place-order-label").textContent = `Place Demo Order · ${formatINR(bill.total)}`;

    document.querySelectorAll(".payment-option-card").forEach((card) => {
      const method = card.getAttribute("data-payment");
      const active = method === ui.paymentMethod;
      card.classList.toggle("active", active);
      const radio = card.querySelector('input[type="radio"]');
      if (radio) radio.checked = active;
    });

    $("panel-upi").classList.toggle("hidden", ui.paymentMethod !== "upi");
    $("panel-card").classList.toggle("hidden", ui.paymentMethod !== "card");
  }

  // Screen 10: Order Confirmation
  function renderConfirmationScreen() {
    const order = state.orders.find((o) => o.id === ui.lastOrderId) || state.orders[0];
    if (!order) {
      navigateTo("home", { pushHistory: false });
      return;
    }

    $("confirm-order-id").textContent = `#${order.id}`;
    $("confirm-eta").textContent = order.eta;
    $("confirm-restaurant").textContent = order.restaurantName;
    $("confirm-payment-method").textContent = order.paymentMethodLabel;
    $("confirm-address").textContent = `Deliver to: ${order.addressText}`;
    $("confirm-total").textContent = formatINR(order.total);
    $("confirm-items").innerHTML = order.items.map((item) => `
      <div class="checkout-mini-item">
        <span>${item.qty} × ${escapeHTML(item.name)}</span>
        <span>${formatINR(item.price * item.qty)}</span>
      </div>
    `).join("");
  }

  // Screen 11: Order Tracking
  function renderTrackingScreen() {
    const hasOrders = state.orders.length > 0;
    $("tracking-empty").classList.toggle("hidden", hasOrders);
    $("tracking-content").classList.toggle("hidden", !hasOrders);
    if (!hasOrders) return;

    const order = state.orders.find((o) => o.id === ui.trackingOrderId) || state.orders[0];
    ui.trackingOrderId = order.id;

    // Switcher dropdown
    $("tracking-order-select").innerHTML = state.orders.map((o) => `
      <option value="${o.id}" ${o.id === order.id ? "selected" : ""}>
        #${o.id} · ${escapeHTML(o.restaurantName)} (${TRACKING_STAGES[o.stageIndex].title})
      </option>
    `).join("");

    $("tracking-order-id").textContent = `#${order.id}`;
    $("tracking-restaurant-name").textContent = `${order.restaurantName} · ${order.items.length} item(s) · ${formatINR(order.total)}`;
    $("tracking-eta").textContent = order.stageIndex >= 3 ? "Delivered" : order.eta;

    $("tracking-stepper").innerHTML = TRACKING_STAGES.map((stage, idx) => {
      const completed = idx < order.stageIndex || (idx === 3 && order.stageIndex === 3);
      const current = idx === order.stageIndex && order.stageIndex < 3;
      const cls = completed ? "completed" : current ? "current" : "";
      return `
        <div class="track-step ${cls}">
          <div class="track-step-icon">
            ${completed ? `<span class="icon-slot">${ICONS["check-circle"]}</span>` : `<strong>${idx + 1}</strong>`}
          </div>
          <div class="track-step-info">
            <strong>${escapeHTML(stage.title)}</strong>
            <p>${escapeHTML(stage.desc)}</p>
          </div>
        </div>
      `;
    }).join("");

    const captions = [
      "Waiting for kitchen confirmation (simulated).",
      "Kitchen is freshly preparing your meal.",
      "Rohan K. is 1.2 km away on a demo scooter.",
      "Delivered safely to your doorstep!"
    ];
    $("tracking-status-caption").textContent = captions[order.stageIndex] || captions[0];

    $("btn-simulate-next").disabled = order.stageIndex >= 3;
    startTrackingAutoProgress();
  }

  function startTrackingAutoProgress() {
    stopTrackingAutoProgress();
    const order = state.orders.find((o) => o.id === ui.trackingOrderId);
    if (!order || order.stageIndex >= 3) return;

    ui.trackingTimer = setInterval(() => {
      if (ui.currentScreen !== "tracking") {
        stopTrackingAutoProgress();
        return;
      }
      const target = state.orders.find((o) => o.id === ui.trackingOrderId);
      if (!target || target.stageIndex >= 3) {
        stopTrackingAutoProgress();
        return;
      }
      target.stageIndex += 1;
      saveState();
      renderTrackingScreen();
      if (target.stageIndex === 3) {
        showToast(`Order #${target.id} marked as Delivered!`, "success");
        stopTrackingAutoProgress();
      }
    }, 6000);
  }

  function stopTrackingAutoProgress() {
    if (ui.trackingTimer) {
      clearInterval(ui.trackingTimer);
      ui.trackingTimer = null;
    }
  }

  // Screen 12: My Orders
  function renderOrdersScreen() {
    const count = state.orders.length;
    $("orders-count").textContent = `${count} ${count === 1 ? "order" : "orders"}`;
    $("orders-empty").classList.toggle("hidden", count > 0);
    $("orders-list").classList.toggle("hidden", count === 0);

    if (count === 0) return;

    $("orders-list").innerHTML = state.orders.map((order) => {
      const stage = TRACKING_STAGES[order.stageIndex] || TRACKING_STAGES[0];
      const isDelivered = order.stageIndex >= 3;
      const itemsSummary = order.items.map((i) => `${i.qty}× ${i.name}`).join(", ");
      return `
        <article class="order-history-card">
          <div class="order-card-top">
            <div>
              <strong>#${escapeHTML(order.id)} · ${escapeHTML(order.restaurantName)}</strong>
              <p class="muted-text">${escapeHTML(order.date)}</p>
            </div>
            <span class="order-status-pill ${isDelivered ? "delivered" : ""}">${escapeHTML(stage.title)}</span>
          </div>
          <p class="order-items-line">${escapeHTML(itemsSummary)}</p>
          <div class="order-card-footer">
            <strong>${formatINR(order.total)}</strong>
            <div class="order-card-actions">
              <button type="button" class="btn btn-secondary btn-sm" data-track-order="${order.id}">Track</button>
              <button type="button" class="btn btn-primary btn-sm" data-reorder="${order.id}">Reorder</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
  }

  // Screen 13: User Profile
  function renderProfileScreen() {
    $("profile-avatar-initials").textContent = getInitials(state.user.name);
    $("profile-display-name").textContent = state.user.name;
    $("profile-display-email").textContent = state.user.email;
    $("profile-display-phone").textContent = `+91 ${state.user.phone || "9876543210"}`;
    $("profile-orders-count").textContent = String(state.orders.length);
    $("profile-addresses-count").textContent = String(state.addresses.length);
    $("profile-favs-count").textContent = String(state.favorites.length);

    $("profile-name-input").value = state.user.name || "";
    $("profile-email-input").value = state.user.email || "";
    $("profile-phone-input").value = state.user.phone || "";

    $("profile-addresses-list").innerHTML = state.addresses.map((addr) => {
      const isDefault = addr.id === state.selectedAddressId;
      return `
        <div class="profile-address-item">
          <div>
            <strong>${escapeHTML(addr.label)} ${isDefault ? '<span class="demo-pill">Default</span>' : ""}</strong>
            <p class="muted-text">${escapeHTML(addr.street)}, ${escapeHTML(addr.city)} - ${escapeHTML(addr.pincode)}</p>
          </div>
          <div class="order-card-actions">
            ${!isDefault ? `<button type="button" class="btn btn-secondary btn-sm" data-set-default-addr="${addr.id}">Set Default</button>` : ""}
            ${state.addresses.length > 1 ? `<button type="button" class="remove-item-btn" data-delete-addr="${addr.id}" aria-label="Delete address"><span class="icon-slot">${ICONS.trash}</span></button>` : ""}
          </div>
        </div>
      `;
    }).join("");

    if (state.favorites.length === 0) {
      $("profile-favorites-list").innerHTML = `<p class="muted-text">No favorite restaurants yet. Tap the heart icon on any restaurant!</p>`;
    } else {
      $("profile-favorites-list").innerHTML = state.favorites.map((rid) => {
        const rest = getRestaurantById(rid);
        return `<button type="button" class="filter-chip" data-open-restaurant="${rest.id}">❤️ ${escapeHTML(rest.name)}</button>`;
      }).join("");
    }
  }

  /* ------------------------------------------------------------------------
     9. EVENT BINDINGS & INTERACTIONS
  ------------------------------------------------------------------------ */
  function bindEvents() {
    // Global delegated clicks
    document.addEventListener("click", (e) => {
      // Navigation buttons
      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        const target = navBtn.getAttribute("data-nav");
        navigateTo(target);
        return;
      }

      // Favorite toggle on cards
      const favBtn = e.target.closest("[data-toggle-fav]");
      if (favBtn) {
        e.stopPropagation();
        const rid = favBtn.getAttribute("data-toggle-fav");
        toggleFavorite(rid);
        return;
      }

      // Open Restaurant Details
      const openRest = e.target.closest("[data-open-restaurant]");
      if (openRest) {
        ui.selectedRestaurantId = openRest.getAttribute("data-open-restaurant");
        ui.restaurantMenuCategory = "all";
        ui.restaurantMenuQuery = "";
        navigateTo("restaurant");
        return;
      }

      // Open Food Details
      const openDish = e.target.closest("[data-open-dish]");
      if (openDish) {
        ui.selectedDishId = openDish.getAttribute("data-open-dish");
        ui.foodQty = 1;
        $("food-detail-note").value = "";
        navigateTo("food");
        return;
      }

      // Home category click
      const homeCat = e.target.closest("[data-home-category]");
      if (homeCat) {
        ui.explore.category = homeCat.getAttribute("data-home-category");
        ui.explore.query = "";
        navigateTo("explore");
        return;
      }

      // Explore category filter chip
      const expCat = e.target.closest("[data-explore-cat]");
      if (expCat) {
        ui.explore.category = expCat.getAttribute("data-explore-cat");
        renderExploreScreen();
        return;
      }

      // Restaurant menu category chip
      const restCat = e.target.closest("[data-rest-cat]");
      if (restCat) {
        ui.restaurantMenuCategory = restCat.getAttribute("data-rest-cat");
        renderRestaurantScreen();
        return;
      }

      // Quick Add to cart
      const quickAdd = e.target.closest("[data-quick-add]");
      if (quickAdd) {
        e.stopPropagation();
        addToCart(quickAdd.getAttribute("data-quick-add"), 1);
        renderScreen(ui.currentScreen);
        return;
      }

      // Inline Cart increment / decrement / remove
      const incBtn = e.target.closest("[data-cart-inc]");
      if (incBtn) {
        e.stopPropagation();
        updateCartItemQty(incBtn.getAttribute("data-cart-inc"), 1);
        renderScreen(ui.currentScreen);
        return;
      }

      const decBtn = e.target.closest("[data-cart-dec]");
      if (decBtn) {
        e.stopPropagation();
        updateCartItemQty(decBtn.getAttribute("data-cart-dec"), -1);
        renderScreen(ui.currentScreen);
        return;
      }

      const rmBtn = e.target.closest("[data-cart-remove]");
      if (rmBtn) {
        removeCartItem(rmBtn.getAttribute("data-cart-remove"));
        renderScreen(ui.currentScreen);
        return;
      }

      // Special Offer apply on Home
      const offerBtn = e.target.closest("[data-use-offer]");
      if (offerBtn) {
        const code = offerBtn.getAttribute("data-use-offer");
        const cat = offerBtn.getAttribute("data-offer-cat") || "all";
        state.appliedCoupon = code;
        saveState();
        ui.explore.category = cat;
        showToast(`Coupon ${code} saved for checkout!`, "success");
        navigateTo("explore");
        return;
      }

      // Coupon quick chips on Checkout
      const couponChip = e.target.closest("[data-coupon]");
      if (couponChip) {
        const code = couponChip.getAttribute("data-coupon");
        $("checkout-coupon-input").value = code;
        applyCouponCode(code);
        return;
      }

      // Track & Reorder on Orders screen
      const trackBtn = e.target.closest("[data-track-order]");
      if (trackBtn) {
        ui.trackingOrderId = trackBtn.getAttribute("data-track-order");
        navigateTo("tracking");
        return;
      }

      const reorderBtn = e.target.closest("[data-reorder]");
      if (reorderBtn) {
        reorderPastOrder(reorderBtn.getAttribute("data-reorder"));
        return;
      }

      // Address actions on Profile
      const setDefBtn = e.target.closest("[data-set-default-addr]");
      if (setDefBtn) {
        state.selectedAddressId = setDefBtn.getAttribute("data-set-default-addr");
        saveState();
        updateHeaderUserAndAddress();
        renderProfileScreen();
        showToast("Default delivery address updated.", "success");
        return;
      }

      const delAddrBtn = e.target.closest("[data-delete-addr]");
      if (delAddrBtn) {
        const id = delAddrBtn.getAttribute("data-delete-addr");
        state.addresses = state.addresses.filter((a) => a.id !== id);
        if (state.selectedAddressId === id && state.addresses.length) {
          state.selectedAddressId = state.addresses[0].id;
        }
        saveState();
        updateHeaderUserAndAddress();
        renderProfileScreen();
        showToast("Address removed.");
      }
    });

    // Auth Screen bindings
    $("btn-auth-back").addEventListener("click", () => navigateTo("home"));
    $("tab-login").addEventListener("click", () => {
      ui.authMode = "login";
      clearAuthErrors();
      renderAuthScreen();
    });
    $("tab-signup").addEventListener("click", () => {
      ui.authMode = "signup";
      clearAuthErrors();
      renderAuthScreen();
    });

    $("btn-toggle-password").addEventListener("click", () => {
      const pwd = $("auth-password");
      const show = pwd.type === "password";
      pwd.type = show ? "text" : "password";
      $("btn-toggle-password").innerHTML = `<span class="icon-slot">${show ? ICONS["eye-off"] : ICONS.eye}</span>`;
    });

    $("auth-form").addEventListener("submit", handleAuthSubmit);

    $("btn-demo-login").addEventListener("click", () => {
      state.isAuthenticated = true;
      if (!state.user.name) state.user.name = "Aarav Sharma";
      if (!state.user.email) state.user.email = "aarav@foodie.demo";
      saveState();
      showToast(`Welcome back, ${state.user.name}!`, "success");
      navigateTo("home");
    });

    // Home Search & Promo
    $("home-search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      ui.explore.query = $("home-search-input").value.trim();
      ui.explore.category = "all";
      navigateTo("explore");
    });

    $("btn-home-see-dishes").addEventListener("click", () => {
      ui.explore.category = "all";
      ui.explore.query = "";
      navigateTo("explore");
    });

    $("btn-promo-explore").addEventListener("click", () => {
      state.appliedCoupon = "FOODIE50";
      saveState();
      ui.explore.category = "all";
      showToast("FOODIE50 pre-applied for checkout!", "success");
      navigateTo("explore");
    });

    $("btn-copy-promo").addEventListener("click", () => {
      const code = "FOODIE50";
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(code).catch(() => {});
      }
      state.appliedCoupon = code;
      saveState();
      showToast("Copied FOODIE50 & saved for checkout!", "success");
    });

    // Explore Screen bindings
    $("btn-explore-back").addEventListener("click", () => goBack("home"));
    $("explore-search-input").addEventListener("input", (e) => {
      ui.explore.query = e.target.value;
      renderExploreScreen();
    });
    $("btn-clear-search").addEventListener("click", () => {
      ui.explore.query = "";
      renderExploreScreen();
    });
    $("filter-price").addEventListener("change", (e) => {
      ui.explore.price = e.target.value;
      renderExploreScreen();
    });
    $("filter-rating").addEventListener("change", (e) => {
      ui.explore.rating = Number(e.target.value) || 0;
      renderExploreScreen();
    });
    $("filter-sort").addEventListener("change", (e) => {
      ui.explore.sort = e.target.value;
      renderExploreScreen();
    });
    const resetExplore = () => {
      ui.explore = { query: "", category: "all", price: "all", rating: 0, sort: "recommended" };
      renderExploreScreen();
      showToast("Filters reset.");
    };
    $("btn-reset-filters").addEventListener("click", resetExplore);
    $("btn-empty-reset").addEventListener("click", resetExplore);

    // Restaurant Details bindings
    $("btn-restaurant-back").addEventListener("click", () => goBack("home"));
    $("btn-restaurant-fav").addEventListener("click", () => toggleFavorite(ui.selectedRestaurantId));
    $("restaurant-menu-search").addEventListener("input", (e) => {
      ui.restaurantMenuQuery = e.target.value;
      renderRestaurantScreen();
    });

    // Food Details bindings
    $("btn-food-back").addEventListener("click", () => goBack("restaurant"));
    $("btn-food-qty-minus").addEventListener("click", () => {
      if (ui.foodQty > 1) {
        ui.foodQty -= 1;
        renderFoodDetailScreen();
      }
    });
    $("btn-food-qty-plus").addEventListener("click", () => {
      if (ui.foodQty < 20) {
        ui.foodQty += 1;
        renderFoodDetailScreen();
      }
    });
    $("btn-food-add").addEventListener("click", () => {
      const note = $("food-detail-note").value;
      addToCart(ui.selectedDishId, ui.foodQty, note);
      ui.foodQty = 1;
      renderFoodDetailScreen();
    });

    // Shopping Cart bindings
    $("btn-cart-back").addEventListener("click", () => goBack("home"));
    $("btn-cart-browse").addEventListener("click", () => navigateTo("explore"));
    $("btn-clear-cart").addEventListener("click", () => {
      state.cart = [];
      state.appliedCoupon = null;
      saveState();
      updateCartBadges();
      renderCartScreen();
      showToast("Cart cleared.");
    });
    $("btn-proceed-checkout").addEventListener("click", () => navigateTo("checkout"));

    // Checkout bindings
    $("btn-checkout-back").addEventListener("click", () => navigateTo("cart"));
    $("checkout-address-list").addEventListener("change", (e) => {
      if (e.target.name === "checkout-address") {
        state.selectedAddressId = e.target.value;
        saveState();
        updateHeaderUserAndAddress();
        renderCheckoutScreen();
      }
    });

    $("btn-toggle-new-address").addEventListener("click", () => {
      $("checkout-new-address-form").classList.toggle("hidden");
    });
    $("btn-cancel-new-address").addEventListener("click", () => {
      $("checkout-new-address-form").classList.add("hidden");
    });
    $("checkout-new-address-form").addEventListener("submit", (e) => {
      e.preventDefault();
      handleAddAddress("new-addr-label", "new-addr-street", "new-addr-city", "new-addr-pincode", "checkout-new-address-form", () => {
        renderCheckoutScreen();
      });
    });

    $("btn-apply-coupon").addEventListener("click", () => {
      applyCouponCode($("checkout-coupon-input").value);
    });

    $("btn-to-payment").addEventListener("click", handleProceedToPayment);

    // Payment bindings
    $("btn-payment-back").addEventListener("click", () => navigateTo("checkout"));
    document.querySelectorAll(".payment-option-card").forEach((card) => {
      card.addEventListener("click", () => {
        ui.paymentMethod = card.getAttribute("data-payment");
        renderPaymentScreen();
      });
    });
    document.querySelectorAll(".upi-app-chip").forEach((chip) => {
      chip.addEventListener("click", (e) => {
        e.stopPropagation();
        document.querySelectorAll(".upi-app-chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        $("payment-upi-id").value = chip.getAttribute("data-upi");
      });
    });
    $("btn-place-order").addEventListener("click", handlePlaceDemoOrder);

    // Confirmation bindings
    $("btn-confirm-track").addEventListener("click", () => {
      ui.trackingOrderId = ui.lastOrderId;
      navigateTo("tracking");
    });
    $("btn-confirm-home").addEventListener("click", () => navigateTo("home"));

    // Tracking bindings
    $("btn-tracking-back").addEventListener("click", () => navigateTo("orders"));
    $("tracking-order-select").addEventListener("change", (e) => {
      ui.trackingOrderId = e.target.value;
      renderTrackingScreen();
    });
    $("btn-simulate-next").addEventListener("click", () => {
      const order = state.orders.find((o) => o.id === ui.trackingOrderId);
      if (!order) return;
      if (order.stageIndex < 3) {
        order.stageIndex += 1;
        saveState();
        renderTrackingScreen();
        showToast(`Status updated: ${TRACKING_STAGES[order.stageIndex].title}`, "success");
      }
    });
    $("btn-simulate-reset").addEventListener("click", () => {
      const order = state.orders.find((o) => o.id === ui.trackingOrderId);
      if (!order) return;
      order.stageIndex = 0;
      saveState();
      renderTrackingScreen();
      showToast("Tracking simulation restarted.");
    });
    $("btn-call-rider").addEventListener("click", () => {
      showToast("Demo call simulated: Rohan K. is on the way!");
    });

    // My Orders bindings
    $("btn-orders-back").addEventListener("click", () => navigateTo("home"));
    $("btn-orders-explore").addEventListener("click", () => navigateTo("explore"));

    // Profile bindings
    $("btn-profile-back").addEventListener("click", () => navigateTo("home"));
    $("profile-edit-form").addEventListener("submit", handleProfileSave);
    $("btn-profile-add-address").addEventListener("click", () => {
      $("profile-new-address-form").classList.toggle("hidden");
    });
    $("btn-prof-cancel-addr").addEventListener("click", () => {
      $("profile-new-address-form").classList.add("hidden");
    });
    $("profile-new-address-form").addEventListener("submit", (e) => {
      e.preventDefault();
      handleAddAddress("prof-addr-label", "prof-addr-street", "prof-addr-city", "prof-addr-pincode", "profile-new-address-form", () => {
        renderProfileScreen();
      });
    });
    $("btn-profile-orders").addEventListener("click", () => navigateTo("orders"));

    const logoutHandler = () => {
      state.isAuthenticated = false;
      saveState();
      ui.history = [];
      showToast("Logged out of FOODIE.");
      navigateTo("auth", { pushHistory: false });
    };
    $("btn-logout").addEventListener("click", logoutHandler);
    $("btn-profile-logout").addEventListener("click", logoutHandler);
  }

  /* ------------------------------------------------------------------------
     10. HANDLERS & VALIDATION
  ------------------------------------------------------------------------ */
  function handleAuthSubmit(e) {
    e.preventDefault();
    clearAuthErrors();

    const isSignup = ui.authMode === "signup";
    const nameInput = $("auth-name");
    const emailInput = $("auth-email");
    const passInput = $("auth-password");

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passInput.value;

    let valid = true;
    if (isSignup && name.length < 2) {
      setFieldError(nameInput, $("auth-name-error"), "Please enter your full name (at least 2 characters).");
      valid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setFieldError(emailInput, $("auth-email-error"), "Please enter a valid email address.");
      valid = false;
    }

    if (password.length < 6) {
      setFieldError(passInput, $("auth-password-error"), "Password must be at least 6 characters.");
      valid = false;
    }

    if (!valid) {
      showToast("Please fix the highlighted form fields.", "error");
      return;
    }

    state.isAuthenticated = true;
    state.user.email = email;
    if (isSignup) {
      state.user.name = name;
    } else if (!state.user.name) {
      state.user.name = email.split("@")[0];
    }
    saveState();

    showToast(isSignup ? `Account created! Welcome, ${state.user.name}!` : `Welcome back, ${state.user.name}!`, "success");
    navigateTo("home", { pushHistory: false });
  }

  function toggleFavorite(restaurantId) {
    const idx = state.favorites.indexOf(restaurantId);
    const rest = getRestaurantById(restaurantId);
    if (idx >= 0) {
      state.favorites.splice(idx, 1);
      showToast(`Removed ${rest.name} from favorites.`);
    } else {
      state.favorites.push(restaurantId);
      showToast(`Saved ${rest.name} to favorites!`, "success");
    }
    saveState();
    renderScreen(ui.currentScreen);
  }

  function handleAddAddress(labelId, streetId, cityId, pincodeId, formId, onSuccess) {
    const label = $(labelId).value.trim();
    const street = $(streetId).value.trim();
    const city = $(cityId).value.trim();
    const pincode = $(pincodeId).value.trim();

    if (label.length < 2 || street.length < 5 || city.length < 2 || !/^\d{6}$/.test(pincode)) {
      showToast("Enter label, full street, city, and a 6-digit pincode.", "error");
      return;
    }

    const newAddr = {
      id: "addr-" + Date.now(),
      label,
      street,
      city,
      pincode
    };
    state.addresses.unshift(newAddr);
    state.selectedAddressId = newAddr.id;
    saveState();
    updateHeaderUserAndAddress();

    $(formId).reset();
    $(formId).classList.add("hidden");
    showToast(`Added "${label}" delivery address!`, "success");
    if (onSuccess) onSuccess();
  }

  function applyCouponCode(rawCode) {
    const code = (rawCode || "").trim().toUpperCase();
    const feedback = $("checkout-coupon-feedback");
    if (!code) {
      feedback.innerHTML = `<span class="text-error">Please enter a coupon code.</span>`;
      return;
    }

    const coupon = COUPONS[code];
    if (!coupon) {
      feedback.innerHTML = `<span class="text-error">Invalid code. Try FOODIE50, WELCOME100, or FREEDEL.</span>`;
      showToast("Invalid coupon code.", "error");
      return;
    }

    const subtotal = state.cart.reduce((sum, item) => {
      const d = getDishById(item.dishId);
      return sum + (d ? d.price * item.qty : 0);
    }, 0);

    if (subtotal < coupon.minOrder) {
      feedback.innerHTML = `<span class="text-error">Add ${formatINR(coupon.minOrder - subtotal)} more to use ${coupon.code}.</span>`;
      showToast(`Minimum order ₹${coupon.minOrder} required for ${coupon.code}.`, "error");
      return;
    }

    state.appliedCoupon = coupon.code;
    saveState();
    renderCheckoutScreen();
    showToast(`Coupon ${coupon.code} applied!`, "success");
  }

  function handleProceedToPayment() {
    const nameEl = $("checkout-name");
    const phoneEl = $("checkout-phone");
    const name = nameEl.value.trim();
    const phone = phoneEl.value.trim();
    const instructions = $("checkout-instructions").value.trim();

    setFieldError(nameEl, $("checkout-name-error"), "");
    setFieldError(phoneEl, $("checkout-phone-error"), "");
    $("checkout-address-error").textContent = "";

    let valid = true;
    if (!getSelectedAddress()) {
      $("checkout-address-error").textContent = "Please select or add a delivery address.";
      valid = false;
    }
    if (name.length < 2) {
      setFieldError(nameEl, $("checkout-name-error"), "Please enter recipient name.");
      valid = false;
    }
    if (!/^\d{10}$/.test(phone)) {
      setFieldError(phoneEl, $("checkout-phone-error"), "Enter a valid 10-digit mobile number.");
      valid = false;
    }

    if (!valid) {
      showToast("Please complete your delivery & contact details.", "error");
      return;
    }

    ui.checkoutContact = { name, phone, instructions };
    navigateTo("payment");
  }

  function handlePlaceDemoOrder() {
    if (state.cart.length === 0) {
      navigateTo("cart");
      return;
    }

    // Validate selected demo payment option
    setFieldError($("payment-upi-id"), $("payment-upi-error"), "");
    setFieldError($("payment-card-number"), $("payment-card-error"), "");

    if (ui.paymentMethod === "upi") {
      const upiVal = $("payment-upi-id").value.trim();
      if (!/^[\w.\-]+@[\w]+$/.test(upiVal)) {
        setFieldError($("payment-upi-id"), $("payment-upi-error"), "Enter a valid demo UPI handle (e.g. foodie.demo@okaxis).");
        showToast("Please enter a valid demo UPI ID.", "error");
        return;
      }
    } else if (ui.paymentMethod === "card") {
      const cardNum = $("payment-card-number").value.replace(/\s+/g, "");
      const expiry = $("payment-card-expiry").value.trim();
      const cvv = $("payment-card-cvv").value.trim();
      if (cardNum.length < 12 || !/^\d{2}\/\d{2}$/.test(expiry) || cvv.length < 3) {
        setFieldError($("payment-card-number"), $("payment-card-error"), "Use valid demo format (e.g. 4242 4242 4242 4242, 12/28, 000).");
        showToast("Check the demo card details format.", "error");
        return;
      }
    }

    const bill = calculateBill();
    const addr = getSelectedAddress();
    const orderItems = state.cart.map((item) => {
      const dish = getDishById(item.dishId);
      return {
        dishId: item.dishId,
        name: dish ? dish.name : "Dish",
        price: dish ? dish.price : 0,
        qty: item.qty,
        note: item.note,
        restaurantId: dish ? dish.restaurantId : "rest-1"
      };
    });

    const firstRest = getRestaurantById(orderItems[0]?.restaurantId);
    const extraRests = new Set(orderItems.map((i) => i.restaurantId)).size - 1;
    const restaurantName = extraRests > 0 ? `${firstRest.name} +${extraRests} more` : firstRest.name;

    const paymentLabels = {
      cod: "Cash on Delivery",
      upi: "UPI (Demo)",
      card: "Credit/Debit Card (Demo)"
    };

    const orderId = "FD-" + Math.floor(100000 + Math.random() * 900000);
    const now = new Date();
    const formattedDate = now.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }) + " · " + now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

    const newOrder = {
      id: orderId,
      date: formattedDate,
      restaurantName,
      items: orderItems,
      subtotal: bill.subtotal,
      deliveryFee: bill.deliveryFee,
      discount: bill.discount,
      total: bill.total,
      addressText: addr ? `${addr.label}: ${addr.street}, ${addr.city} - ${addr.pincode}` : "Campus Address",
      contactName: ui.checkoutContact.name || state.user.name,
      contactPhone: ui.checkoutContact.phone || state.user.phone,
      paymentMethodLabel: paymentLabels[ui.paymentMethod] || "Cash on Delivery",
      eta: firstRest.deliveryTime || "25–35 mins",
      stageIndex: 0
    };

    state.orders.unshift(newOrder);
    state.cart = [];
    state.appliedCoupon = null;
    saveState();

    ui.lastOrderId = orderId;
    ui.trackingOrderId = orderId;
    updateCartBadges();
    showToast(`Order #${orderId} placed successfully!`, "success");
    navigateTo("confirmation", { pushHistory: false });
  }

  function reorderPastOrder(orderId) {
    const order = state.orders.find((o) => o.id === orderId);
    if (!order) return;

    order.items.forEach((item) => {
      if (getDishById(item.dishId)) {
        const existing = state.cart.find((c) => c.dishId === item.dishId);
        if (existing) existing.qty = Math.min(20, existing.qty + item.qty);
        else state.cart.push({ dishId: item.dishId, qty: item.qty, note: item.note || "" });
      }
    });

    saveState();
    updateCartBadges();
    showToast(`Added items from #${order.id} to your cart!`, "success");
    navigateTo("cart");
  }

  function handleProfileSave(e) {
    e.preventDefault();
    const nameEl = $("profile-name-input");
    const emailEl = $("profile-email-input");
    const phoneEl = $("profile-phone-input");

    setFieldError(nameEl, $("profile-name-error"), "");
    setFieldError(emailEl, $("profile-email-error"), "");
    setFieldError(phoneEl, $("profile-phone-error"), "");

    const name = nameEl.value.trim();
    const email = emailEl.value.trim();
    const phone = phoneEl.value.trim();

    let valid = true;
    if (name.length < 2) {
      setFieldError(nameEl, $("profile-name-error"), "Name must be at least 2 characters.");
      valid = false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFieldError(emailEl, $("profile-email-error"), "Enter a valid email address.");
      valid = false;
    }
    if (!/^\d{10}$/.test(phone)) {
      setFieldError(phoneEl, $("profile-phone-error"), "Enter a valid 10-digit phone number.");
      valid = false;
    }

    if (!valid) {
      showToast("Please check your profile fields.", "error");
      return;
    }

    state.user = { name, email, phone };
    saveState();
    updateHeaderUserAndAddress();
    renderProfileScreen();
    showToast("Profile updated successfully!", "success");
  }

  /* ------------------------------------------------------------------------
     11. BOOTSTRAP APP
  ------------------------------------------------------------------------ */
  function init() {
    injectIcons(document);
    bindEvents();
    updateCartBadges();
    updateHeaderUserAndAddress();
    navigateTo("home", { pushHistory: false });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
