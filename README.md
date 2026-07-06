# Veloce Car Rental Website

A modern, responsive, and highly interactive premium Car Rental Web Application built with semantic HTML5, custom vanilla CSS styling, and client-side JavaScript. This application simulates a premium, real-world vehicle leasing platform with fluid transitions, dark/light theme options, interactive filters, comparisons, and booking calculations.

## 🚀 Live Demo & Features

### 🚗 Home Page
- **Loader Animation**: Premium fade-out intro loader screen.
- **Glassmorphism Header**: Sticky navbar with responsive mobile toggle menu, and active link indicator highlights.
- **Hero Section**: Sleek gradient accents featuring statistics (150+ fleet, 50k+ customers) and a floating car graphic.
- **Quick Search Form**: Dynamic dropdown selectors that preserve search filters and redirect the user directly to listings.
- **Featured Fleet**: Top rated vehicles rendered dynamically based on customer review scores.
- **Customer Reviews**: Auto-scrolling testimonial slider with customer profile avatars.

### 🔍 Search & Advanced Filtering (`pages/cars.html`)
- **Interactive Sidebar**: Live queries without page refreshes.
  - Search via text matching (brand or name).
  - Filter by category tag (SUV, Sedan, Hatchback, Luxury, Sports, Electric).
  - Filter by manufacturer brand, fuel/power system, transmission mode, seating count, rating scores, and availability.
- **Favorites System**: Bookmark vehicles using browser **Local Storage** to save them across sessions. Toggle the "Saved Favorites" button to display bookmarked cars instantly.
- **Comparison Drawer**: Select up to 3 cars to view in a side-by-side technical evaluation matrix comparing prices, seats, fuel type, transmission, mileage, and features.

### 📅 Booking & Live Calculator (`pages/booking.html`)
- **Draft Pre-population**: Clicking "Rent" on any page dynamically caches the vehicle selection and pre-populates the checkout form.
- **Live pricing breakdown**:
  - Automatically calculates elapsed duration between dates.
  - Generates subtotals, applies an 8% tax surcharge, and handles collision damage waivers.
  - Validates promo discount codes (e.g. `WEEKEND20`, `WELCOME10`, `STUDENT15`, `CORP25`) with instant mathematical updates.
- **Interactive Validation**: Restricts selecting past dates, validates return dates relative to pickups, and checks input phone/email patterns.
- **Booking Invoice popup**: Emits a mock confirmation modal outlining booking references (`BK-XXXXXX`), customer name, timing, and selection summary.

### 🎁 Supplemental Subpages
- **Offers (`pages/offers.html`)**: Deals layout equipped with simple "Copy Coupon Code" actions hooked to toast alerts.
- **About (`pages/about.html`)**: Corporate stories, milestone statistics, and an interactive branch office selector that updates a Google Maps iframe container dynamically.
- **Contact (`pages/contact.html`)**: Support lines, central maps view, and contact submission validation.
- **FAQ (`pages/faq.html`)**: Accordion questions and details on policy details with a live search bar.

---

## 📁 Folder Structure

```text
Car-Rental-Website/
│
├── index.html
├── style.css
├── script.js
│
├── assets/
│   ├── images/
│   │   ├── cars/         # (tesla-model-s.svg, jeep-wrangler.svg, etc.)
│   │   ├── banners/      # (placeholder folder)
│   │   └── customers/    # (customer-1.svg, customer-2.svg, etc.)
│   └── videos/           # (placeholder folder)
│
├── pages/
│   ├── cars.html
│   ├── booking.html
│   ├── offers.html
│   ├── about.html
│   ├── contact.html
│   └── faq.html
│
└── README.md
```

---

## 🛠️ Technology Stack & Skills Covered

- **HTML5 Semantic Elements**: `header`, `nav`, `aside`, `main`, `section`, `footer`.
- **CSS3 Layouts**: CSS Grid for dashboard layouts and cards, Flexbox for alignment, Custom CSS Scrollbars.
- **Responsive Media Queries**: Breakpoints at 1024px, 991px, and 600px ensuring pixel-perfect layout shifts on smartphones, tablets, and wide monitors.
- **Theme Transitions**: Seamless transitions between Light and Dark mode using custom CSS variables toggled on the root `<html>` attribute (`data-theme="dark"`).
- **CSS Variables & Animations**: Custom variables for shadows, borders, radii, fonts, and transitions. Micro-interactions: `fadeIn` scroll reveals, floating effects, checkmark success scales, and card-tilting highlights.
- **JavaScript ES6+**: Custom storage wrappers, date calculation algorithms, modal overlays, event bindings, class toggling, and asynchronous clipboard copy triggers.
- **Local Storage API**: Remembers favorites list, dark/light theme choices, and draft selections across reloads.
- **CDN Integrations**: FontAwesome 6 for vector icons.

---

## 🚦 How to Launch Locally

1. Clone or download this project repository folder onto your local system.
2. Open `index.html` directly in any web browser (Chrome, Edge, Firefox, Safari) or run it using a local developer server (e.g. VS Code Live Server).
3. Switch themes using the moon/sun icon in the header to view high-fidelity light/dark modes.
