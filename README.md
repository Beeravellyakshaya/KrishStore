# KrishStore — Authentic Rajasthani Handicrafts E-Commerce Storefront

**KrishStore (Krish's Handicraft Store)** is a responsive e-commerce storefront designed to showcase traditional Rajasthani handicrafts from Jaipur, Rajasthan. Built with **HTML5**, **CSS3**, and **vanilla JavaScript**, the project combines heritage-inspired visual design with interactive quick-ordering, client-side validation, and live order total calculation.

---

## Live Preview & Sections
- **Home / Hero Section:** Full-viewport background banner with a translucent glassmorphism order form, app-store download badges, and quick navigation.
- **How It Works (Services):** 3-step visual workflow (*Browse the Collection → Place an Order → Checkout Online*) with hover animations and Boxicons integration.
- **Top Handicrafts Collection (Products):** Responsive card grid showcasing 6 curated products with images, INR pricing, and one-click **Order Now** actions.
- **About Us:** Brand story highlighting Krish's family handicraft workshop in Jaipur, paired with a direct WhatsApp contact button.
- **Customer Reviews:** Card-based testimonial section highlighting product quality, craftsmanship, and delivery experience.

---

## Product Catalog
| Product | Price (INR) | Category |
| :--- | :--- | :--- |
| Traditional Textile | ₹2,400 / piece | Apparel & Decor |
| Hand-painted Pottery | ₹400 / piece | Ceramic Art |
| Wooden Carving | ₹4,200 / piece | Home Decor |
| Rajasthani Jewellery | ₹800 / piece | Accessories |
| Handicraft Furniture | ₹18,400 / piece | Furniture |
| Rajasthani Crockery | ₹200 / piece | Kitchen & Dining |

---

## Key Features & JavaScript Interactivity
- **Interactive Product Quick-Select:** Clicking **Order Now** on any product card smoothly scrolls the user back to the `#home` section, automatically selects the matching item in the dropdown menu, and focuses the input.
- **Client-Side Form Validation:** Prevents page reload on submit, verifies valid product and quantity inputs, and checks that any entered phone number is a valid **10-digit number**.
- **Dynamic Total Price Calculation:** Uses a structured price lookup object (`PRODUCT_PRICES`) to compute `unitPrice × quantity`, formats the total in Indian Rupees (`en-IN`), and displays an instant order confirmation summary.
- **Responsive Navigation & Mobile Menu:** Includes a collapsible mobile menu toggle (`#menu-icon`) that automatically closes after a navigation link is selected.
- **Scroll-Reactive Header Shadow:** Dynamically deepens the `<header>` shadow on scroll for stronger visual separation.

---

## Tech Stack
- **Markup:** HTML5 (Semantic sections, accessible forms, viewport responsiveness)
- **Styling:** CSS3 (CSS Grid, Flexbox, Glassmorphism `backdrop-filter`, Google Fonts `Poppins`, Boxicons)
- **Interactivity:** Vanilla JavaScript (DOM Manipulation, Event Listeners, Regex Validation, Smooth Scrolling)

---

## Project Structure
```text
KrishStore-Handicrafts/
├── img/
│   ├── logo.png           # Store logo
│   ├── KrishStore.webp    # Hero backdrop image
│   ├── krish.webp         # Founder portrait (About section)
│   ├── AppStore.png       # App Store badge
│   ├── PlayStore.png      # Google Play badge
│   └── 1.webp - 6.webp    # Product catalog images
├── project.html           # Main storefront markup
├── Project.css            # Layout, styling, and responsive rules
├── project.js             # Quick-select, validation, and dynamic totals
└── README.md              # Project documentation
```

---

## How to Run Locally
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/KrishStore-Handicrafts.git
   ```
2. **Navigate to the project folder:**
   ```bash
   cd KrishStore-Handicrafts
   ```
3. **Open in your browser:**
   Double-click `project.html`, or run `start project.html` in PowerShell / Terminal.

---

## Future Enhancements
- Persistent shopping cart powered by `localStorage`
- Category filtering and live search bar for products
- Backend integration (FastAPI / Node.js) with real order storage
- Payment gateway integration (UPI / Razorpay)

---
## How to Run Locally
1. **Clone the repository:**
   ```bash
   git clone [https://github.com/](https://github.com/)<your-username>/KrishStore-Handicrafts.git
   ```
2. **Navigate to the project folder:**
   ```bash
   cd KrishStore-Handicrafts
   ```
3. **Open in your browser (PowerShell):**
   ```powershell
   start project.html
   ```
   *(Or run a local server with Python:)*
   ```bash
   python -m http.server 8000
   ```
   Then visit `http://localhost:8000/project.html`.
