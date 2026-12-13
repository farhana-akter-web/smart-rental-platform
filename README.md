# Rentora – Smart Rental Platform

Ultra-modern, premium rental website for Bangladesh, built with **HTML5, CSS3, Bootstrap 5, Vanilla JavaScript and Font Awesome** — no WordPress, no PHP.

## How to run
Unzip, open the `rentora-website` folder and open **`index.html`** in any browser.
An internet connection is needed for Bootstrap, Font Awesome, Google Fonts and photos (Unsplash CDN).

## Pages (11)
| Page | File |
|---|---|
| Home | `index.html` |
| About Us | `about.html` |
| All Rentals | `rentals.html` |
| Property Details | `property-details.html?id=1` |
| Car Rentals | `car-rentals.html` |
| Bike Rentals | `bike-rentals.html` |
| Blog | `blog.html` |
| Contact Us | `contact.html` |
| Login | `login.html` |
| Register | `register.html` |
| My Favorites (bonus) | `favorites.html` |

## Features
- Sticky glassmorphism navbar, full-width hero with smart search bar
- Live search, category pills, location filter, price-range slider, sorting
- 31 sample listings: apartments, houses, offices, commercial, cars, bikes
- Cities: Dhaka, Rangpur, Rajshahi, Chittagong, Khulna, Sylhet
- Prices in Bangladeshi Taka (৳ BDT), per month for property, per day for vehicles
- Image gallery with slider + thumbnails on the details page
- Booking request form with cost breakdown and BD mobile validation (01XXXXXXXXX)
- Favorite / wishlist saved in the browser (localStorage), with header badge
- Testimonials, blog articles with reader modal, newsletter, contact form
- Login / registration demo (stored only in the browser), mobile bottom navigation
- Fully responsive: mobile, tablet and desktop

## Code structure
```
rentora-website/
├── index.html  about.html  rentals.html  property-details.html
├── car-rentals.html  bike-rentals.html  blog.html  contact.html
├── login.html  register.html  favorites.html
├── css/style.css      ← all custom styles (Dark Navy / White / Electric Blue)
└── js/
    ├── data.js        ← listings, locations, testimonials, blog posts
    └── app.js         ← header/footer, cards, filters, gallery, booking, auth
```

## Customising
- **Listings, prices, photos:** edit `js/data.js` (the `LISTINGS` array).
- **Colours:** change the CSS variables at the top of `css/style.css`.
- **Contact details:** search for `Gulshan-1` / `hello@rentora.com.bd` in `js/app.js` and `contact.html`.

> Note: listings, prices, reviews and contact details are realistic **sample data**.
> Login, booking and newsletter are front-end demos — connect a backend + payment
> gateway (e.g. bKash / Nagad) before taking real bookings.
