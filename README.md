## [Download Daymark 2 for Android (.apk)](https://github.com/anujtiwari1427/syllabus-tracker/raw/refs/heads/main/daymark/download/Daymark.apk)

Android 6+ · Offline planner · Daily Android notifications · Focus timer

Daymark 2 installs alongside the original because the original signing key was temporary. Keep the original app to retain its local tasks. Data does not transfer automatically.

**Set a daily reminder**

1. Open Daymark 2, tap the bell, choose a time and tap **Save reminder**.
2. Allow notifications if prompted. Use **Send test alert** to check delivery.
3. Tap a notification to open your planner. Android may delay alarms to conserve battery. Reopen the app after a force stop and save the reminder again.

Daymark 2 does not use Google Calendar. Delete any old repeating Daymark calendar event separately to avoid duplicate alerts.

[Browser version](https://github.com/anujtiwari1427/syllabus-tracker/raw/refs/heads/main/daymark/index.html) · Browser reminders require the page to stay open.

---

# 🎓 SyllabusPro — Modern Minimalist Syllabus & Study Tracker

<p align="center">
  <img src="https://img.shields.io/badge/Status-Active-brightgreen?style=for-the-badge" alt="Status">
  <img src="https://img.shields.io/badge/UI-Minimalist-0071e3?style=for-the-badge" alt="Minimalist UI">
  <img src="https://img.shields.io/badge/Vanilla-JS%20%2F%20HTML5%20%2F%20CSS3-ff9f0a?style=for-the-badge" alt="Stack">
  <img src="https://img.shields.io/badge/Author-Anuj%20Tiwari-bf5af2?style=for-the-badge" alt="Author">
</p>

> **SyllabusPro** is a professional, high-visibility, minimalist syllabus tracking application built with fluid animations, interactive progress analytics, spaced repetition tracking, an inbuilt Pomodoro focus timer, a daily streak system, and an integrated study hub with YouTube playlists and lecture notes.

---

## 🔥 Key Features

- 🧠 **Data Science & AI Curriculum Master Tile**: Centralized degree study program header with a 1-click **"Pop Out All Syllabi"** accordion expansion.
- ⏱️ **Inbuilt Pomodoro Focus Clock**:
  - 25-min Focus, 5-min Short Break, and 15-min Long Break timer modes.
  - Live header countdown display, audio/visual alerts, session counters, and celebratory confetti upon completion.
- ⚡ **Daily Study Streak System**:
  - Tracks consecutive daily study momentum automatically when mastering topics or completing focus sessions.
  - Persistent activity log with timestamps.
- 🎓 **Inbuilt Study Hub & YouTube Playlists**:
  - Direct 1-click access to curated video lecture series (*Jenny's Lectures, Striver takeUforward, 3Blue1Brown, Dr. Gajendra Purohit, Kauserwise, Gate Smashers, Dr. Pawan Mishra*).
  - Quick links to free standard notes (*GeeksforGeeks, Paul's Online Math Notes, IGNOU eGyanKosh, Javatpoint, Tutorialspoint*).
- 📤 **Drag & Drop Syllabus Uploader & Text Parser**:
  - Upload `.txt`, `.json`, `.md`, or `.csv` files or paste syllabus text.
  - Automatically extracts units, modules, and topic lines into a trackable course card.
- 🔄 **Spaced Repetition Tracking**:
  - Integrated 3-revision interval dots (Day 1, Day 3, Day 7) for long-term retention.
- 🌗 **Dark & Light Mode**:
  - Modern glassmorphic dark mode and clean light theme.
- 💾 **Data Backup & Restore**:
  - Export full syllabus state to JSON backup files and restore anytime.

---

## 🛠️ Technology Stack

- **Frontend Core**: HTML5, Vanilla JavaScript (ES6+), Modern Vanilla CSS3
- **Design System**: Modern Glassmorphic UI design with custom HSL color tokens, micro-animations, and CSS backdrop-filters
- **Typography**: Google Fonts (`Outfit` for executive titles + `Inter` for crisp body readability)
- **Icons**: FontAwesome 6 Pro CDN

---

## 📂 Project Structure

```
.
├── index.html       # Main HTML markup, modals, and accessibility structure
├── styles.css       # Glassmorphism design system, CSS variables, & media queries
├── app.js           # State engine, Pomodoro timer, syllabus parser, & Study Hub
├── assets/          # Pre-loaded syllabus asset images & resources
└── README.md        # Project documentation
```

---

## 🚀 Getting Started

No heavy build tools or frameworks required! Run locally using any HTTP static server:

### Option 1: Using Node `http-server` / `npx`
```bash
npx http-server . -p 8080
```
Open **[http://localhost:8080](http://localhost:8080)** in your web browser.

### Option 2: Using Python
```bash
python -m http.server 8080
```
Open **[http://localhost:8080](http://localhost:8080)** in your web browser.

---

## 👨‍💻 Author

Crafted with ❤️ by **Anuj Tiwari** ([@anujtiwari1427](https://github.com/anujtiwari1427))

---

## 📜 License

This project is open-source and available under the [MIT License](LICENSE).
