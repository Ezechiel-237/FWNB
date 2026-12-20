/*
 * ============================================================================
 * FRIENDS WITHOUT BORDERS CAMEROON (FWBC) — Site Configuration
 * ============================================================================
 * Purpose:
 *   This file stores the organization's contact details and social media
 *   links in ONE easy-to-edit place. As a junior developer, whenever you want
 *   to update LinkedIn, Facebook, Email, or WhatsApp numbers, edit only the
 *   values below and the website will update automatically.
 * ============================================================================
 */

// Central object holding all editable organization links and contact details.
// Replace the placeholder values ("REPLACE_WITH_...") with your real links.
const FWBC_CONFIG = {
  // Full official name matching the logo and Call for Volunteers poster
  organizationName: "Friends Without Borders Cameroon",
  shortName: "FWBC",
  location: "CIBEC, Douala, Cameroon",

  // Official WhatsApp numbers taken from the Call for Volunteers poster
  // Format: "display" is shown on screen; "number" is digits only for wa.me links
  whatsappNumbers: [
    { label: "Coordinator Line 1", display: "+237 6 40 05 04 49", number: "237640050449" },
    { label: "Coordinator Line 2", display: "+237 6 92 05 49 93", number: "237692054993" },
    { label: "Coordinator Line 3", display: "+237 6 78 90 94 83", number: "237678909483" }
  ],

  // Official organization email address
  email: "fwnborg@gmail.com",

  // TODO: Replace with your real LinkedIn organization page URL
  linkedinUrl: "https://www.linkedin.com/company/REPLACE-WITH-YOUR-LINKEDIN",

  // TODO: Replace with your real Facebook page URL
  facebookUrl: "https://www.facebook.com/REPLACE-WITH-YOUR-FACEBOOK"
};
