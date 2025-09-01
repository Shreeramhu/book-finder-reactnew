# Book Finder (Open Library)

A simple, stylish React app for Alex (our college student persona) to search books using the Open Library Search API.

## ✨ Features
- Search by **title** (primary), optional filters for **author**, **subject**, and **year range**.
- **Pagination** and **page size** control.
- **Client-side sorting** by Title or First Publish Year (API default is relevance).
- Clean, responsive UI with quick detail **modal** and cover images.
- Zero auth, uses the public **Open Library** endpoints.

## 🚀 Quick Start (Local)
```bash
# 1) Install
npm install

# 2) Run dev server
npm run dev

# 3) Open the URL Vite prints (usually http://localhost:5173)
```

## 🌐 Deploy
- Zip upload to **StackBlitz** or **CodeSandbox** works great.
- Or deploy to any static host after `npm run build` (outputs to `dist/`).

## 🔌 API
We use Open Library Search API, e.g.
```
https://openlibrary.org/search.json?title=harry%20potter&page=1&limit=20
```
Covers via:
```
https://covers.openlibrary.org/b/id/{cover_i}-M.jpg
```

## 🧠 Notes / Decisions
- We rely on API paging using `page` and `limit` where supported. If `limit` is ignored by the API, the UI still works (it will slice the first page-size worth of results shown per page).
- Sorting is client-side so it remains instant and interactive for the displayed page.
- Modal links out to the canonical Open Library work page for richer details.

## 📁 Project Structure
```
book-finder-react/
  ├─ src/
  │  ├─ components/
  │  │  ├─ BookCard.jsx
  │  │  ├─ BookModal.jsx
  │  │  ├─ Filters.jsx
  │  │  ├─ Pagination.jsx
  │  │  └─ SearchBar.jsx
  │  │  └─ SortBar.jsx
  │  ├─ App.jsx
  │  ├─ main.jsx
  │  └─ styles.css
  ├─ index.html
  ├─ package.json
  ├─ vite.config.js
  └─ README.md
```

## 🧪 Manual Test Ideas
- Search "harry potter", switch **page size** to 40, then page through.
- Add **author** filter "Rowling", then sort by **Title (Asc)**.
- Try **subject** like "science" and a **year range** 1900–1950.
- Open a card to see the modal and click **Open Library** link.

---
Made for the Take-Home Challenge — React + Vite + Open Library.
