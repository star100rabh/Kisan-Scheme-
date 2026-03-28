# Kisan Scheme Platform (MERN)

MERN implementation of your farmer assistance platform:

- **Web app** for farmers who can use smartphones well.
- **AI call assistant workflow** for keypad-phone or low digital-literacy farmers.

The platform uses survey data to:

1. Filter scheme eligibility by land, income, location, caste, crops, and prior benefits.
2. Rank eligible schemes by priority.
3. Show required documents, application channels, and self-apply links.
4. Track scheme applications and collect farmer feedback.
5. Generate AI voice-call plans for follow-up support.

## Tech Stack

- **MongoDB** (data storage)
- **Express.js + Node.js** (`server/`)
- **React + Vite** (`client/`)

## Supported survey fields

- name
- phone number
- aadhaar (optional, masked before storage)
- land area
- state + district
- caste
- crop types through the year
- annual income
- previously allotted schemes
- smartphone usage level (`good | basic | low | keypad_only`)

## Project Structure

```text
server/
  src/
    config/
    controllers/
    models/
    routes/
    services/
    utils/
client/
  src/
    components/
    services/
docs/
  system_design.md
  call_assistant_workflow.md
```

## Quick Start

### 1) Backend

```bash
cd server
cp .env.example .env
npm install
npm run dev
```

Backend runs at `http://127.0.0.1:8000`.

### 2) Frontend

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Frontend runs at `http://127.0.0.1:5173`.

## Backend API (Express)

Base path: `/api`

- `POST /api/farmers`
- `GET /api/farmers/:farmerId`
- `GET /api/farmers/:farmerId/recommendations`
- `POST /api/farmers/:farmerId/applications`
- `GET /api/farmers/:farmerId/applications`
- `PATCH /api/farmers/:farmerId/applications/:applicationId`
- `POST /api/farmers/:farmerId/feedback`
- `GET /api/farmers/:farmerId/call-plan` (voice-only farmers)

## Notes for production

- Encrypt sensitive personal data at rest.
- Add authentication and role-based access (admin/operator/CSC).
- Add audit logs and consent records.
- Sync official scheme rules periodically from trusted sources.
- Integrate telephony + STT + TTS + LLM orchestrator for multilingual voice support.
