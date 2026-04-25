# PlantText Local

A 100% local, offline-first clone of PlantText built with Next.js 16 and PlantUML Server.

## How to Run

### 1. Start the Rendering Engine (Docker)
Make sure you have Docker installed and running, then execute:
```bash
docker compose up -d
```
This starts the PlantUML server at `http://localhost:8080`.

### 2. Start the Frontend
Install dependencies and start the development server:
```bash
npm install
npm run dev
```
Open `http://localhost:3000` in your browser.

## Features
- **Offline-first:** Works without an internet connection.
- **Real-time Preview:** Diagram updates as you type.
- **SVG Export:** Download diagrams as SVG files.
- **Zoom:** Adjust the zoom level of the preview.
- **Ace Editor:** Familiar editor experience with syntax highlighting.
