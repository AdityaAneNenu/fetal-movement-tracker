# Quick Reference Guide

## Essential Commands

### Initial Setup
```bash
cd e:\Assignment
npm install
```

### Development
```bash
npm start              # Start Expo CLI (then press 'a' for Android or 'i' for iOS)
npm run android        # Run on Android device/emulator
npm run ios           # Run on iOS (Mac only)
npm run web           # Run web version for testing
```

### Building
```bash
expo login            # Login to Expo account
expo build:android    # Build APK (traditional)
eas build --platform android --type apk  # Build with EAS (modern)
```

### Debugging
```bash
npm start -- --clear  # Clear cache and restart
```

## Project Structure Cheat Sheet

| File | Purpose |
|------|---------|
| `App.tsx` | Root component with navigation |
| `src/screens/HomeScreen.tsx` | Record list view |
| `src/screens/CounterScreen.tsx` | Timer and counter |
| `src/components/InfoBottomSheet.tsx` | Instructions modal |
| `src/services/RecordService.ts` | Data persistence |
| `src/types/index.ts` | TypeScript interfaces |
| `src/utils/helpers.ts` | Utility functions |
| `README.md` | Main documentation |
| `SETUP.md` | Development guide |
| `ARCHITECTURE.md` | System design |

## File Locations for Common Tasks

### To modify...

**UI Styling**
- Home layout: `src/screens/HomeScreen.tsx` (styles object)
- Counter layout: `src/screens/CounterScreen.tsx` (styles object)
- Modal styling: `src/components/InfoBottomSheet.tsx` (styles object)

**Data/Logic**
- Save/load data: `src/services/RecordService.ts`
- Data structure: `src/types/index.ts`
- Helper functions: `src/utils/helpers.ts`

**Navigation**
- Routes and screens: `App.tsx`

**Configuration**
- Expo settings: `app.json`
- TypeScript: `tsconfig.json`
- Dependencies: `package.json`

## Key Features Quick Test

**Save a Record**
1. `npm start`
2. Press 'a' (Android)
3. Tap "Record fetal movement"
4. Tap counter 10 times
5. Tap "Save"
6. Verify record appears on home screen

**Test Data Persistence**
1. Create a record (see above)
2. Force close app (settings > apps > force stop)
3. Reopen app
4. Record should still be visible

**Test Information Modal**
1. In Counter screen
2. Tap "ℹ" button
3. Should show 6-step instructions
4. Swipe down or tap "Got it" to close

**Test Discard Flow**
1. In Counter screen
2. Tap counter a few times (e.g., 3 kicks)
3. Tap back arrow
4. Should show confirmation dialog
5. Tap "Discard"
6. Should return without saving

## Data Storage

**Storage Key**: `@fetal_movement_records`

**Data Format**: JSON array of records
```json
[
  {
    "id": "record_1234_abc",
    "date": "2025-10-12",
    "time": "09:30",
    "durationMinutes": 12,
    "durationSeconds": 45,
    "timestamp": 1728561000000
  }
]
```

## Package Versions

Key dependencies (from package.json):
- React Native: 0.74.1
- Expo: ^51.0.0
- React Navigation: ^6.1.17
- AsyncStorage: ^1.21.1
- React Native Modal: ^13.0.1

## Useful npm Scripts

| Command | Purpose |
|---------|---------|
| `npm start` | Start Expo CLI |
| `npm run android` | Build and run on Android |
| `npm run ios` | Build and run on iOS |
| `npm run web` | Run web version |
| `npm install` | Install all dependencies |

## Environment Variables

Currently none required. Optional future use in `.env` file:
- `API_BASE_URL` - for backend integration
- `DEBUG_MODE` - for debug logging
- `ENABLE_CLOUD_SYNC` - for cloud features

See `.env.example` for template.

## Git Commands for Submission

```bash
git init                                    # Initialize repo
git add .                                   # Stage all files
git commit -m "Initial commit: App"         # Commit
git remote add origin <repo-url>            # Add remote
git push -u origin main                     # Push to GitHub
```

## Troubleshooting Quick Links

| Issue | Solution |
|-------|----------|
| Module not found | `npm install` then `npm start -- --clear` |
| Port already in use | Kill process on port 19000 or use different port |
| AsyncStorage empty | Check key name in RecordService |
| Timer not working | Check console for errors in CounterScreen.tsx |
| App won't build | Update Expo: `npm install -g expo-cli@latest` |

## Files to Read First

1. **README.md** - Overview and features
2. **COMPLETION_SUMMARY.md** - What's been done
3. **SETUP.md** - How to run it
4. **ARCHITECTURE.md** - How it works

## Key Code Locations

**Timer Logic**: `src/screens/CounterScreen.tsx` lines 10-60
**Save Record**: `src/screens/CounterScreen.tsx` lines 80-110
**Load Records**: `src/screens/HomeScreen.tsx` lines 30-45
**Storage Operations**: `src/services/RecordService.ts`
**Data Types**: `src/types/index.ts`

## Remember

- This is a local-only app (no backend needed)
- All data stored in AsyncStorage
- Records persist across app restarts
- Timer is accurate to 100ms
- App auto-stops at 10 kicks or 10 minutes

---

**For detailed information, refer to the markdown files in the project root:**
- README.md - Main documentation
- SETUP.md - Development setup
- ARCHITECTURE.md - System design
- COMPLETION_SUMMARY.md - Project status
