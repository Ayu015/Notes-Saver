# 📝 Notes Saver

A modern, responsive note-taking application built with **React**, **Vite**, **Redux Toolkit**, and **Tailwind CSS**. Create, organize, find, and share your notes through a clean interface.

## 🌐 Live Demo

**[Open Notes Saver](https://notes-saver-deployment.vercel.app/)**

## 📸 Screenshots

### Home Page — Light Mode
![Notes Saver home page in light mode](screenshots/home-light.webp)

### Home Page — Dark Mode
![Notes Saver home page in dark mode](screenshots/home-dark.webp)

### All Saved Notes
![All saved notes in Notes Saver](screenshots/all-pastes.webp)

### Favorite Notes
![Favorite notes in Notes Saver](screenshots/favorite-pastes.webp)

## ✨ Features

- **Create notes** — add notes with a title and content.
- **Edit notes** — update your saved notes whenever needed.
- **Delete notes** — remove notes you no longer need.
- **View notes** — open an individual note to read its complete content.
- **Search notes** — quickly find notes using the search feature.
- **Copy and share** — copy note content or share it using available sharing options.
- **Favorites** — mark important notes as favorites and filter them.
- **Dark and light themes** — switch themes, with your preference persisted.
- **Persistent local storage** — notes and supported preferences remain available in the same browser.
- **Responsive interface** — designed to work across desktop, tablet, and mobile screens.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| Vite | Development server and production build |
| JavaScript (ES6+) | Application logic |
| Redux Toolkit | Global state management |
| React Router | Client-side navigation |
| Tailwind CSS | Responsive styling |
| Browser Local Storage | Client-side persistence |
| Vercel | Production deployment |

## 🚀 Run Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (which includes npm)
- Git

### 1. Clone the repository
```bash
git clone https://github.com/Ayu015/Notes-Saver.git
```

### 2. Move into the application folder
The React + Vite application is inside the `notesSaver` directory.
```bash
cd Notes-Saver/notesSaver
```

### 3. Install dependencies
```bash
npm install
```

### 4. Start the development server
```bash
npm run dev
```
Open the local URL printed in your terminal (Vite commonly uses `http://localhost:5173/`).

### 5. Create a production build
```bash
npm run build
```
Vite generates the production files in the `dist` directory.

## 📁 Repository Layout

```text
Notes-Saver/
├── screenshots/
│   ├── home-light.webp
│   ├── home-dark.webp
│   ├── all-pastes.webp
│   └── favorite-pastes.webp
└── notesSaver/       # React + Vite application
    ├── public/
    ├── src/
    ├── package.json
    ├── package-lock.json
    └── vite.config.js
```

*The application source lives in `notesSaver/`; the exact contents of `src/` may evolve as the project is updated.*

## 💾 Data Storage

Notes are stored in the browser using Local Storage. Data is browser- and device-specific; it does not automatically synchronize between different browsers or devices.

## 🚢 Deployment

The application is deployed on **Vercel**.

- **Live application:** https://notes-saver-deployment.vercel.app/
- **GitHub repository:** https://github.com/Ayu015/Notes-Saver

The Vercel project uses `notesSaver` as its Root Directory, with Vite's default production output directory (`dist`).

## 🤝 Contributing

Suggestions and improvements are welcome. You can fork the repository, create a feature branch, and open a pull request.

## 📄 License

No license has been specified for this repository yet.
