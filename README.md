# King's Car Wash — Website

A multi-page, mobile-friendly website for **King's Car Wash**, a premium mobile car detailing business in Modjadjiskloof (Ga-Kgapane), Limpopo, South Africa.

> *"Where Kings & Queens Get Treated Right"*

---

## Project Information

| | |
|---|---|
| **Developer** | Mokgadi Laura Selepe |
| **Client** | King's Car Wash (the business is owned by someone else; the developer built the website) |
| **Live site** | https://king-car-wash.netlify.app |

---

## Overview

King's Car Wash was founded in July 2025 as a one-person operation and has grown into a business employing four young men from the local community. The website presents the business, its services and prices, and lets customers send a booking request straight to the owner on WhatsApp.

The site is a **static website** (HTML, CSS and JavaScript only). It has no database or server code, so it is fast, cheap to host and easy to update.

## Goals

- Present King's Car Wash as a professional, premium brand (black, gold and cream colour scheme with the King's logo as a watermark on every page).
- Show clear services and pricing for each vehicle type.
- Make booking easy: customers fill in one form and send it on WhatsApp.
- Help customers find the business (map, address, phone, TikTok).
- Showcase the team's work in a photo gallery.
- Support the business's mission of creating jobs for local youth.

## Features

**Design**
- Elegant black, gold and cream design with Playfair Display headings and Roboto body text
- King's logo watermark on every page (strength set by `--watermark-opacity` in the CSS)
- Sticky navigation with a mobile hamburger menu
- Scroll animations (switched off automatically for people who prefer reduced motion)
- Floating "Chat on WhatsApp" button (bottom left)

**Pages & content**
- Home: hero banner, "Why choose us", recent work, customer reviews and a rotating "Latest Review"
- About: history, mission, vision, team and target audience
- Services: Royal Wednesdays offer, detail packages (one block per vehicle type), normal wash, extras, monthly maintenance plan, upholstery and carpet cleaning, searchable services, FAQ accordion and photo gallery
- Enquiry / booking form with validation
- Contact: call/WhatsApp, TikTok, address and opening hours, Google map and interactive Leaflet map with a "Get directions" button

**Booking form rules**
- Bookings accepted from **9am to 5pm**
- **Detail packages** can only be booked up to **4pm**
- Past dates and times that have already passed today are rejected
- The price estimate follows the vehicle type chosen
- On success, the visitor taps **Send on WhatsApp** to send a pre-filled message to the business

**Other**
- Gallery lightbox with keyboard and swipe support
- Live service search filter
- SEO: page titles, descriptions, canonical links, social-share tags and LocalBusiness structured data
- Accessibility: skip link, labelled form fields, keyboard focus styles, ARIA attributes
- Optional visitor and booking-request tracking with Google Analytics 4

## Sitemap

```
Home (index.html)
├── About (about.html)
├── Services (services.html)
│   ├── #royal-wednesdays
│   ├── #detail-packages
│   ├── #monthly-plan
│   ├── #upholstery
│   ├── #faq-accordion
│   └── #gallery
├── Book Now (enquiry.html)
└── Contact (contact.html)
```

## Folder Structure

```
website/
├── index.html
├── about.html
├── services.html
├── enquiry.html
├── contact.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── logo-transparent.png      (header and footer logo)
    ├── logo-watermark.png        (gold watermark)
    ├── logo.jpeg
    ├── king-car-wash-hero-banner.jpeg
    ├── exterior-car-wash.jpeg
    ├── engine_bay_wash.jpeg
    ├── car-interior-detailing.jpeg
    ├── car-interior2-detailing.jpeg
    └── gallery-XX.jpeg           (20 gallery photos)
```

## Technologies Used

- **HTML5** (semantic structure)
- **CSS3** (custom properties, Grid, Flexbox, media queries)
- **JavaScript (ES5/ES6)** (form validation, lightbox, accordion, search, rotator, maps)
- **Leaflet** with OpenStreetMap tiles (interactive map)
- **Google Maps embed** (standard map and directions link)
- **Google Fonts** (Playfair Display, Roboto)
- **Netlify** (hosting)

## How to Run Locally

No installation is needed and no GitHub account is required.

1. Keep all files and folders together exactly as shown above.
2. Open `index.html` in Chrome or Edge (double-click it, or right-click → **Open with**).
3. Optional: in VS Code, install the **Live Server** extension, then right-click `index.html` → **Open with Live Server**.

> If VS Code's built-in preview says the folder is not trusted, use your normal browser or trust the folder in VS Code.

## Configuration

All settings are at the top of `js/script.js` unless stated.

