# Developer Setup Guide

## Quick Start

### 1. Initial Setup

```bash
# Navigate to project directory
cd e:\Assignment

# Install dependencies
npm install

# Start Expo development server
npm start
```

### 2. Running on Device/Emulator

**For Android:**
```bash
# In the Expo CLI, press 'a' or run:
npm run android
```

**For iOS:**
```bash
# Requires macOS with Xcode
npm run ios
```

**For Web (testing only):**
```bash
npm run web
```

## Project Architecture

### Screens
- **HomeScreen**: Lists all saved fetal movement records
- **CounterScreen**: Interactive interface for counting kicks with timer

### Core Services
- **RecordService**: Manages all AsyncStorage operations for CRUD on records

### Components
- **InfoBottomSheet**: Modal component displaying step-by-step instructions

### Utilities
- **helpers.ts**: Formatting and utility functions (time, date, IDs)

## Key Implementation Details

### Timer Logic
- Timer starts automatically when first kick is counted
- Uses system clock for accuracy (Date.now())
- Updates every 100ms for balance between accuracy and performance
- Auto-stops at 10 minutes (600 seconds) as safety measure

### Data Persistence
- Uses `@react-native-async-storage/async-storage` for local storage
- Data stored as JSON array sorted by timestamp (newest first)
- Survives app restart automatically
- Key: `@fetal_movement_records`

### Navigation
- React Navigation with Stack Navigator
- Screen-to-screen navigation without bottom tabs
- Modal for information display

## Testing the App

### Test Case 1: Basic Recording
1. Launch app on home screen
2. Tap "Record fetal movement"
3. Tap the counter circle 10 times
4. Verify timer runs and counter increments
5. Tap Save
6. Return to home screen
7. Verify record appears in the list

### Test Case 2: Data Persistence
1. Create a record as above
2. Force close the app (Android: go to settings > apps > force stop)
3. Relaunch the app
4. Verify the saved record still appears on home screen

### Test Case 3: Information Modal
1. Go to Counter screen
2. Tap the info icon (ℹ)
3. Verify all 6 steps are displayed
4. Swipe down or tap "Got it" to close
5. Verify it closes properly

### Test Case 4: Discard Recording
1. Go to Counter screen
2. Count 3 kicks
3. Tap back arrow
4. Verify alert asking to confirm discard
5. Tap "Discard"
6. Verify counter resets

## Building APK for Android

### Option 1: Using Expo (Recommended)

```bash
# Login to Expo account (if you have one)
expo login

# Build the APK
expo build:android

# Watch build progress
# When complete, download APK from Expo dashboard
```

### Option 2: Using EAS (Modern approach)

```bash
# Install EAS CLI
npm install -g eas-cli

# Build for Android
eas build --platform android --type apk

# Download from EAS dashboard
```

### Option 3: Development APK

```bash
# Create a debug APK for quick testing
npm run android
# This deploys directly to connected device/emulator
```

## Debugging

### Enable Debug Mode
1. In Expo CLI, press 'd' during development
2. This opens React Native Debugger

### View Console Logs
```bash
npm start
# Logs appear in terminal output
```

### AsyncStorage Debugging
```bash
# Add this temporary code to view stored data:
import AsyncStorage from '@react-native-async-storage/async-storage';

AsyncStorage.getItem('@fetal_movement_records').then(data => {
  console.log('Stored records:', JSON.parse(data));
});
```

## Code Style & Conventions

- **TypeScript**: Strict mode enabled
- **Components**: Functional components with hooks
- **Navigation**: React Navigation (v6)
- **Styling**: StyleSheet API
- **Naming**: camelCase for variables, PascalCase for components

## Troubleshooting

### "Module not found" error
```bash
# Clear cache and reinstall
rm -rf node_modules
npm install
npm start -- --clear
```

### AsyncStorage showing null/empty
- Check if `@fetal_movement_records` key exists in AsyncStorage
- Verify `RecordService.saveRecord()` is being called
- Check Android/iOS specific permissions

### Timer not starting
- Ensure `isRunning` state is set to true
- Verify `startTimeRef.current` is initialized
- Check browser console for errors

### APK build fails
- Ensure Expo account is properly authenticated
- Update Expo CLI: `npm install -g expo-cli@latest`
- Check internet connection stability

## Git Repository Setup

```bash
# Initialize git (if not already done)
git init

# Add remote
git remote add origin <your-github-repo-url>

# Commit initial code
git add .
git commit -m "Initial commit: Daily Fetal Movement Tracker"

# Push to GitHub
git push -u origin main
```

## Submission Checklist

- [ ] Code is clean and well-commented
- [ ] All features working as per requirements
- [ ] README.md is complete with run instructions
- [ ] GitHub repository is public and contains all code
- [ ] Screen recording demonstrating all features
- [ ] APK file built and tested on Android device
- [ ] Data persists correctly after app restart
- [ ] No console errors during normal usage

## Additional Resources

- [React Native Documentation](https://reactnative.dev/)
- [Expo Documentation](https://docs.expo.dev/)
- [React Navigation Docs](https://reactnavigation.org/)
- [AsyncStorage Guide](https://react-native-async-storage.github.io/async-storage/)
