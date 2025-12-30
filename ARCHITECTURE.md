# Architecture & Implementation Guide

## System Overview

The Daily Fetal Movement Tracker is a React Native application with the following architecture:

```
┌─────────────────────────────────────┐
│      Navigation (React Navigation)   │
└──────────────┬──────────────────────┘
               │
       ┌───────┴────────┐
       │                │
   ┌───▼────┐      ┌───▼────┐
   │  Home  │      │Counter │
   │ Screen │      │ Screen │
   └────┬───┘      └───┬────┘
        │               │
        │          ┌────▼─────────┐
        │          │InfoBottomSheet│
        │          └────────────────┘
        │
   ┌────▼──────────────┐
   │ RecordService     │
   │ (AsyncStorage)    │
   └───────────────────┘
```

## Component Breakdown

### 1. App.tsx (Root Component)
**Responsibility**: Application entry point and navigation setup

**Key Features**:
- Initializes React Navigation with Stack Navigator
- Manages root-level navigation state
- Sets up StatusBar styling
- No async initialization (everything is lazy-loaded)

**Dependencies**:
- `@react-navigation/native`
- `@react-navigation/native-stack`

### 2. HomeScreen.tsx
**Responsibility**: Display saved records and navigate to counter

**Key Responsibilities**:
- Fetch all records from AsyncStorage on screen focus
- Display records in a scrollable FlatList
- Sort records by timestamp (newest first)
- Provide "Record fetal movement" button
- Handle loading and empty states

**State**:
```typescript
records: FetaMovementRecord[]  // Array of saved records
loading: boolean                // Loading state during fetch
```

**Hooks Used**:
- `useFocusEffect`: Reload data when screen comes into focus
- `useState`: Manage records and loading states
- `useEffect`: Handle navigation listeners

**UI Components**:
- Header with title and save button (static)
- Article card (placeholder, as per requirements)
- Record button
- FlatList for records with empty state

### 3. CounterScreen.tsx
**Responsibility**: Timer and kick counter interface

**Key Responsibilities**:
- Display and manage a timer (MM:SS format)
- Count and display fetal kicks
- Start/pause timer based on user interactions
- Auto-stop at 10 kicks
- Save or discard recordings
- Show information modal

**State**:
```typescript
kickCount: number          // Number of kicks counted (0-10)
elapsedSeconds: number     // Total elapsed time
isRunning: boolean         // Timer running state
infoModalVisible: boolean  // Info sheet visibility
```

**Refs Used**:
```typescript
timerRef: NodeJS.Timeout   // Interval timer reference
startTimeRef: number       // When the current session started
```

**Timer Logic**:
- Interval-based update every 100ms
- Calculates elapsed time from `startTimeRef` to current time
- Auto-stops at 600 seconds (10 minutes)
- Resets when user discards recording

**Auto-Stop Conditions**:
- When kick count reaches 10
- When timer reaches 10 minutes
- When user explicitly stops it

**UI States**:
- Running: Black circle with white text
- Complete (10 kicks): Gray circle with disabled state
- Timer color changes to indicate completion

### 4. InfoBottomSheet.tsx
**Responsibility**: Modal display of instruction steps

**Key Features**:
- Renders as bottom sheet modal (swipeable)
- Displays 6 numbered steps
- Scrollable content
- Close button and swipe-to-close functionality

**Props**:
```typescript
isVisible: boolean  // Controls modal visibility
onClose: () => void // Callback when closing
```

**Content**: Hardcoded 6-step instructions matching Figma design

### 5. RecordService.ts
**Responsibility**: All AsyncStorage operations

**Methods**:
- `saveRecord(record)`: Add new record to storage
- `getAllRecords()`: Fetch and sort all records
- `deleteRecord(id)`: Remove specific record
- `clearAllRecords()`: Clear all data (for testing)

**Storage Details**:
- Key: `@fetal_movement_records`
- Value: JSON stringified array of FetaMovementRecord
- Sorted by timestamp descending (newest first)

**Error Handling**: Try-catch blocks with console logging

## Data Flow

### Saving a Recording
```
CounterScreen (user taps Save)
    ↓
generateId() + formatTime()
    ↓
Create FetaMovementRecord object
    ↓
RecordService.saveRecord()
    ↓
Read existing records from AsyncStorage
    ↓
Add new record to array
    ↓
Sort by timestamp
    ↓
Write back to AsyncStorage
    ↓
Navigate to HomeScreen
    ↓
HomeScreen loads records on focus
```

