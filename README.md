# The Voyage Club — Website

A clean, modern, multi-page student club website built with pure HTML, CSS, and Vanilla JavaScript.

---

## 📁 File Structure

```
voyage-club/
├── index.html          → Home page
├── about.html          → About the club
├── events.html         → Events listing with filter
├── team.html           → Team member cards
├── recruitment.html    → Recruitment / apply page
├── contact.html        → Contact form + info
│
├── css/
│   └── style.css       → All styles (one file)
│
├── js/
│   └── main.js         → All JavaScript (one file)
│
└── assets/
    └── images/         → Place your images here
```

---

## 🔧 How to Customise

### 1. Replace Placeholders

Search and replace these strings across all HTML files:

| Placeholder              | Replace with                        |
|--------------------------|-------------------------------------|
| `IMAGE_LINK_HERE`        | URL to your image (or relative path)|
| `GOOGLE_FORM_LINK_HERE`  | Your Google Form URL                |
| `INSTAGRAM_LINK_HERE`    | Your Instagram profile URL          |
| `LINKEDIN_LINK_HERE`     | Your LinkedIn page URL              |
| `hello@voyageclub.com`   | Your actual club email              |

### 2. Change Club Name / Tagline
- Search for `The Voyage Club` across all files
- Update the hero tagline in `index.html`

### 3. Add Team Members (`team.html`)
- Duplicate a `.member-card` block
- Replace the placeholder name, role, bio, and avatar image

### 4. Add/Edit Events (`events.html`)
- Duplicate an `.event-full-card` block for upcoming events
- Duplicate an `.event-card` block for past events
- Set `data-event-type="upcoming"` or `data-event-type="past"`

### 5. Change Colors
Open `css/style.css` and edit the `:root` variables at the top:

```css
:root {
  --navy:       #050d1f;   /* Main background */
  --cyan:       #7ef4f4;   /* Primary accent */
  --purple:     #a78bfa;   /* Secondary accent */
  --white:      #f0f6ff;   /* Text color */
}
```

### 6. Real Contact Form
The contact form currently shows a success message on submit.
To actually send emails, integrate a service like:
- **Formspree**: `<form action="https://formspree.io/f/YOUR_ID" method="POST">`
- **Netlify Forms**: Add `data-netlify="true"` to the form tag
- **EmailJS**: Replace the JS handler in `main.js`

---

## 🖼️ Adding Images

1. Place image files inside `/assets/images/`
2. In HTML, replace `IMAGE_LINK_HERE` with the relative path:
   ```html
   <img src="assets/images/your-photo.jpg" alt="Description" />
   ```
3. Uncomment the `<img>` tag and remove the placeholder `<span>` or `<div>`

---

## 🚀 Deploying

This is a static website — no server or build step needed.

**Easiest options:**
- **GitHub Pages**: Push to GitHub → Settings → Pages → Deploy from main branch
- **Netlify**: Drag and drop the folder at netlify.com
- **Vercel**: Connect your GitHub repo

---

## ✨ Features Summary

- Sticky navbar with scroll effect and mobile hamburger menu
- Animated hero with floating blobs and grid overlay
- Scroll-triggered fade-in animations
- Animated counter numbers
- Event filter (Upcoming / Past)
- Contact form with validation and success state
- Responsive grid layouts (mobile-first)
- Clean dark blue + cyan + purple colour theme
- Google Fonts (Syne + DM Sans)
- Zero dependencies — pure HTML/CSS/JS

---

Made with ❤️ for The Voyage Club
