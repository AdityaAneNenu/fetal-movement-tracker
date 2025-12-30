# Quick Start & Troubleshooting Guide

## 🚀 Quick Start

### Option 1: Scan QR Code
1. Open **Expo Go** app on your Android device
2. Tap **"Scan QR code"**
3. Scan the QR code shown in the terminal
4. Wait for app to load

### Option 2: Manual URL Entry
1. Open **Expo Go** app on your Android device
2. Tap the URL bar at the bottom
3. Enter: `exp://y1s87rw-anonymous-8081.exp.direct`
4. Tap "Connect"

### Option 3: Command Line
In the terminal where Metro is running, press **'a'** to open on Android

---

## ⚠️ Common Issues & Solutions

### Issue 1: App Shows Blank/White Screen
**Cause**: Theme context error or caching issue

**Solutions**:
1. In the terminal, press **'r'** to reload the app
2. Or close the app completely on your device and reopen
3. Or in terminal, press **Ctrl+C** to stop Metro, then run:
   ```bash
   npx expo start --tunnel --clear
   ```

---

### Issue 2: "useTheme must be used within ThemeProvider" Error
**Cause**: App is using cached bundle

**Solution**:
1. Stop Metro bundler (Ctrl+C in terminal)
2. Clear cache and restart:
   ```bash
   npx expo start --tunnel --clear
   ```
3. Or shake your device and tap "Reload"

---

### Issue 3: App Won't Connect to Metro
**Cause**: Network connectivity or tunnel issues

**Solution**:
1. Check that terminal shows "Tunnel ready" message
2. Check your device has internet connection
3. Try scanning the QR code again
4. Or restart Metro:
   ```bash
   # Stop all node processes
   Get-Process -Name "node" | Stop-Process -Force
   
   # Restart Metro with tunnel
   npx expo start --tunnel
   ```

---

### Issue 4: "Port 8081 is being used" Error
**Cause**: Another Metro bundler is running

**Solution**:
```bash
# Stop all node processes
Get-Process -Name "node" | Stop-Process -Force

# Start fresh
npx expo start --tunnel
```

---

### Issue 5: Dark Mode Not Working
**Cause**: Context not initialized properly

**Solution**:
1. Force close the app on your device
2. In terminal, reload Metro:
   ```bash
   npx expo start --tunnel --clear
   ```
3. Reopen app on device
4. Try toggling dark mode (moon/sun icon in header)

---

### Issue 6: Timer Not Starting
**Cause**: JavaScript issue or state problem

**Solution**:
1. Press **'r'** in terminal to reload
2. Or shake device → tap "Reload"
3. Check terminal for any error messages

---

### Issue 7: Records Not Saving
**Cause**: AsyncStorage permission or error

**Solution**:
1. Check terminal logs for errors
2. Try saving again
3. If still failing, restart app:
   ```bash
   # In terminal
   npx expo start --tunnel --clear
   ```
4. Make sure you tap "Save" button, not back button

---

### Issue 8: Can't See Saved Records
**Cause**: Data loading issue or navigation problem

**Solution**:
1. Pull down to refresh (if swipe-to-refresh is enabled)
2. Navigate away and back to Home Screen
3. Or press **'r'** in terminal to reload app
4. Check terminal logs for errors

---

### Issue 9: Info Modal Won't Open
**Cause**: Modal library not loaded

**Solution**:
1. Tap the ℹ️ icon in Counter Screen header
2. If nothing happens, reload app (press 'r' in terminal)
3. Check terminal for errors

---

### Issue 10: App Crashes on Android
**Cause**: Various possible causes

**Solution**:
1. Check terminal for error stack trace
2. Clear app data on device:
   - Settings → Apps → Expo Go → Storage → Clear Data
3. Restart Metro with clear cache:
   ```bash
   npx expo start --tunnel --clear
   ```
4. Reinstall Expo Go app if needed

---

## 🛠️ Development Commands

### Start Metro Bundler (Normal)
```bash
npm start
# or
npx expo start
```

### Start with Tunnel (Recommended for connectivity issues)
```bash
npx expo start --tunnel
```

### Start with Clear Cache
```bash
npx expo start --clear
# or with tunnel
npx expo start --tunnel --clear
```

