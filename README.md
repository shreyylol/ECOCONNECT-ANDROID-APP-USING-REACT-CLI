# EcoConnect

EcoConnect is a front-end prototype for a waste pickup marketplace inspired by BlaBlaCar's discovery and request flow.

## What is included

- Login and signup with separate user and industry interfaces
- AI-first waste segregation step with a manual fallback across 11 categories
- Direct classification output instead of a meter-style result
- Auto location request with nearby industry matching
- WhatsApp pickup request preview tied to the selected industry's phone number
- Industry acceptance, rejection, and collection completion flow
- Pollution-controlled dashboard driven by completed pickups
- LocalStorage-backed mock database so the full flow works without a backend

## Files

- `index.html`: app shell and templates
- `styles.css`: visual system and responsive layout
- `app.js`: application state, matching logic, dashboards, and request lifecycle

## Demo accounts

- User: `user@ecoconnect.com` / `demo123`
- Industry: `plastics@ecoconnect.com` / `industry123`

## Running locally

Use npm:

```powershell
cd "C:\Users\hp\Documents\New project"
npm start
```

Then open `http://localhost:3000`.

You can still open `index.html` directly in a browser if you want, but `npm start` is now the default local run command.

## WhatsApp request flow

EcoConnect now asks for user consent and then opens WhatsApp with a prefilled message to the selected industry's number.

Notes:

- The message is sent from the user's own WhatsApp account after consent.
- Industry phone numbers in the app should stay in international format like `+919810001111`.
- No WhatsApp Business API setup is required for this MVP flow.
- The user still needs WhatsApp available on their device or browser in order to complete the send.

## EcoSavvy integration note

The AI segregation screen is intentionally shaped as an integration point for the EcoSavvy model referenced by the user. The current prototype uses filename-based inference so the experience is testable offline, but the result card is already structured to swap in a real inference response and display the detected category directly.

## Recommended next backend steps

1. Replace the localStorage store with a real database such as Supabase, Firebase, or PostgreSQL.
2. Expose the EcoSavvy classifier through an API endpoint and return category, confidence, and remediation guidance.
3. Connect the request lifecycle to the WhatsApp Business API later if you want server-side delivery or webhook callbacks.
4. Add authenticated location-aware industry onboarding so each industry manages its own service area and supported waste categories.
