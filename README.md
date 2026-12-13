# Personal Developer Portfolio — Kimie Lorine P. Escamos

A Single Page Application (SPA) developer and creative portfolio built with **React**, **Vite**, and **Tailwind CSS**, featuring an interactive visual-novel style virtual assistant (**Zane Fender**).

🌐 **Live Demo:** https://realclasslassie.github.io/KimiePortfolio/  
📂 **Repository:** https://github.com/realclasslassie/KimiePortfolio

---

## Features

- **Responsive Multi-Section Layout:** Navigation bar with mobile menu toggle, Hero intro, About & Education/Experience timeline, Skills breakdown, Technical & Creative Project showcases, and Contact section.
- **Persistent Dark / Light Mode:** Toggles between crimson-and-black dark mode and light mode using `useState`, `useEffect`, and `localStorage`.
- **Dynamic Filtering & Keyword Search:** Real-time category filtering and keyword search across technical and creative works powered by `useMemo`.
- **Interactive Project Details Modal:** Inspect full project summaries, key highlights, tech tags, and repository links with `Escape` key and backdrop close support.
- **Interactive Zane Fender Assistant:** Visual-novel style dialogue widget with selectable prompts and video/portrait fallback.
- **Validated Contact Form:** Controlled form with client-side validation connected to Formspree.

---

## Tech Stack

- **Frontend:** React 19, Vite, Tailwind CSS v4
- **Deployment:** GitHub Pages (`gh-pages`)

---

## Run Locally

```bash
npm install
npm run dev