# EcoConnect

EcoConnect is a React Native CLI + Node/Express + MongoDB prototype for waste pickup coordination between users and industries.

## Structure

- `frontend`: Android-focused React Native CLI client
- `backend`: Express API with MongoDB models and pickup workflows

## Frontend highlights

- Separate pages for login, signup, AI segregation, manual waste selection, location permission, nearby industries, pickup request tracking, user dashboard, industry inbox, and industry dashboard
- `react-native-paper` for UI, floating labels through Paper `TextInput`, avatars after login through `Avatar.Text`
- `react-native-vector-icons` Font Awesome 5 usage
- Lottie animations configured on every major screen

## Backend highlights

- JWT auth for `user` and `industry` roles
- Nearby industry discovery using waste type + user coordinates
- Pickup request lifecycle: `pending -> accepted/rejected -> completed`
- WhatsApp deep-link generation tied to the selected industry's number, with acceptance/rejection handled inside the industry-facing app interface
- Pollution-controlled dashboard metrics based on completed pickups

## Important note about AI segregation

The backend includes an `ecoSavvyService` adapter shaped for the EcoSavvy model integration, but it currently uses a fallback classifier based on the uploaded filename. Replace that service with the actual inference pipeline from the referenced repository for production-quality waste recognition.

## Run backend

1. Copy `backend/.env.example` to `backend/.env`
2. Install dependencies in `backend`
3. Start MongoDB
4. Optional: run `npm run seed`
5. Run `npm run dev`

## Run frontend

1. Install dependencies in `frontend`
2. Ensure the Android emulator can reach the backend at `10.0.2.2:5000`
3. Run `npm run android`

## Suggested next step

Initialize or verify the native Android shell in `frontend/android` with your local React Native CLI environment, then install the declared dependencies before building the APK in Android Studio.
