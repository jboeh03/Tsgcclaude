# Tri-State Grill Cleaning — Website

Production site for tristategrillcleaning.com.
Built as a static multi-page site deployable via Netlify (free tier).

## File Structure

```
tsgc-site/
├── index.html          Homepage
├── services.html       Services page
├── about.html          About page
├── gallery.html        Gallery (add real photos here)
├── contact.html        Quote form page
├── css/
│   └── style.css       All styles — brand kit applied
├── js/
│   └── main.js         Nav, form submission, scroll animation
├── images/
│   └── *.png           All logo variants
└── assets/
    └── apps-script-endpoint.js   Google Apps Script code (deploy separately)
```

---

## Deploy to Netlify (10 minutes)

1. Go to [netlify.com](https://netlify.com) → Create free account
2. Click **"Add new site"** → **"Deploy manually"**
3. Drag the entire `tsgc-site/` folder into the upload box
4. Your site is live at a random `.netlify.app` URL
5. Go to **Site configuration → Domain management**
6. Click **"Add custom domain"** → enter `tristategrillcleaning.com`
7. Follow the DNS instructions (update your domain registrar's nameservers)
8. SSL/HTTPS is automatic — Netlify handles it

---

## Wire Up the Quote Form

The form in `contact.html` submits to a Google Apps Script endpoint.

**Step 1: Create the Apps Script**
1. Go to [script.google.com](https://script.google.com) → New project
2. Paste the contents of `assets/apps-script-endpoint.js`
3. Update `SHEET_ID` with your Google Sheet's ID (from the URL)
4. Update `SHEET_NAME` to match your Leads tab name

**Step 2: Deploy the Script**
1. Click **Deploy** → **New deployment** → **Web app**
2. Execute as: **Me**
3. Who has access: **Anyone**
4. Click **Deploy** → Copy the URL

**Step 3: Connect to the site**
1. Open `js/main.js`
2. Replace `YOUR_SCRIPT_ID` in the ENDPOINT line with your actual deployment URL
3. Re-deploy to Netlify (drag the folder again)

Every form submission will now:
- Create a new row in your Google Sheet (Status: "New Lead")
- Email jeff@cincygrillcleaning.com AND jeffvboeh@gmail.com with lead details
- Send the customer a confirmation email (if they provided one)

---

## Add Photos to Gallery

1. Add before/after photos to the `images/` folder
2. In `gallery.html`, replace the placeholder `<div class="gallery-placeholder">` blocks
   with `<img src="images/your-photo.jpg" alt="Before — gas grill cleaning Cincinnati">` tags
3. Re-deploy

**Recommended photo naming convention:**
`before-gas-grill-cincinnati-01.jpg`
`after-gas-grill-cincinnati-01.jpg`

---

## Update Content

All copy is in the HTML files — no CMS needed.
Search for the text you want to change and edit it directly.

For SEO: update the `<title>` and `<meta name="description">` at the top of each page.

---

## Future: Connect to Internal Dashboard

When the internal webapp is ready, the same Apps Script endpoint can be extended to:
- Read/write from the webapp's customer records
- Trigger automated follow-up sequences
- Feed the marketing campaign lists
- Push to Google Calendar for scheduling

The `source` field on every lead submission is already tagged as `website-quote-form`
so you can filter and report on website leads vs. other sources in the dashboard.

---

## Brand Colors (quick reference)

| Name       | Hex      | Use                          |
|------------|----------|------------------------------|
| Navy       | #1A3055  | Nav, footer, headings         |
| Navy Light | #2C4A6E  | Hover states, backgrounds     |
| Burgundy   | #8B1F2F  | CTA buttons, accents          |
| Cream      | #F7F3EE  | Body background, section alt  |
| Charcoal   | #3D3D3A  | Body text                     |

Fonts: Oswald (headlines) + Inter (body) — both from Google Fonts (free).
