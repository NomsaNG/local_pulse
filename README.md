<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# The Local Pulse

A real-time event discovery app for your city, powered by AI and social media. Vendors can go live instantly, and users get smart recommendations for local happenings.

## Features
- 🌍 **Live Feed of Events:** Real-time updates from social media and local vendors
- 🤖 **AI Event Scraper:** Uses NLP to detect and summarize events from Instagram, Facebook, and X (Twitter)
- 🎨 **Interactive UI:** Sleek, minimal interface with glowing event cards and soft animations
- 🧑‍🎤 **Go Live for Vendors:** Instantly post pop-ups or events with location and photo
- 💡 **Smart Recommendations:** Suggests events nearby or related to your interests

## Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- Python 3 (for NLP event extraction)
- MongoDB (local or Atlas)

### Clone the Repository
```bash
git clone https://github.com/your-username/the-local-pulse.git
cd the-local-pulse
```

### Install Frontend Dependencies
```bash
npm install
```

### Install Backend Dependencies
```bash
cd backend
npm install
```

### Install Python Dependencies (for NLP)
```bash
pip install transformers torch
```

### Environment Variables
Create a `.env.local` in the root for frontend secrets (if needed).
Create a `.env` in `backend/` with:
```
MONGO_URI=your_mongodb_connection_string
INSTAGRAM_TOKEN=your_instagram_access_token
FACEBOOK_TOKEN=your_facebook_access_token
X_TOKEN=your_x_bearer_token
```

### Run the Backend
```bash
cd backend
npm start
```

### Run the Frontend
```bash
npm run dev
```

## Usage
- Visit `http://localhost:5173` in your browser.
- Vendors can post events via the "Go Live" page.
- Events are scraped and summarized automatically from social media.

## Folder Structure
- `backend/` — Node.js/Express API, event scraper, MongoDB models
- `components/` — UI components
- `pages/` — Main app pages
- `context/` — React context for app state

## Contributing
Pull requests welcome! For major changes, open an issue first.

## License
MIT
