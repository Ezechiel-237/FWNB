/*
 * ============================================================================
 * FRIENDS WITHOUT BORDERS CAMEROON (FWBC) — Main JavaScript File
 * ============================================================================
 * Purpose:
 *   Provides interactive features across the entire website:
 *   1. Mobile navigation drawer toggle
 *   2. Automatic active navigation link highlighting
 *   3. Dynamic population of WhatsApp, Email, LinkedIn & Facebook from config.js
 *   4. Photo category filtering on the Our Work page
 *   5. Fullscreen Lightbox image preview on click
 *   6. Volunteer & Contact form validation + WhatsApp send shortcut
 * ============================================================================
 */

/**
 * Toggles the mobile hamburger menu open/closed on small screens.
 * Also closes the menu when a link is clicked or the Escape key is pressed.
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("nav-toggle");
  const navMenu = document.getElementById("nav-menu");

  // Stop safely if the current page doesn't have the navbar elements
  if (!toggleBtn || !navMenu) return;

  // Toggle menu visibility when the hamburger icon is clicked
  toggleBtn.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("open");
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
  });

  // Close mobile menu automatically after clicking any navigation link
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Close menu with Escape key for better keyboard accessibility
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      toggleBtn.setAttribute("aria-expanded", "false");
    }
  });
}

/**
 * Highlights the current page's link in the navigation bar by comparing
 * the browser URL filename against each link's href attribute.
 */
function highlightActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-menu .nav-link");

  navLinks.forEach((link) => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

/**
 * Connects HTML elements marked with `data-config="..."` to the values in
 * `FWBC_CONFIG` (from js/config.js).
 * If a social/email link is still a placeholder, clicking it shows a helpful
 * reminder to update `js/config.js` instead of opening a broken link.
 */
function applySiteConfigLinks() {
  // Make sure FWBC_CONFIG exists before reading it
  if (typeof FWBC_CONFIG === "undefined") return;

  // Update copyright year automatically in the footer
  document.querySelectorAll('[data-config="year"]').forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  // Helper to configure social / email placeholder-aware links
  const configureExternalLink = (selector, url, isEmail = false) => {
    document.querySelectorAll(selector).forEach((el) => {
      const isPlaceholder = url.includes("REPLACE-WITH-YOUR");

      if (isEmail) {
        el.setAttribute("href", `mailto:${url}`);
        // Show the text address if the element asks for display text
        if (el.dataset.showValue === "true") {
          el.textContent = isPlaceholder ? "Add organization email in js/config.js" : url;
        }
      } else {
        el.setAttribute("href", url);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      }

      // Warn gently if the placeholder has not been replaced yet
      if (isPlaceholder) {
        el.addEventListener("click", (event) => {
          event.preventDefault();
          alert(
            "Placeholder Link: Open js/config.js and replace the placeholder with your official organization link."
          );
        });
      }
    });
  };

  configureExternalLink('[data-config="linkedin"]', FWBC_CONFIG.linkedinUrl);
  configureExternalLink('[data-config="facebook"]', FWBC_CONFIG.facebookUrl);
  configureExternalLink('[data-config="email"]', FWBC_CONFIG.email, true);

  // Render clickable WhatsApp buttons wherever `[data-config="whatsapp-list"]` appears
  document.querySelectorAll('[data-config="whatsapp-list"]').forEach((container) => {
    container.innerHTML = "";
    FWBC_CONFIG.whatsappNumbers.forEach((item) => {
      const anchor = document.createElement("a");
      anchor.className = "btn btn--green";
      anchor.href = `https://wa.me/${item.number}?text=${encodeURIComponent(
        "Hello Friends Without Borders Cameroon (FWBC), I would like to connect with you."
      )}`;
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";
      anchor.textContent = `WhatsApp: ${item.display}`;
      container.appendChild(anchor);
    });
  });
}

/**
 * Filters gallery cards on the Our Work page when the user clicks
 * category buttons (All, Sanitation, Outreach, Team).
 */
function initGalleryFilters() {
  const filterButtons = document.querySelectorAll(".filter-btn");
  const galleryCards = document.querySelectorAll(".gallery-card[data-category]");

  if (!filterButtons.length || !galleryCards.length) return;

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active state on filter buttons
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const selectedCategory = btn.dataset.filter;

      // Show matching cards and hide non-matching ones
      galleryCards.forEach((card) => {
        const matches = selectedCategory === "all" || card.dataset.category === selectedCategory;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });
}

/**
 * Enables a fullscreen Lightbox modal whenever a user clicks on any
 * `.gallery-card` or element with `[data-lightbox-src]`.
 */
function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeBtn = document.getElementById("lightbox-close");

  if (!lightbox || !lightboxImg || !lightboxCaption || !closeBtn) return;

  // Helper function to open the modal with the clicked photo and caption
  const openLightbox = (src, alt, caption) => {
    lightboxImg.src = src;
    lightboxImg.alt = alt || "FWBC Activity Photo";
    lightboxCaption.textContent = caption || alt || "";
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
  };

  // Helper function to close the modal cleanly
  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImg.src = "";
  };

  // Attach click listener to every photo card
  document.querySelectorAll(".gallery-card").forEach((card) => {
    card.addEventListener("click", () => {
      const img = card.querySelector("img");
      const title = card.querySelector(".gallery-card__title");
      if (!img) return;
      openLightbox(img.src, img.alt, title ? title.textContent : img.alt);
    });
  });

  closeBtn.addEventListener("click", closeLightbox);

  // Close when clicking the dark backdrop outside the image dialog
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });

  // Close when pressing the Escape key
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
}

