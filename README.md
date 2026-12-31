## [Download Daymark Tasks 4.0 for Android (.apk)](https://raw.githubusercontent.com/anujtiwari1427/syllabus-tracker/main/daymark/download/Daymark.apk)

Install over Daymark 2 or 3 to retain local data. Original Daymark 2 coursework appears in **Study**. Open an item and change **Show in** to **My tasks** to move it. New installations start empty.

- **Calendar** shows completed / due counts and a dot on days with completed focus sessions. Select a day to view or add tasks and check the number of days from today.
- **Pomodoro** starts at 25 minutes or uses the selected task’s focus duration. Start each interval manually. Breaks last 5 minutes, or 15 after four completed focus intervals. The timer catches up on reopening, without a background timer alarm.
- Type a task and tap **+**. Tap **•••** for notes, list, priority and an optional due date or time.
- **Today** includes overdue items. **Starred** shows important tasks. Check off tasks and reopen them from **Done**.
- Tap the bell to set one daily Android reminder. Allow notifications and use **Send test alert**. Due times sort tasks without scheduling separate alarms.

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

- **My courses** shows topic counts and progress for each course. Use **Expand all** to open the visible syllabi.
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
  - Forest green and warm neutrals in light mode, with a charcoal dark theme.
- 💾 **Data Backup & Restore**:
  - Export full syllabus state to JSON backup files and restore anytime.

---

## 🛠️ Technology Stack

- **Frontend Core**: HTML5, Vanilla JavaScript (ES6+), Modern Vanilla CSS3
- **Design system** uses shared CSS variables, responsive layouts and reduced-motion preferences.
- **Typography** uses local system fonts.
- **Icons** use locally embedded SVG masks.

---

## 📂 Project Structure

```
.
├── index.html       # Landing page with interactive course example
├── landing.css      # Landing page layout
├── dashboard.html   # Tracker dashboard and dialogs
├── styles.css       # Theme variables and responsive layouts
├── icons.css        # Local SVG icons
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
