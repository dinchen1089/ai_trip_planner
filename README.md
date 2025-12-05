# TripPlannerAI

TripPlannerAI is a mobile-first React Native application that leverages Generative AI (ChatGPT API) to create personalized, day-by-day travel itineraries. The application features local data persistence, sophisticated state management, and high-performance UI animations.

## Screenshots

## Screenshots

| Home Screen | Result| Details|
|-------------|------------------|---------------------|
| ![Home](<Simulator Screenshot - iPhone 17 Pro - 2025-12-05 at 21.40.43.png>) | ![Results](<Simulator Screenshot - iPhone 17 Pro - 2025-12-05 at 21.41.00.png>) | ![Details](<Simulator Screenshot - iPhone 17 Pro - 2025-12-05 at 21.41.27.png>)|

| WishList | Settings| Dark Mode|
|------------------|--------------|----------|
| 
![WishList](<Simulator Screenshot - iPhone 17 Pro - 2025-12-05 at 21.41.14.png>) | ![Settings](<Simulator Screenshot - iPhone 17 Pro - 2025-12-05 at 21.42.09.png>) | ![Dark Mode](<Simulator Screenshot - iPhone 17 Pro - 2025-12-05 at 21.41.39.png>) |
## Technical Stack

- **Framework:** React Native (TypeScript)
- **AI Engine:** ChatGPT
- **State Management:** Zustand
- **Local Database:** WatermelonDB (SQLite)
- **Navigation:** React Navigation (Native Stack)
- **Animations:** React Native Reanimated
- **Graphics & Effects:** React Native Skia (Canvas-based rendering)
- **UI Components:** Custom components using React Native StyleSheet
- **Icons:** React Native Vector Icons (MaterialCommunityIcons, Ionicons)

## Features

- **AI Itinerary Generation:** Generates multi-day trips based on destination, budget, group size, and interests using the open ai gpt model.
- **Offline Persistence:** Saves wishlisted trips and application settings locally using WatermelonDB.
- **Dynamic Settings:** Allows users to configure API Keys, switch between AI models, and add custom model IDs at runtime.
- **Theming:** Full Dark/Light mode support handled via Zustand and persisted preferences.
- **Performance:** Optimized list rendering (FlatList) and Skia-based skeleton loaders for smooth loading states.
- **Search & Filter:** Local search capability for saved trips and category filtering for itinerary activities.

## Project Structure

The codebase follows a modular, domain-driven structure located in the `src` directory:

- **src/api.ts:** Handles interaction with the OPEN AI APIand response parsing.
- **src/components:** Reusable UI components (e.g., SkeletonLoader).
- **src/data:** Mock data for testing and development.
- **src/db:** WatermelonDB schema definitions, models (TripModel, SettingsModel), and database initialization.
- **src/navigation:** Navigation configuration and routing.
- **src/screens:** Feature-specific screens (Home, Result, Details, Wishlist).
- **src/store:** Global state management stores (Settings, Theme, Wishlist).
- **src/theme:** Color palette definitions.
- **src/types:** TypeScript interfaces for API responses and Navigation props.

## Prerequisites

- Node.js (>= 18)
- React Native CLI
- Android Studio (for Android) or Xcode (for iOS)
- CocoaPods (for iOS)
- Open AI API Key

## Installation

1. Clone the repository:
   git clone [repository-url]
   cd TripPlannerAI

2. Install dependencies:
   npm install

3. Install iOS dependencies (Mac only):
   cd ios && pod install && cd ..

## Database Setup

This project uses WatermelonDB with JSI. 

- **Android:** Ensure CMake and NDK are configured in your SDK manager if required by your specific React Native version.
- **iOS:** WatermelonDB links automatically via CocoaPods.

## Running the Application

**Android:**
npm run android

**iOS:**
npm run ios

## Configuration

### API Key
The application requires a valid OPAN AI API Key to function.
1. Launch the app.
2. Tap the Settings (gear) icon in the header.
3. Enter your API Key in the "API Configuration" section.
4. The key is encrypted and stored locally in the device's SQLite database.

### Testing
To test the UI without consuming API credits, enter "Test" as the destination in the Home Screen. This will load a pre-defined mock itinerary for Kyoto, Japan.

## Troubleshooting

**Issue: "View config getter callback for component..."**
This usually occurs if the native dependencies for Reanimated or Skia are not linked correctly.
- Solution: Rebuild the native app (`npm run android` or `npm run ios`). Cleaning the build folder (`cd android && ./gradlew clean`) may also help.

**Issue: Database errors**
If you modify the schema in `src/db/schema.ts`, ensure you increment the `version` number to trigger a migration or reinstall the app to reset the database.
