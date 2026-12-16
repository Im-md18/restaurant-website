# FireFly Restaurant Website

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![PWA](https://img.shields.io/badge/PWA-5A0FC8?style=flat-square&logo=pwa&logoColor=white)

## Overview

A responsive, multi-page restaurant website for FireFly Restaurant in Grimstad, Norway. The project provides a digital menu, food ordering, table reservation requests, weekly offers and contact information through a Norwegian-language interface.

Built with HTML, CSS and vanilla JavaScript, the website combines interactive features, a consistent visual design and Progressive Web App (PWA) functionality without a frontend framework or a dedicated backend in this repository.

## Features

- **Responsive design:** layouts adapted to desktop, tablet and mobile screens.
- **Digital menu:** food and drink categories, photo galleries and an interactive image lightbox.
- **Food ordering:** category-based product selection, quantity controls, shopping cart and automatic price calculation.
- **Table reservations:** forms for contact details, reservation date, time and guest information.
- **Offers:** weekly promotions, drink deals and countdown functionality.
- **Contact:** contact form, opening hours and embedded Google Maps.
- **Light and dark themes:** user preference saved in local storage.
- **Shopping cart persistence:** cart data stored in session storage across page navigation.
- **Interactive visuals:** canvas-based particle effects, animations and scroll-triggered reveals.
- **PWA support:** web app manifest, service worker and caching for previously available content.
- **Form validation:** client-side input checks and submission through Formspree.

## Technologies

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and semantic markup |
| CSS3 | Layout, responsive design, themes and animations |
| Vanilla JavaScript | Cart, forms, navigation and interactive UI |
| Canvas API | Interactive visual effects |
| Web Storage API | Theme preferences and session-based cart state |
| Service Worker / Cache API | Asset caching and offline navigation fallback |
| Web App Manifest | PWA metadata and standalone display configuration |
| Formspree | External form submission service |
| Google Maps / Google Fonts | Location display and typography |

## Project Structure

```text
restaurant-website/
├── index.html          # Home page
├── menu.html           # Menu and food gallery
├── booking.html        # Food ordering and table reservation forms
├── tilbud.html         # Offers and promotions
├── about.html          # Restaurant information
├── contact.html        # Contact form and location
├── thanks.html         # Thank-you page
├── styles.css          # Shared styling and responsive layouts
├── script.js           # Shared interactive functionality
├── foodanimation.js    # Canvas-based visual effects
├── manifest.json       # PWA configuration
├── sw.js               # Service worker and caching
├── images/             # Image assets
└── README.md           # Project documentation
```

## Getting Started

### Prerequisites

- A modern web browser
- Git (for cloning the repository)
- Python 3 or another local static web server

### Run locally

Clone the repository:

```bash
git clone https://github.com/Im-md18/restaurant-website.git
cd restaurant-website
```

Start a local web server from the project root:

```bash
python -m http.server 8000
```

On Windows, `py -m http.server 8000` is also an option. Open [http://localhost:8000](http://localhost:8000) in your browser. No npm installation or build step is required. You can also use the Live Server extension in Visual Studio Code.

## How It Works

Visitors can explore the menu and offers, add food to their cart, adjust quantities and review the total before filling out an order request. They can also use a separate form to request a table reservation or send a general inquiry.

JavaScript manages the interactive interface and stores cart data in the current browser tab's session. Formspree handles form submissions externally. The service worker caches selected local resources and provides a fallback for offline navigation when cached content is available.

## Deployment and Limitations

- The project can be hosted on a static web host. The current manifest, service worker registration and cache configuration use root-relative paths. If deploying under a subdirectory (such as a GitHub Pages project URL), adjust these paths and the manifest start URL accordingly.
- Service workers require HTTPS in production or a localhost development environment.
- Form submissions require an internet connection and an appropriately configured Formspree endpoint. Replace the existing endpoint with your own before testing or deploying a separate copy; avoid sending test requests to the live restaurant.
- Food orders and reservations are requests, not automatically confirmed transactions. This repository does not include online payment processing, a database, an inventory system or real-time table availability.
- Cached pages may be accessible offline, but external services and uncached content may not work offline.

## Future Improvements

- Backend integration for managing orders and reservations.
- Administrative dashboard for menu items, prices and offers.
- Real-time table availability and order status tracking.
- Online payment integration.
- Automated tests for cart calculations, forms and accessibility.

## Author

**Ibrahim** — [GitHub: Im-md18](https://github.com/Im-md18)
