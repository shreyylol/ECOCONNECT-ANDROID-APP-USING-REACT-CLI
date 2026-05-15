# EcoConnect Frontend

This is a React Native CLI Android app, built without Expo.

## Included

- `android/` native project
- `App.tsx` root app
- `src/` application logic
- `assets/` local animation asset
- `navigation/`, `screens/`, `components/`, `services/`, `context/` top-level folders

## Main dependencies

- `react-native`
- `@react-navigation/*`
- `react-native-paper`
- `react-native-vector-icons`
- `lottie-react-native`
- `react-native-image-picker`
- `react-native-geolocation-service`

## Run

1. Install dependencies with `npm install`
2. Make sure the backend is running on `http://10.0.2.2:5000`
3. Configure Android SDK path in `android/local.properties`
4. Run `npx react-native run-android`
