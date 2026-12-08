# Dermis Aesthetics Website

Professional static website for Dermis Aesthetics, built with organized HTML, CSS and JavaScript.

## Pages

- `index.html` - Home
- `about.html` - About
- `treatments.html` - Treatments
- `qa.html` - Q&A / FAQ
- `contact.html` - Contact with Google Map embed

## Project Structure

```text
.
├── index.html
├── about.html
├── treatments.html
├── qa.html
├── contact.html
├── logo.png
└── assets
    ├── css
    │   └── styles.css
    └── js
        ├── site-data.js
        └── app.js
```

## Where To Edit

Most clinic content is centralized in:

```text
assets/js/site-data.js
```

The header logo is served from:

```text
logo.png
```

Use a transparent or tightly cropped logo file here so the navbar logo stays sharp and visible.

Update these placeholders before publishing:

- `https://example.com` in `index.html`
- `mapEmbed` in `assets/js/site-data.js` if you have the exact Google Business Profile map link

## Local SEO Checklist

Use the exact same clinic name, address and phone number on:

- Google Business Profile
- Justdial
- Practo
- Sulekha
- IndiaMART
- Facebook
- Instagram
- Bing Places

Consistency improves local search trust.

## Building search-readable pages

After editing assets/js/site-data.js or assets/js/app.js, run:

```sh
node scripts/build-seo.cjs
```

This generates the visible HTML in all six pages from the same templates used by the browser. It also generates canonical URLs, social metadata, MedicalClinic/WebSite/page structured data, and FAQPage answers from the visible FAQ data. Commit the generated HTML together with source changes. No npm dependencies are required.

The canonical domain is https://dermisaestheticsclinic.com (matching CNAME). If the domain changes, update scripts/build-seo.cjs, robots.txt and sitemap.xml together. Keep clinic address, phone and hours accurate in site-data.js; update the structured opening hours in the build script when clinic hours change.

After deployment, submit sitemap.xml through the site's verified Google Search Console and Bing Webmaster Tools accounts, and check the live URLs with URL Inspection and Google's Rich Results Test. Keep the Google Business Profile address aligned with the website. Search rankings, FAQ rich results and AI citations are not guaranteed by these changes.