### Loading Records on App Start
```
App launches
    ↓
Navigation to HomeScreen
    ↓
useFocusEffect triggered
    ↓
loadRecords() called
    ↓
RecordService.getAllRecords()
    ↓
Read from AsyncStorage
    ↓
Parse JSON
    ↓
Sort by timestamp
    ↓
Set state
    ↓
FlatList renders records
```

## State Management

### Local State Only
- No Redux or Context API used
- Each screen manages its own state
- Simple and maintainable for this scope

### State Persistence
- Only AsyncStorage-persisted data is permanent
- Component state resets on navigation
- Records reload from storage on each HomeScreen visit

## Performance Optimizations

1. **FlatList Optimization**
   - Uses `keyExtractor` for unique keys
   - `scrollEnabled={true}` for nested scrolling
   - Render item optimization

2. **Timer Efficiency**
   - Updates every 100ms (not every ms)
   - Uses ref to avoid re-renders
   - Properly cleans up interval on unmount

3. **AsyncStorage Async Operations**
   - Non-blocking async/await
   - Loading state to prevent double-fetches
   - Proper error handling

4. **Navigation Performance**
   - Stack Navigator with card animations
   - Lazy component loading via React Navigation

## Error Handling Strategy

### AsyncStorage Errors
- Wrapped in try-catch blocks
- Logged to console for debugging
- User-friendly error alerts via Alert API
- Graceful fallback to empty arrays

### Navigation Errors
- Properly handle back navigation
- Prevent unintended navigation with alerts
- Proper screen cleanup on unmount

### Data Validation
- Check for minimum values before save
- Validate record structure before storage
- Type safety via TypeScript

## Type Safety

All components use TypeScript interfaces:
- `FetaMovementRecord`: Record data structure
- `CounterState`: Timer state interface
- `HomeScreenProps` & `CounterScreenProps`: Navigation props

Benefits:
- Compile-time error checking
- Better IDE autocomplete
- Self-documenting code

## Testing Considerations

### Unit Testing
- RecordService methods can be unit tested independently
- Helpers are pure functions (easy to test)

### Integration Testing
- Test full flow: count kicks → save → load records
- Test navigation between screens
- Test data persistence across app restart

### Manual Testing
- See SETUP.md for comprehensive test cases

## Future Architecture Improvements

1. **Redux/MobX State Management**
   - If app grows with more features
   - Useful for global state sharing

2. **Custom Hooks**
   - Extract timer logic into `useTimer` hook
   - Extract record loading into `useRecords` hook

3. **Context API**
   - Share user preferences globally
   - Settings/theme management

4. **Firebase Integration**
   - Cloud backup of records
   - Cross-device sync
   - Analytics

## Security Considerations

1. **Local Data Only**: No sensitive data transmitted
2. **AsyncStorage Security**: Encrypted on iOS, plain text on Android
3. **No Authentication**: Single-user app, no login needed
4. **Privacy**: All data stored locally on device

## Code Quality Standards

- **Naming Conventions**: Descriptive, consistent
- **Code Comments**: Complex logic explained
- **Error Messages**: User-friendly and helpful
- **Code Organization**: Clear separation of concerns
- **File Structure**: Logical folder hierarchy

## Dependencies Rationale

### Core
- **react-native**: Cross-platform mobile framework
- **expo**: Development platform and build service

### Navigation
- **@react-navigation/native**: Standard navigation library
- **react-native-screens**: Performance optimized navigation

### UI
- **react-native-modal**: Rich modal/bottom sheet component
- **react-native-safe-area-context**: Handle notches and safe areas

### Storage
- **@react-native-async-storage/async-storage**: Persistent local storage

### Development
- **TypeScript**: Type safety and better tooling
- **expo-status-bar**: Status bar styling

## Deployment Pipeline

```
Code → Git Push
  ↓
Local Testing
  ↓
Build APK (Expo)
  ↓
Test on Device
  ↓
Screen Recording
  ↓
GitHub Release
```

## Maintenance Notes

- No external API calls (offline-first)
- No third-party authentication needed
- Minimal dependencies (better maintainability)
- Clear code structure (easy onboarding for new devs)
