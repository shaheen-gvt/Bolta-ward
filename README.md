# Bolta Ward

Bolta Ward is a voice-first civic complaint reporting prototype. Citizens can type or speak a local issue, submit it, receive a ticket ID, and view/update its status in a demo ward dashboard.

## Features
- Responsive citizen complaint form
- Browser speech-to-text (where supported)
- Simple keyword-based category suggestion
- Ticket ID generation
- Browser localStorage demo persistence
- Ward dashboard with status updates

## Run locally
Install Node.js, then run:

```bash
npm install
npm run dev
```

Open the local address shown by Vite.

## Prototype limitations
This is a front-end hackathon prototype. It does not connect to a real municipal system or backend. Complaints are stored only in the current browser's localStorage. Category detection is keyword-based, not an AI model. Browser speech recognition support and language availability vary.

## Docker
Build and run:

```bash
docker compose up --build
```
