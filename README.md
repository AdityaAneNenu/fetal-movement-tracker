# Daily Fetal Movement Tracker

A React Native mobile application for tracking fetal movements (kicks) with **automatic detection using the device's accelerometer**. Built with Expo, TypeScript, and React Navigation.

## 📱 Features

- **Automatic Kick Detection**: Uses accelerometer to detect phone movements as kicks (no manual tapping!)
- **Precise Timer**: Tracks duration to reach 10 kicks with MM:SS format
- **Local Storage**: All records persist using AsyncStorage
- **Dark Mode**: Full theme support with user preference persistence
- **Record History**: View all past sessions with detailed summaries
- **Information Guide**: 6-step instructions for proper fetal movement tracking
- **Clean UI**: Matches Figma design specifications exactly
- **Record Details**: Tap any record to view full summary with kick count and duration

## Project Structure

```
fetal-movement-tracker/
├── src/
│   ├── screens/
│   │   ├── HomeScreen.tsx          # Displays list of past records
│   │   └── CounterScreen.tsx       # Timer and kick counter interface
│   ├── components/
│   │   └── InfoBottomSheet.tsx     # Information modal with instructions
│   ├── services/
│   │   └── RecordService.ts        # AsyncStorage data management
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces
│   └── utils/
│       └── helpers.ts              # Utility functions for formatting
├── App.tsx                          # Main app component with navigation
├── app.json                         # Expo configuration
├── package.json                     # Dependencies
└── README.md                        # This file
```

## 💾 Data Structure

### FetaMovementRecord Interface

```typescript
interface FetaMovementRecord {
  id: string;                    // Unique identifier (timestamp-based)
  date: string;                  // Format: "DD MMM YYYY" (e.g., "30 Dec 2025")
  time: string;                  // Format: "HH:MM" (e.g., "14:32")
  durationMinutes: number;       // Minutes taken to reach 10 kicks
  durationSeconds: number;       // Remaining seconds
  kickCount: number;             // Total kicks detected (always 10)
  timestamp: number;             // Unix timestamp for sorting
}
```

### Storage Implementation

- **Key**: `@fetal_movement_records`
- **Format**: JSON string array
- **Location**: AsyncStorage (local device storage)
- **Persistence**: Survives app restarts and updates

## 📚 Libraries Used

| Library | Version | Purpose |
|---------|---------|---------|
| react-native | 0.74.1 | Core mobile framework |
| expo | ~51.0.0 | Development platform |
| @react-navigation/native | ^6.1.17 | Navigation system |
| @react-navigation/native-stack | ^6.9.26 | Stack navigator |
| @react-native-async-storage/async-storage | ^1.24.0 | Local data storage |
| react-native-modal | ^13.0.1 | Bottom sheet modals |
| expo-sensors | ^15.0.8 | **Accelerometer for automatic kick detection** |
| react-native-safe-area-context | ^4.10.1 | Safe area handling |
| react-native-screens | ^3.31.1 | Native screen optimization |
| typescript | ^5.3.3 | Type safety |

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Expo Go app on your mobile device

### Steps

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Assignment
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start --tunnel
   ```

4. **Run on Device**
   - Install **Expo Go** from Play Store (Android) or App Store (iOS)
   - Scan the QR code shown in terminal
   - App will load on your device

## 🎮 How to Use

### Home Screen
- View all previously saved tracking sessions
- Each record shows date, time, and duration
- **Tap any record** to view detailed summary with kick count
- Tap "Record fetal movement" to start new session
- Toggle dark mode using the switch in header
- Records sorted by date (newest first)

### Counter Screen
1. **Tap info icon (ℹ)** to view instructions
2. **Tap the square button** to start recording
3. **Shake/move your phone** - each movement counts as a kick
4. Timer starts automatically and displays MM:SS format
5. Recording auto-stops at 10 kicks
6. **Tap "Save"** to store the session
7. Tap back arrow to return (shows warning if recording active)

### Record Detail Screen
- Shows complete summary: date, time, duration, kick count
- Accessible by tapping any record on Home Screen
- Displays formatted information clearly

### Automatic Kick Detection

**How It Works:**
```typescript
// Detection Parameters
KICK_THRESHOLD = 1.5      // Acceleration magnitude threshold
KICK_COOLDOWN = 800       // Minimum ms between kicks

// Algorithm
acceleration = √(x² + y² + z²)
if (acceleration > KICK_THRESHOLD && 
    time_since_last_kick > KICK_COOLDOWN) {
  registerKick()
}
```

**To Simulate Kicks:**
- Shake the phone gently
- Move phone side to side
- Tilt phone forward/backward
- Quick wrist movements
- Each movement above threshold = 1 kick

## 📦 Building APK for Android

### Method 1: Using EAS Build (Recommended)

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure EAS
eas build:configure

# Build Production APK
eas build -p android --profile production

# Or Development Build
eas build -p android --profile development
```

