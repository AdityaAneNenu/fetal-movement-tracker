# Getting Started in 5 Minutes ⚡

A super quick guide to get the app running on your machine.

## Prerequisites (1 minute)

Ensure you have:
- Node.js v16+ installed
- npm installed

```bash
node --version  # Should be v16 or higher
npm --version   # Should be v7 or higher
```

If not, download from [nodejs.org](https://nodejs.org)

## Install & Run (3 minutes)

```bash
# Navigate to project
cd e:\Assignment

# Install dependencies (this might take 2 minutes)
npm install

# Start development server
npm start
```

You'll see:
```
expo-cli output...
Press 'a' for Android
Press 'i' for iOS
Press 'w' for web
...
```

## Test (1 minute)

Press `a` for Android (or `i` for iOS on Mac):

1. App launches on emulator/device
2. You see the Home Screen with "Record fetal movement" button
3. Tap the button → Goes to Counter Screen
4. Tap the black circle 10 times → Timer starts and counts
5. After 10 taps → Timer shows elapsed time
6. Tap "Save" → Returns to Home Screen
7. You should see your record in the list!

Done! ✅

## Quick Troubleshooting

**"Command not found" errors**
```bash
npm install -g expo-cli
```

**"Module not found"**
```bash
npm install
npm start -- --clear
```

**Port already in use**
```bash
# Kill process on port 19000
# Or just run with different port
npm start -- --tunnel
```

## Next Steps

- Read [README.md](README.md) for full documentation
- Check [QUICK_REFERENCE.md](QUICK_REFERENCE.md) for all commands
- Follow [SETUP.md](SETUP.md) for detailed setup
- Review [ARCHITECTURE.md](ARCHITECTURE.md) for code understanding

## Building APK

When ready to submit:

```bash
npm install -g eas-cli
eas build --platform android --type apk
```

Then download from EAS dashboard.

---

**That's it! You're running the Daily Fetal Movement Tracker.** 🎉
