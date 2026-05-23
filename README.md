# Painting Portfolio

A personal painting gallery built with **React (Vite + TypeScript)** on the frontend and **FastAPI (Python)** on the backend.

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, TypeScript, Vite |
| Backend | Python, FastAPI, Uvicorn |
| Data | Static JSON file + image files |

---

## Prerequisites

Before you start, make sure these are installed:

- **Node.js** (v18 or later) — [nodejs.org](https://nodejs.org)
  - Comes with `npm`. After installing, restart your terminal and run `node --version` to verify.
- **Python** (v3.11 or later) — [python.org](https://python.org)
  - Run `python --version` to verify.

---

## Project Structure

```
painting-portfolio/
├── frontend/              # React + Vite + TypeScript
│   ├── src/
│   │   ├── components/    # Navbar, GalleryGrid, PaintingCard
│   │   ├── pages/         # Home, About, Contact
│   │   └── types/         # Painting TypeScript type
│   ├── index.html
│   ├── package.json
│   └── vite.config.ts
│
├── backend/               # FastAPI
│   ├── main.py            # API routes
│   ├── paintings.json     # Your painting metadata (edit this!)
│   ├── images/            # Put your painting image files here
│   └── requirements.txt
│
├── .gitignore
└── README.md
```

---

## Setup & Installation

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/painting-portfolio.git
cd painting-portfolio
```

### 2. Set up the backend

```bash
cd backend

# Create and activate a virtual environment
python -m venv venv

# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt
```

### 3. Set up the frontend

```bash
cd frontend
npm install
```

---

## Running the App

You need **two terminals** — one for the backend, one for the frontend.

### Terminal 1 — Backend (FastAPI)

```bash
cd backend
venv\Scripts\activate      # Windows
# source venv/bin/activate # Mac/Linux

uvicorn main:app --reload
```

The API will be running at: `http://localhost:8000`

You can explore the auto-generated API docs at: `http://localhost:8000/docs`

### Terminal 2 — Frontend (Vite + React)

```bash
cd frontend
npm run dev
```

Open your browser at: `http://localhost:5173`

---

## Adding Your Paintings

### Step 1 — Add your image files

Copy your painting images (`.jpg`, `.png`, etc.) into the `backend/images/` folder.

### Step 2 — Update paintings.json

Edit `backend/paintings.json` to add your paintings. Each entry looks like this:

```json
{
  "id": "1",
  "title": "Morning Light",
  "year": 2024,
  "medium": "Oil on canvas",
  "dimensions": "24 x 36 in",
  "description": "A study of early morning light filtering through trees.",
  "imageFile": "morning-light.jpg",
  "collection": "Landscapes"
}
```

The `imageFile` value must match the filename you placed in `backend/images/`.

---

## Deployment

### Backend
Deploy to [Render](https://render.com), [Railway](https://railway.app), or any Python-friendly host.
Set the start command to: `uvicorn main:app --host 0.0.0.0 --port 8000`

### Frontend
Build the static files and deploy to [Vercel](https://vercel.com) or [Netlify](https://netlify.com):
```bash
cd frontend
npm run build
# Upload the dist/ folder
```
Update `vite.config.ts` to point the API proxy at your deployed backend URL.

---

## Customizing

- **About page** — Edit [frontend/src/pages/About.tsx](frontend/src/pages/About.tsx) with your bio
- **Contact email** — Edit the `mailto:` address in [frontend/src/pages/Contact.tsx](frontend/src/pages/Contact.tsx)
- **Site title** — Edit [frontend/index.html](frontend/index.html) and the brand name in [frontend/src/components/Navbar.tsx](frontend/src/components/Navbar.tsx)