/**
 * Validates and handles the Volunteer Registration Form on volunteer.html.
 * Generates a formatted WhatsApp message link so volunteers can send their
 * application straight to FWBC coordinators without needing a backend server.
 */
function initVolunteerForm() {
  const form = document.getElementById("volunteer-form");
  const feedback = document.getElementById("volunteer-feedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("vol-name").value.trim();
    const phone = document.getElementById("vol-phone").value.trim();
    const pillar = document.getElementById("vol-pillar").value;
    const message = document.getElementById("vol-message").value.trim();

    // Basic validation to ensure required details are provided
    if (!fullName || !phone) {
      feedback.className = "form-feedback form-feedback--error show";
      feedback.textContent = "Please enter both your full name and phone/WhatsApp number.";
      return;
    }

    // Build a pre-filled WhatsApp message using the first FWBC coordinator number
    const primaryNumber =
      typeof FWBC_CONFIG !== "undefined" && FWBC_CONFIG.whatsappNumbers.length > 0
        ? FWBC_CONFIG.whatsappNumbers[0].number
        : "237640050449";

    const whatsappText =
      `Hello FWBC! My name is ${fullName}. I want to volunteer.\n` +
      `Phone: ${phone}\n` +
      `Preferred Pillar: ${pillar}\n` +
      `Note: ${message || "Ready to serve the community!"}`;

    const waUrl = `https://wa.me/${primaryNumber}?text=${encodeURIComponent(whatsappText)}`;

    feedback.className = "form-feedback form-feedback--success show";
    feedback.innerHTML =
      `Thank you, <strong>${fullName}</strong>! Your volunteer details are ready. ` +
      `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; font-weight:800;">Click here to send directly on WhatsApp</a>.`;

    form.reset();
  });
}

/**
 * Validates and handles the Contact Form on contact.html.
 * Allows visitors to confirm their inquiry and send it straight to WhatsApp.
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");

  if (!form || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const subject = document.getElementById("contact-subject").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !message) {
      feedback.className = "form-feedback form-feedback--error show";
      feedback.textContent = "Please fill in your name and your message before sending.";
      return;
    }

    const primaryNumber =
      typeof FWBC_CONFIG !== "undefined" && FWBC_CONFIG.whatsappNumbers.length > 0
        ? FWBC_CONFIG.whatsappNumbers[0].number
        : "237640050449";

    const whatsappText =
      `Hello FWBC! Message from ${name} (${email || "No email provided"}).\n` +
      `Subject: ${subject || "General Inquiry"}\n` +
      `Message: ${message}`;

    const waUrl = `https://wa.me/${primaryNumber}?text=${encodeURIComponent(whatsappText)}`;

    feedback.className = "form-feedback form-feedback--success show";
    feedback.innerHTML =
      `Thank you, <strong>${name}</strong>! Your message is ready. ` +
      `<a href="${waUrl}" target="_blank" rel="noopener noreferrer" style="text-decoration:underline; font-weight:800;">Click here to send it via WhatsApp</a>.`;

    form.reset();
  });
}

/**
 * Runs once the HTML page finishes loading, initializing all interactive
 * features safely across whichever page the visitor is viewing.
 */
document.addEventListener("DOMContentLoaded", () => {
  initMobileMenu();
  highlightActiveNavLink();
  applySiteConfigLinks();
  initGalleryFilters();
  initLightbox();
  initVolunteerForm();
  initContactForm();
});
