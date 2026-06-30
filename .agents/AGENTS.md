# Trinity Organics Project Rules

This document outlines structural, styling, and logic constraints for the Trinity Organics codebase.

## 1. Social Media Links Ordering & Icons
- **Icon Ordering**: In both the header (`Navbar.jsx`) and the footer (`Footer.jsx`), dynamic custom social media links added by the administrator MUST be positioned **directly beside the Instagram link** and **before the Facebook link**.
  - Layout Order: `Instagram` -> `[Custom Links...]` -> `Facebook`.
- **Icon Mapping**: Map popular brand names (e.g. WhatsApp, YouTube, X/Twitter, LinkedIn, Facebook, Instagram) case-insensitively to their custom inline SVGs. Custom platforms with unrecognized names should fall back to a general web/globe icon.

## 2. Google Maps Integration & Dynamic Sync
- **Interactive Embed Parsing**: Never embed standard Google Maps share URLs or location pin URLs directly in an `<iframe>` tag as they fail due to `X-Frame-Options`. Use a URL converter to convert standard URLs to embed URL format:
  - If a standard link or place name is provided, format it as: `https://maps.google.com/maps?q=<QUERY>&t=&z=15&ie=UTF8&iwloc=&output=embed`.
  - Extract the source attribute (`src="..."`) if the input contains an `<iframe>` tag.
- **Address Syncing**:
  - When the administrator pastes a Google Maps share link/embed in the settings panel, parse the location query or coordinates (e.g. `/place/Name+Here/` or `q=Name+Here`) to automatically extract the street address and populate the text address input field.
  - Ensure all footer and contact page address labels wrap dynamically in clickable links targeting the maps pin redirection URL.
- **Our Location Badge**: Include the "Our Location" map pin badge beside the logo in the header and footer when a store maps link is configured in settings.

## 3. Data Sanitization
- **Dynamic Settings Arrays**: Always sanitize dynamic inputs (like the `socialLinks` array) by filtering out entries with empty or whitespace-only platform names or target URLs before sending save requests to settings endpoints.
