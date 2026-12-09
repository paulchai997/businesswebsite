# Biashara — Business Website Template

A modern, fast, one-page website template for small businesses, with prices in KES, WhatsApp contact and M-Pesa built in.

It comes in eight editions, each sold separately:

| Edition | Demo | Extras |
|---|---|---|
| **Business** | Fictional IT and computer-repair company | Monthly/yearly plan pricing, skill bars |
| **Salon & Beauty** | Fictional hair, nails and spa lounge | Gallery, tabbed price list, bridal packages, appointment booking form |
| **Restaurant & Café** | Fictional Swahili seafood and grill restaurant | Signature dish cards, tabbed menu with dietary tags, events & catering, opening hours, table reservations |
| **Clinic & Medical** | Fictional family clinic with lab, dental and pharmacy | Emergency notice bar, doctors with availability, fee list, health-check packages, insurance chips, privacy-conscious appointment form |
| **Real Estate** | Fictional Nairobi property agency | Property search & filters, listing cards with beds/baths/size, clickable neighbourhoods, mortgage calculator |
| **Hotel & Lodge** | Fictional beach resort in Diani | Availability search, room cards with resident/non-resident rates, booking form with a nights and total estimate, experiences, packages |
| **School** | Fictional CBC day school in Nakuru | Programme cards, fee estimator with transport and sibling discount, admissions steps, term dates and events, admissions form |
| **Church** | Fictional community church in Eldoret | Live "next service" countdown, service times, sermon library with series and speaker filters, ministries, events, giving with copyable M-Pesa paybill |

Swap the text, colours and logo to fit any service business: clinic, law firm, cleaning company, barbershop or agency.

**By [Paul Chai](https://paulchai.co.ke)**

## Features

- Pure HTML, CSS and JavaScript: no frameworks or build step, and no jQuery or Bootstrap
- Fully responsive (phone, tablet, desktop)
- Light and dark mode: follows the visitor's device, with a toggle button
- Recolour the whole site by changing two colour values
- Contact form that works out of the box: it sends through WhatsApp, or by email once connected to Formspree (free)
- Floating WhatsApp button and click-to-call links
- Pricing table with a monthly/yearly toggle (Business)
- Photo gallery, tabbed price list and appointment booking with date and stylist (Salon)
- Dish cards, tabbed menu with dietary tags, live "open today" hours and table reservations (Restaurant)
- Emergency notice bar, doctor availability, insurance chips and an appointment form with consent (Clinic)
- Property search, buy/rent/location/type filters, listing cards and a mortgage calculator (Real Estate)
- Availability search, resident/non-resident rate switch and a booking form that estimates the stay (Hotel)
- Fee estimator, admissions steps, term dates and events, and a privacy-conscious admissions form (School)
- Next-service countdown, filterable sermons, and giving details with one-tap copy (Church)
- Sections: hero, stats, services, about (with skill bars), 3-step process, call-to-action band, pricing, team, testimonials, FAQ, contact, footer
- SEO ready: meta tags, social-sharing previews and Google `LocalBusiness` structured data
- Accessible: semantic HTML, keyboard friendly, skip link, respects "reduced motion"
- Scroll animations, animated counters, sticky header and back-to-top button
- Custom 404 page
- Original SVG graphics and icons, with no third-party image licences to worry about

## Files

```
index.html               The website: all content lives here
404.html                 "Page not found" page
assets/css/style.css     All styles (theme colours at the top)
assets/css/theme-salon.css       Salon colours and fonts (Salon edition)
assets/css/theme-restaurant.css  Restaurant colours and fonts (Restaurant edition)
assets/css/theme-clinic.css      Clinic colours and fonts (Clinic edition)
assets/css/theme-realestate.css  Real estate colours and fonts (Real Estate edition)
assets/css/theme-hotel.css       Hotel colours and fonts (Hotel edition)
assets/css/theme-school.css      School colours and fonts (School edition)
assets/css/theme-church.css      Church colours and fonts (Church edition)
assets/js/main.js        Menu, dark mode, animations, pricing toggle, form
assets/img/              Logo, favicon and illustrations (SVG)
docs/documentation.html  Step-by-step customisation guide. Start here
LICENSE.txt              Licence terms
```

In the source repository, the salon, restaurant, clinic, real estate, hotel, school and church pages live in `salon/`, `restaurant/`, `clinic/`, `realestate/`, `hotel/`, `school/` and `church/`. `scripts/package.sh` builds a separate ZIP for each edition. Each edition is licensed for one website (see `LICENSE.txt`).

## Quick start

1. Unzip and open `index.html` in your browser.
2. Read `docs/documentation.html` and follow the checklist.
3. Upload the folder to your host (cPanel, Netlify, Vercel, GitHub Pages and others all work).

## Support

Email or WhatsApp through [paulchai.co.ke](https://paulchai.co.ke).

## Credits

- Icons adapted from [Lucide](https://lucide.dev) (ISC Licence)
- Fonts: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) , [Playfair Display](https://fonts.google.com/specimen/Playfair+Display), [Lexend](https://fonts.google.com/specimen/Lexend), [Outfit](https://fonts.google.com/specimen/Outfit), [Fraunces](https://fonts.google.com/specimen/Fraunces), [Nunito](https://fonts.google.com/specimen/Nunito), [Lora](https://fonts.google.com/specimen/Lora) and [DM Serif Display](https://fonts.google.com/specimen/DM+Serif+Display) (SIL Open Font Licence)
