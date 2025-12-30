# Commands to Get Started

## The Fastest Way to Run

Copy and paste this into your terminal:

```bash
cd e:\Assignment
npm install
npm start
```

Then press `a` for Android (or `i` for iOS on Mac).

---

## Step-by-Step

### 1. Install Dependencies
```bash
cd e:\Assignment
npm install
```

### 2. Start Development Server
```bash
npm start
```

### 3. Run on Device
- **Android**: Press `a` in the terminal
- **iOS**: Press `i` (Mac only)
- **Web**: Press `w` (for testing)

### 4. Stop the Server
Press `Ctrl+C` in the terminal

---

## Building for Submission

### Option 1: Using Expo CLI (Easiest)
```bash
npm install -g expo-cli
expo login
expo build:android
```

Then download APK from Expo dashboard.

### Option 2: Using EAS (Modern)
```bash
npm install -g eas-cli
eas build --platform android --type apk
```

Then download from EAS dashboard.

---

## Common Commands

| Task | Command |
|------|---------|
| **Install** | `npm install` |
| **Start** | `npm start` |
| **Run Android** | `npm run android` |
| **Run iOS** | `npm run ios` |
| **Run Web** | `npm run web` |
| **Clear Cache** | `npm start -- --clear` |
| **Build APK** | `eas build --platform android --type apk` |

---

## Troubleshooting Commands

### Clear node_modules and reinstall
```bash
rm -r node_modules
npm install
npm start -- --clear
```

### Check Node/npm versions
```bash
node --version
npm --version
```

### List installed packages
```bash
npm list
```

---

## Git Commands

### Initialize and push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Daily Fetal Movement Tracker"
git remote add origin <your-repo-url>
git push -u origin main
```

---

## Quick Reference

**Just want to run it?**
```bash
cd e:\Assignment && npm install && npm start
```

**Need help?**
- Read `00_READ_ME_FIRST.md`
- Or read `GETTING_STARTED.md`

---

That's it! 🚀
