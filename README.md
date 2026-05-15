# EcoConnect

EcoConnect is a complete two-folder mobile + API workspace built around a React Native CLI Android app and a Node.js/Express/MongoDB backend.

## Project structure

- `frontend/`: React Native CLI app in TypeScript
- `frontend/android/`: native Android project with Gradle files, manifest, Java entry points, and Android Studio-ready structure
- `backend/`: Express REST API with MongoDB models, JWT auth, request tracking, analytics, and WhatsApp deep-link logic

## Frontend features

- React Native CLI only, no Expo dependencies
- React Navigation for auth, user, and industry flows
- React Native Paper UI with floating-label `TextInput` fields
- FontAwesome5 icons with `react-native-vector-icons`
- Lottie animation on every major screen using a local JSON asset
- Separate user and industry interfaces
- AI segregation upload screen, manual waste selection, GPS permission, nearby industry discovery, industry details, request tracking, and dashboards

## Backend features

- Node.js + Express + MongoDB
- JWT authentication for `user` and `industry`
- REST APIs for auth, industries, waste requests, categories, dashboards, and ML classification
- Polling-ready request detail endpoint for live status updates
- WhatsApp pickup message generation using `wa.me` deep links
- Models for `Users`, `Industries`, `Waste Requests`, `Waste Categories`, and `Pollution Statistics`

## Android setup

1. Install Node.js 18+ and JDK 17.
2. Install Android Studio with Android SDK 34 and platform tools.
3. Copy `frontend/android/local.properties.example` to `frontend/android/local.properties` and update the SDK path.
4. From `frontend`, run `npm install`.
5. From `backend`, run `npm install`.
6. Copy `backend/.env.example` to `backend/.env`.
7. Start MongoDB locally.
8. Seed optional sample data:
   - `npm --prefix backend run seed`
   - `npm --prefix backend run seed:categories`
9. Start the backend:
   - `npm --prefix backend run dev`
10. Start the Android app:
   - `cd frontend`
   - `npx react-native run-android`

## Backend environment

`backend/.env`

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/ecoconnect
JWT_SECRET=replace-with-a-long-secret
```

## AI segregation note

`backend/src/services/ecoSavvyService.js` is shaped as the adapter point for the referenced EcoSavvy project. Because this workspace cannot fetch external repositories automatically, it currently falls back to a deterministic filename-based classifier until the real EcoSavvy inference pipeline is connected.

## Important note about Gradle wrapper

The native Android folder includes the Gradle configuration and wrapper scripts, but the binary `gradle-wrapper.jar` is not generated in this workspace. Android Studio can regenerate or sync the wrapper on first open, or you can run `gradle wrapper` locally if you already have Gradle installed.
