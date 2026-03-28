# System Design (MERN + AI Call Assistant)

## 1. Goal

Build a farmer assistance platform that:

- recommends eligible agriculture schemes from survey data,
- guides document preparation and application path,
- tracks application progress and feedback,
- supports low-digital users through AI voice calls.

## 2. Architecture (MERN)

- **Frontend (React + Vite):**
  - farmer profile intake from survey
  - eligibility/recommendation display
  - document + link guidance
  - channel split (`web` vs `voice`)
- **Backend (Express + Node):**
  - farmer CRUD-lite + recommendations + tracking + feedback APIs
  - call-plan generation for low-digital users
- **Database (MongoDB + Mongoose):**
  - `farmers`, `schemes`, `applications`, `feedback`
  - seeded scheme catalog for MVP

## 3. Channels

### A) Smartphone users (good usage)

- Web app and optional mobile web.
- Farmer or operator views personalized scheme list.
- Shows:
  - eligibility reason,
  - required documents,
  - application link (if self-apply),
  - alternative apply path (CSC/cyber cafe/bank),
  - expected service charge.

### B) Keypad / low digital users

- AI calling assistant places outbound calls.
- Reads top schemes with deadline and benefits.
- Explains documents and nearby assisted application options.
- Follow-up call collects:
  - applied/not applied,
  - application number if applied,
  - reason if not applied.

## 4. Data model (high level)

- Farmer
  - demographics + land + income + crops + digital profile
- Scheme catalog
  - eligibility rules + deadline + documents + apply routes
- Recommendation
  - eligible scheme + score + reasons
- Application record
  - status timeline + application number
- Feedback record
  - satisfaction + future interest
- Call tasks
  - script and timing for follow-up automation

## 5. Recommendation logic

Filter first, then score:

1. Filter by state/district, caste, land, income, crop, deadline.
2. Remove non-repeatable schemes already availed.
3. Score based on urgency (deadline), crop overlap, small-farmer fit.
4. Sort by descending priority.

This gives explainable, actionable recommendations.

## 6. Tracking flow

1. Farmer chooses scheme.
2. Application record is created (`interested`).
3. Status is updated as process moves (`documents_collected`, `applied`, etc.).
4. If application number exists, it is stored.
5. Feedback is captured post-outcome for future recommendation quality.

## 7. AI call flow (integration view)

- Trigger by `channelPreference=voice`.
- Calling stack suggestion:
  - telephony (Twilio / Exotel / Ozonetel),
  - speech-to-text,
  - LLM orchestration for dialogue policy,
  - text-to-speech in local language.
- CRM writes back:
  - call disposition,
  - follow-up date,
  - application number or blocking reason.

## 8. Production checklist

- Consent and call recording policy.
- PII security (aadhaar masking, encrypted storage).
- Role-based access for CSC operators.
- Scheme-rule refresh pipeline.
- Human fallback escalation for complex cases.