The APK will be available in your EAS dashboard after build completes.

### Method 2: Local Build

```bash
# Generate Android project
npx expo prebuild --platform android

# Build APK
cd android
./gradlew assembleRelease

# APK Location
# android/app/build/outputs/apk/release/app-release.apk
```

## 🧪 Testing Checklist

### Functionality Tests
- ✅ Home screen loads with empty/existing records
- ✅ Navigate to counter screen
- ✅ Timer starts when recording begins
- ✅ **Accelerometer detects phone movements as kicks**
- ✅ Counter increments automatically on shake
- ✅ Timer displays in MM:SS format
- ✅ Auto-stops at 10 kicks
- ✅ Saves record with correct data
- ✅ Saved records appear on home screen
- ✅ **Records persist after app restart**
- ✅ **Tap record shows detail screen with kick count**
- ✅ Info modal opens and closes
- ✅ Can discard recording with confirmation
- ✅ Back navigation works correctly
- ✅ Dark mode toggles and persists

### Data Persistence Tests
- ✅ Records survive app force close
- ✅ Records survive phone restart
- ✅ Multiple records save correctly
- ✅ Records sorted by timestamp
- ✅ No data corruption on multiple saves

### UI/UX Tests
- ✅ Matches Figma design (no extra emojis)
- ✅ Square button with play/stop icons
- ✅ Responsive touch targets
- ✅ Smooth animations
- ✅ Dark mode looks good
- ✅ Text is readable in both themes

## 🔧 Configuration

### Adjust Accelerometer Sensitivity

In `src/screens/CounterScreen.tsx`:

```typescript
const KICK_THRESHOLD = 1.5;  // Lower = more sensitive (e.g., 1.2)
const KICK_COOLDOWN = 800;   // Higher = slower detection (e.g., 1000)
```

## 📋 Key Assumptions

1. **Kick Detection**: Phone movement simulates fetal kicks (for demo)
2. **Target**: Always tracking for 10 kicks (medical standard)
3. **Timer Limit**: Maximum 10 minutes per session (safety)
4. **Accelerometer**: Available on all modern devices
5. **Permissions**: Accelerometer needs no special permissions
6. **Storage**: AsyncStorage sufficient for years of data (~6MB limit)
7. **Single Session**: One active recording at a time
8. **Offline Only**: No backend/cloud sync required
9. **Date Format**: Uses device locale for display
10. **Auto-Start**: Timer starts when recording begins

## 🎨 Design Decisions

### 1. Automatic Kick Detection
**Decision**: Use accelerometer instead of manual button tapping  
**Reason**: More realistic simulation, better user experience, demonstrates sensor integration

### 2. Dark Mode Implementation
**Decision**: Full theme system with Context API  
**Reason**: Modern UX standard, reduces eye strain, shows state management skills

### 3. Record Detail Screen
**Decision**: Separate screen for full record summary  
**Reason**: Better information hierarchy, cleaner navigation, shows multi-screen architecture

### 4. TypeScript
**Decision**: Use TypeScript instead of plain JavaScript  
**Reason**: Type safety, better IDE support, easier maintenance, demonstrates best practices

### 5. AsyncStorage over SQLite
**Decision**: Use AsyncStorage for data persistence  
**Reason**: Simpler implementation, sufficient for data volume, no complex queries needed

## 🏗️ Architecture

```
Assignment/
├── App.tsx                          # Root with navigation & theme
├── src/
│   ├── context/
│   │   └── ThemeContext.tsx         # Dark mode state management
│   ├── screens/
│   │   ├── HomeScreen.tsx           # Records list
│   │   ├── CounterScreen.tsx        # Tracking with accelerometer
│   │   └── RecordDetailScreen.tsx   # Individual record summary
│   ├── components/
│   │   └── InfoBottomSheet.tsx      # Instructions modal
│   ├── services/
│   │   └── RecordService.ts         # AsyncStorage CRUD
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces
│   └── utils/
│       └── helpers.ts               # Date/time formatting
├── app.json                         # Expo configuration
├── package.json                     # Dependencies
└── tsconfig.json                    # TypeScript config
```

## 🚀 Future Enhancements

- [ ] Weekly/monthly statistics and trends
- [ ] Export data to CSV/PDF
- [ ] Push notifications for tracking reminders
- [ ] Multiple pregnancy profiles
- [ ] Cloud backup/sync
- [ ] Haptic feedback on kick detection
- [ ] Graphs and data visualizations
- [ ] Share records with doctor

## 📄 License

This project is created for assignment purposes.

---

**Built with ❤️ using React Native, Expo & TypeScript**

- Export records as CSV/PDF
- Push notifications for tracking reminders
- Charts and statistics dashboard
- Dark mode support
- Multi-language support
- Backup to cloud storage

## License

This project is provided for internship assessment purposes.

## Support

For issues or questions, please refer to the project documentation or contact the development team.
