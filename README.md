# 🚩 Sonia Travels – Website Management & Editing Guide

Welcome to the **Sonia Travels** official website codebase. This guide is specifically written for **non-technical users and content managers** to easily update trip details, prices, itineraries, departure dates, videos, blogs, and contact details without needing coding knowledge.

---

## 📁 Directory Structure & Where to Find Files

All website data files live inside the `src/data/` folder. Here is your quick reference table:

| What do you want to edit? | File Location | Simple Description |
|---|---|---|
| **All 21 Trips, Prices & Categories** | `src/data/trips.js` | Update trip prices, titles, durations, categories, and main images. |
| **Itineraries, Inclusions & Exclusions** | `src/data/tripDetails.js` | Update Day-by-Day plans, highlights, inclusions, exclusions, and gallery. |
| **Upcoming Departure Dates Strip** | `src/data/departures.js` | Update upcoming yatra departure dates shown on the home page. |
| **Blog Articles** | `src/data/blogPosts.js` | Add, edit, or remove travel blog posts. |
| **YouTube & Instagram Videos** | `src/pages/VideoPage.jsx` | Add or update YouTube videos & Instagram Reel links. |
| **Phone & WhatsApp Number** | `src/utils/whatsapp.js` | Update phone numbers and default WhatsApp booking messages. |

---

## ✏️ Step-by-Step Instructions for Non-Tech Users

### 1. How to Update Trip Prices & Basic Info (`src/data/trips.js`)

Open `src/data/trips.js` in any text editor (VS Code, Notepad++, etc.). You will see an array of trips like this:

```javascript
{
  id: 'char-dham-yatra',
  title: 'Char Dham Yatra',
  subtitle: 'Uttarakhand',
  category: 'Pilgrimage',
  duration: '11 nights / 12 days',
  price: '₹37,900',                  // 👈 Change Price Here
  status: 'open',
  nextDeparture: '10 May 2026',       // 👈 Change Next Departure Date
  description: 'A multi-stop pilgrimage covering Yamunotri, Gangotri...',
  image: 'https://images.unsplash.com/...', // 👈 Change Cover Image URL
  slug: 'char-dham-yatra',
}
```

* **To change price:** Change `'₹37,900'` to your new price (e.g., `'₹39,500'`).
* **To change cover photo:** Replace the image URL in `image:` with your new photo URL.

---

### 2. How to Edit Itineraries, Inclusions & Highlights (`src/data/tripDetails.js`)

Open `src/data/tripDetails.js`. Each trip has detailed information:

```javascript
'char-dham-yatra': {
  overview: 'The Char Dham Yatra is considered one of the most sacred...',
  highlights: [
    'Visit all 4 sacred Char Dham temples in sequence',
    'Helicopter service available for Kedarnath',
  ],
  itinerary: [
    {
      day: 1,
      title: 'Day 1: Departure from New Delhi to Haridwar',
      description: 'Early morning departure. Evening Ganga Aarti at Har Ki Pauri.',
      meals: 'Dinner',
      accommodation: 'Hotel in Haridwar'
    },
    // Add or edit Days here...
  ],
  inclusions: [
    'Transport in AC tempo traveler/bus from New Delhi',
    'Hotels on twin/triple sharing basis',
    'All pure vegetarian meals',
  ],
  exclusions: [
    'Helicopter tickets to Kedarnath',
    'Personal pony/palki charges',
  ],
}
```

* **To add a new Day:** Simply add another `{ day: 2, title: '...', description: '...' }` block inside `itinerary`.
* **To add an Inclusion / Exclusion:** Simply add your text inside the square brackets `[...]`.

---

### 3. How to Update Departure Dates (`src/data/departures.js`)

Open `src/data/departures.js`. You will see the list of active departure dates:

```javascript
export const upcomingDepartures = [
  {
    tour: 'Char Dham Yatra',
    date: '10 May 2026',
    status: 'Seats open',
    url: '/trips/char-dham-yatra',
    active: true,
  },
  // Add new departure dates here
]
```

---

### 4. How to Update Instagram Reels & YouTube Videos (`src/pages/VideoPage.jsx`)

Open `src/pages/VideoPage.jsx`:
* For **Instagram Reels**, update the `INSTAGRAM_REELS` array with your Reel URLs:
  `'https://www.instagram.com/sonia_travels_/reel/DciIPcozFCa/'`
* For **YouTube Videos**, update the `YOUTUBE_VIDEOS` array with your YouTube video IDs or URLs.

---

### 5. How to Update Phone & WhatsApp Details (`src/utils/whatsapp.js`)

Open `src/utils/whatsapp.js`:
```javascript
export const PHONE_NUMBER = '+91 88820 27219';
export const WHATSAPP_NUMBER = '918882027219';
```

---

## 🚀 How to Run & Test the Website Locally

1. Open your terminal or command prompt in the project folder (`D:\september-st\sonia\sonia`).
2. Run the following command:
   ```bash
   npm run dev
   ```
3. Open your browser and go to `http://localhost:5173`. Any changes you make in the `.js` files will automatically update live in your browser!

---

## 📦 How to Build for Web Hosting (Vercel, Netlify, CPanel, Hostinger)

When you are ready to publish changes to the live internet:

1. Run the build command in terminal:
   ```bash
   npm run build
   ```
2. A folder named **`dist/`** will be generated.
3. Upload the contents of the **`dist/`** folder to your web server (cPanel / Vercel / Netlify / Hostinger).

---

## 🛠️ Project Tech Stack Overview (For Developers)

* **Frontend:** React 18 + Vite 5
* **Styling:** Tailwind CSS 3
* **Routing:** React Router v6
* **3D Graphics:** Three.js (WebGL background canvas)
* **SEO:** Dynamic `<SEO>` component with Open Graph, JSON-LD Schema markup, sitemap.xml, robots.txt

---

*Need help? Contact Sonia Travels Tech Team at `soniatravels1003@gmail.com` or +91 88820 27219.*
