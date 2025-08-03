# 🎯 Job Application Tracker – React-Based MVP for Smart Career Tracking

A fast, responsive, and clean job application tracking tool built with React and LocalStorage — designed for professionals who want to keep their job hunt organized without the bloat of heavy platforms.

> ✅ Built with a focus on usability, speed, and future extensibility.

---

## 📌 Why This Project?

As a freelance developer, I frequently work with clients looking for real-world, problem-solving tools. This tracker was built not only as an MVP but also as a demonstration of **UI/UX clarity**, **React best practices**, and **scalable component design** — all packaged in a tool people can actually use.

---

## ✨ Features

* Add new job applications with details like **Company**, **Position**, **Status**, and **Date**
* Filter by status: `Applied`, `Interview`, `Rejected`, `Offer`
* Inline **Edit** and **Delete** functionality
* Clean **table layout** with responsive design
* Instant changes with **persistent LocalStorage**
* Built with **React Router** for extendable page structure
* ⚡ 100% client-side — no server required

---

## 🚀 Live Demo

🔗 [View Demo on GitHub Pages](https://splendid-fox-8d53b5.netlify.app/)



## 💪 How to Run Locally

```bash
git clone https://github.com/yourusername/job-tracker.git
cd job-tracker
npm install
npm start
```

---

## 📂 Project Structure

```
src/
├── components/
│   ├── JobForm.jsx       # Add/Edit form
│   ├── JobList.jsx       # Display job list
│   └── Filter.jsx        # Status filter dropdown
├── App.jsx               # Routes and state logic
├── index.js              # App entry point
└── styles.css            # Custom or Tailwind styles
```

---

## 📊 Scalable Design Choices

* `useState` + `useEffect` to manage and persist state
* Job IDs use timestamps — simple but extendable to UUIDs or DB later
* Clear separation of concerns: form logic, list rendering, and filter control
* React Router layout enables future pages: authentication, resume upload, etc.

---

## 🧩 Possible Extensions

* ⬆️ Add backend: Express.js + SQLite or MongoDB
* 📄 Export job data to CSV
* 🔐 Add login and sync across devices
* 💾 Attach resume or notes to each job
* 📱 PWA support for mobile offline usage

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).

---

## 👋 Final Note

This project is part of my **freelance-ready portfolio** to demonstrate speed, structure, and frontend-first UX design — the same qualities I bring to real-world client projects.

Let’s build tools that matter.