| Setting | Where | What it does |
|---|---|---|
| `WHATSAPP_NUMBER` | `js/script.js` | Number that receives bookings, in international format (`27754313701`) |
| `GA_MEASUREMENT_ID` | `js/script.js` | Google Analytics ID (`G-XXXXXXXXXX`). Leave empty to switch tracking off |
| `PRICES` | `js/script.js` (booking section) | Price estimates shown after booking. **Keep in step with `services.html`** |
| `LAST_BOOKING`, `LAST_DETAIL` | `js/script.js` | Latest booking times (17:00 and 16:00) |
| `--watermark-opacity` | `css/style.css` | How strong the logo watermark is |
| Colours and fonts | `css/style.css` (`:root`) | Change the whole look from one place |

**Updating prices:** edit the price text in `services.html` *and* the `PRICES` list in `js/script.js`.

## Tracking Visitors and Bookings (optional)

1. Create a free Google Analytics 4 property and web data stream for the site address.
2. Paste the Measurement ID into `GA_MEASUREMENT_ID` and publish again.
3. View results in Google Analytics (Realtime and Events).

| Event | Meaning |
|---|---|
| `booking_request` | Booking form completed |
| `booking_whatsapp_click` | "Send on WhatsApp" tapped after the form |
| `whatsapp_click` | Any other WhatsApp button tapped |
| `phone_click` | A phone number tapped |

Bookings are finished in WhatsApp, so these figures count **booking requests**, not confirmed bookings.

## Deployment (Netlify)

1. Log in to Netlify and open the project.
2. Upload the whole website folder (drag and drop), keeping the folder structure.
3. The site updates at the live address.
4. To remove the "Powered by Netlify" badge: **Project configuration → General → Powered by Netlify badge → off**.

## Known Issues & To-Do

- Confirm the correct street address: the site shows *2097, Ga-Kgapane-A, Modjadjiskloof, 0838*, but some posters say *Maningburg, near Kgapane High School*.
- Confirm the Royal Wednesdays R90 offer is still running and when.
- Blur number plates in gallery photos before publishing.
- Add the website address to the Google Business Profile listing (owner must claim or share access).
- Consider a custom domain and a short privacy note if Google Analytics is switched on.

## Changelog

| Version | Date | Changes |
|---|---|---|
| 2.4 | Dec 2026 | Booking time selector (9am–5pm; details until 4pm); Google Analytics hooks and event tracking; README added |
| 2.3 | Nov 2026 | Removed email options from the booking and contact pages; operating hours 9am–6pm added; About page image changed to the hero banner |
| 2.2 | Nov 2026 | Pricing rebuilt by vehicle type (hatchback, sedan, SUV / single / super cab, 7 seater / double cab); detail packages split into separate blocks; WhatsApp button moved to the left |
| 2.1 | Nov 2026 | Royal Wednesdays R90 offer, monthly maintenance plan and upholstery and carpet cleaning prices added; gallery expanded to 24 photos; map and directions corrected |
| 2.0 | Nov 2026 | Elegant redesign (same colours); logo watermark on every page; new header and footer; booking form sends a pre-filled WhatsApp message; fixed broken search filter, missing image paths and invalid HTML |
| 1.0 | 2025–2026 | Original five-page site (Home, About, Services, Enquiry, Contact) |

## References

Format: Harvard style. Please update the access dates before submitting.

- Agafonkin, V. (2023) *Leaflet: an open-source JavaScript library for mobile-friendly interactive maps*. Available at: https://leafletjs.com/ (Accessed: [add date]).
- Google (n.d.) *Google Analytics*. Available at: https://analytics.google.com/ (Accessed: [add date]).
- Google (n.d.) *Google Fonts*. Available at: https://fonts.google.com/ (Accessed: [add date]).
- Google (n.d.) *Google Maps*. Available at: https://www.google.com/maps (Accessed: [add date]).
- Netlify (n.d.) *Netlify Docs*. Available at: https://docs.netlify.com/ (Accessed: [add date]).
- OpenStreetMap contributors (n.d.) *OpenStreetMap*. Available at: https://www.openstreetmap.org/ (Accessed: [add date]).
- WhatsApp (n.d.) *About click to chat*. Available at: https://faq.whatsapp.com/ (Accessed: [add date]).

## Contact

- **Call / WhatsApp:** 075 431 3701
- **TikTok:** [@king.car.detailin](https://www.tiktok.com/@king.car.detailin)
- **Address:** 2097, Ga-Kgapane-A, Modjadjiskloof, 0838
- **Operating hours:** 9am – 6pm

&copy; 2026 King's Car Wash. All rights reserved.
