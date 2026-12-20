# Friends Without Borders Cameroon (FWBC) — Website Guide

Welcome! This project is the official website for **Friends Without Borders Cameroon (FWBC)**, built with clean **HTML5**, **CSS3**, and **Vanilla JavaScript**.

It was intentionally designed without complicated frameworks or build tools so that a **junior developer** can easily read, understand, modify, and host it online.

---

## 1. Project Folder Structure

```text
friends-without-borders/
├── index.html              # Home page (Hero, 4 Pillars, Vision/Mission/Values, Work Preview)
├── work.html               # Full gallery of community work with category filters & zoom lightbox
├── volunteer.html          # Call for Volunteers page (poster, open recruitment info, signup form)
├── contact.html            # Contact page (WhatsApp, Email, LinkedIn, Facebook, Location, form)
├── README.md               # This developer guide
├── css/
│   └── style.css           # All colors, layout grids, cards, buttons, & mobile responsiveness
├── js/
│   ├── config.js           # Central file for Email, WhatsApp, LinkedIn & Facebook links
│   └── main.js             # Interactive JavaScript (mobile menu, filters, lightbox, forms)
└── assets/
    └── images/             # All 9 organization photos and logo
        ├── logo.jpeg
        ├── call-for-volunteers-poster.jpeg
        ├── team-banner.jpeg
        ├── team-cleanup-group.jpeg
        ├── cleanup-drainage.jpeg
        ├── cleanup-street-puddle.jpeg
        ├── cleanup-neighborhood.jpeg
        ├── outreach-hardware-shop.jpeg
        └── outreach-salon.jpeg
```

---

## 2. How Each File Works

### HTML Pages (`*.html`)
Every `.html` file shares the same **Header** (`<header class="site-header">`) and **Footer** (`<footer class="site-footer">`). Every section inside the HTML files has comments (`<!-- ... -->`) explaining what that section does.

- **`index.html`**: Main landing page showing your logo, team banner, **Our 4 Pillars**, **Vision / Mission / Core Values**, and 3 featured activity photos.
- **`work.html`**: Displays all 7 field photos with filter buttons (`All Activities`, `Sanitation Drives`, `Community Outreach`, `Volunteer Team`) and a click-to-zoom lightbox viewer.
- **`volunteer.html`**: Displays the official **Call for Volunteers** poster as an open, ongoing recruitment drive, lists volunteer roles, and provides a volunteer signup form that sends directly to WhatsApp.
- **`contact.html`**: Displays the 3 official WhatsApp coordinator numbers, `fwnborg@gmail.com`, LinkedIn & Facebook buttons, CIBEC Douala location, and a contact message form.

### Stylesheet (`css/style.css`)
- **CSS Variables (`:root`)** at the top of `css/style.css` store your brand colors:
  - `--color-primary: #0b3b8c` (Deep Blue)
  - `--color-green: #138a36` (Volunteer Green)
  - `--color-red: #d62828` (Action Red)
  - `--color-gold: #f4b400` (Warm Gold)
- **Media Queries (`@media`)** at the bottom of `css/style.css` automatically adjust multi-column grids to single-column layouts on phones (`max-width: 720px`) and show the mobile hamburger menu.

### Configuration (`js/config.js`)
This is the **easiest file to edit**. It holds your organization's links in one JavaScript object (`FWBC_CONFIG`). Both `contact.html`, `volunteer.html`, and the footer of every page read from this file automatically.

### Interactive Logic (`js/main.js`)
Contains clearly commented functions:
1. `initMobileMenu()` — Opens and closes the mobile hamburger menu.
2. `highlightActiveNavLink()` — Highlights the current page in the navigation bar.
3. `applySiteConfigLinks()` — Reads `FWBC_CONFIG` and updates WhatsApp, Email, LinkedIn, Facebook, and footer year across all pages.
4. `initGalleryFilters()` — Shows/hides photos on `work.html` when filter buttons are clicked.
5. `initLightbox()` — Opens a fullscreen modal when any gallery photo is clicked.
6. `initVolunteerForm()` — Validates `volunteer.html` form fields and creates a ready-to-send WhatsApp link.
7. `initContactForm()` — Validates `contact.html` form fields and creates a ready-to-send WhatsApp link.

---

## 3. Common Edits (Step-by-Step)

### A. Add Your Real LinkedIn & Facebook URLs
1. Open `js/config.js`.
2. Find these two lines:
   ```js
   linkedinUrl: "https://www.linkedin.com/company/REPLACE-WITH-YOUR-LINKEDIN",
   facebookUrl: "https://www.facebook.com/REPLACE-WITH-YOUR-FACEBOOK"
   ```
3. Replace the placeholder URLs with your real page links and save the file. Every LinkedIn and Facebook button on the website will update automatically!

### B. Update Email or WhatsApp Numbers
1. Open `js/config.js`.
2. Update `email: "fwnborg@gmail.com"` or edit/add entries in `whatsappNumbers`.
   - Keep `number` as digits only with country code (e.g., `"237640050449"` for `+237 6 40 05 04 49`).

### C. Add a New Photo to "Our Work" (`work.html`)
1. Copy your new `.jpeg` or `.png` photo into `assets/images/` (use lowercase letters and hyphens, like `tree-planting.jpeg`).
2. Open `work.html` and copy one `<article class="gallery-card" ...>` block inside `<div class="grid-3">`.
3. Update `data-category` (`sanitation`, `outreach`, or `team`), the `src="assets/images/..."` image path, `alt` text, title, and description.

### D. Change Brand Colors
1. Open `css/style.css`.
2. Change the hex color codes inside `:root { ... }` at the top of the file.

---

## 4. How to Preview the Website Locally

- **Quickest way:** Double-click `index.html` to open it in Chrome, Edge, or Firefox.
- **Recommended way (VS Code):** Install the **Live Server** extension in VS Code, right-click `index.html`, and choose **Open with Live Server**.
- **Using Python (Terminal):** Run this command inside the project folder and visit `http://localhost:8000`:
  ```bash
  python -m http.server 8000
  ```

---

## 5. How to Host the Website Online (Free Options)

Because this site uses pure HTML, CSS, and JavaScript, it can be hosted for free in under 2 minutes:

### Option 1: Netlify Drop (Fastest — No Git Required)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop).
2. Drag and drop the entire `friends-without-borders` folder onto the page.
3. Netlify will immediately give you a live HTTPS link (which you can customize or connect to a domain like `friendswithoutborderscm.org`).

### Option 2: GitHub Pages
1. Create a free GitHub repository and upload all files inside `friends-without-borders/`.
2. Go to **Settings -> Pages** in your repository.
3. Under **Source**, choose `Deploy from a branch`, select `main` and `/ (root)`, then click **Save**.

### Option 3: Vercel
1. Upload the folder to GitHub (or install Vercel CLI).
2. Import the repository at [https://vercel.com](https://vercel.com) and click **Deploy**.
