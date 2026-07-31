# React Calculator — Project Overview

This repository contains a minimal React calculator scaffolded with Vite.

**Purpose:** Demo calculator app to perform basic arithmetic (add, subtract, multiply, divide), built for local development and learning.

**Run locally**

1. Install dependencies:

```bash
npm install --legacy-peer-deps
```

2. Start the dev server:

```bash
npm run dev
```

3. Open the app in your browser at: http://127.0.0.1:5173/

**Files of interest**

- [package.json](package.json) — project manifest and scripts
- [index.html](index.html) — Vite HTML entry
- [src/main.jsx](src/main.jsx) — React entry and bootstrapping
- [src/App.jsx](src/App.jsx) — top-level app component
- [src/components/Calculator.jsx](src/components/Calculator.jsx) — calculator UI and logic
- [src/index.css](src/index.css) — styles
- [README.md](README.md) — short run instructions

**Notes & tips**

- The project was scaffolded to work with Vite 4 to satisfy plugin compatibility.
- If you see dependency errors, try running `npm install --legacy-peer-deps` (used during setup here).
- The calculator supports decimal input and basic operator chaining; divide-by-zero returns `Error`.

If you want, I can:

- Commit these files to git and create a branch.
- Add tests or TypeScript conversion.
- Improve styling or accessibility.