### Open on Android
```bash
# Press 'a' when Metro is running
# or
npx expo start --android
```

### Reload App
```bash
# Press 'r' when Metro is running
```

### Stop Metro
```bash
# Press Ctrl+C in terminal
```

### Kill All Node Processes
```bash
Get-Process -Name "node" | Stop-Process -Force
```

---

## 🔍 Debugging Tips

### View Logs in Terminal
- All console.log() statements appear in the terminal
- Error stack traces show in red
- Warnings show in yellow

### View Logs on Device
1. Shake device
2. Tap "Show Dev Menu"
3. Tap "Debug Remote JS"
4. Opens Chrome DevTools for debugging

### Check Metro Status
Look for these messages in terminal:
- ✅ "Tunnel connected" - Good
- ✅ "Tunnel ready" - Good
- ✅ "Metro waiting on exp://..." - Good
- ✅ "Android Bundled XXXms" - App is loading
- ❌ "Error: ..." - Problem detected

---

## 📱 Device Requirements

### Android:
- Android 5.0 (Lollipop) or higher
- Expo Go app installed from Play Store
- Internet connection (for tunnel mode)

### iOS (if needed):
- iOS 13.0 or higher
- Expo Go app installed from App Store
- Camera app (to scan QR code)

---

## 📂 Project Structure Quick Reference

```
Assignment/
├── App.tsx                    # Root with ThemeProvider
├── src/
│   ├── context/
│   │   └── ThemeContext.tsx   # Dark mode state
│   ├── screens/
│   │   ├── HomeScreen.tsx     # List of records
│   │   └── CounterScreen.tsx  # Timer & counter
│   ├── components/
│   │   └── InfoBottomSheet.tsx # Instructions modal
│   ├── services/
│   │   └── RecordService.ts   # AsyncStorage CRUD
│   ├── types/
│   │   └── index.ts           # TypeScript types
│   └── utils/
│       └── helpers.ts         # Formatting functions
```

---

## 🎯 Testing Checklist

- [ ] App launches without errors
- [ ] Home screen displays properly
- [ ] Can navigate to Counter screen
- [ ] Timer starts and counts up
- [ ] Can count kicks (button tap)
- [ ] Progress shows "X / 10 kicks"
- [ ] Can save session
- [ ] Record appears on Home screen
- [ ] Dark mode toggle works (moon/sun icon)
- [ ] Theme persists after reload
- [ ] Info modal opens and closes
- [ ] Can scroll info modal content
- [ ] Back button works (with confirmation if recording)

---

## 💡 Pro Tips

1. **Keep Terminal Open**: Always keep the Metro bundler terminal open while testing
2. **Watch Logs**: Monitor terminal output for errors and warnings
3. **Reload Often**: Press 'r' in terminal to reload app after fixes
4. **Clear Cache**: Use `--clear` flag if seeing strange behavior
5. **Check Internet**: Tunnel mode requires internet on both device and computer
6. **Force Quit**: If app freezes, force quit on device and restart

---

## 📞 Need More Help?

### Check These Files:
- `IMPLEMENTATION_SUMMARY.md` - Complete feature list
- `README.md` - Project overview
- `ARCHITECTURE.md` - Technical details
- `package.json` - Dependencies list

### Common Error Messages:

**"useTheme must be used within a ThemeProvider"**
→ Clear cache and reload (see Issue #2)

**"Port 8081 is being used"**
→ Kill node processes (see Issue #4)

**"Failed to download remote update"**
→ Use tunnel mode: `npx expo start --tunnel`

**"java.net.ConnectException"**
→ Use tunnel mode instead of local IP

**"Module not found"**
→ Run `npm install` to install dependencies

---

## ✅ App is Working When You See:

In Terminal:
- "Tunnel connected"
- "Tunnel ready"
- "Metro waiting on exp://..."
- No red error messages

On Device:
- Home screen with header "DFM (Kick counter)"
- Moon/Sun toggle icon visible
- "Record fetal movement" button
- Can navigate to Counter screen
- Timer and counter work
- Records save and appear in list

---

## 🎉 You're All Set!

If everything above works, your Daily Fetal Movement Tracker is fully functional!

Enjoy tracking fetal movements with dark mode support! 🌙✨
