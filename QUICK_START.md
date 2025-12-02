# ⚡ Quick Start Guide

Get your desktop app running in 5 minutes!

## 🎯 Prerequisites Check

Before starting, verify you have:

```powershell
# Check Node.js (should be v18+)
node --version

# Check npm (should be v9+)
npm --version

# Check Git
git --version
```

If any are missing, install from:

- **Node.js**: https://nodejs.org/
- **Git**: https://git-scm.com/

## 🚀 Steps to Run

### 1. Navigate to Project

```powershell
cd E:\Training\desktop-app
```

### 2. Verify Dependencies (Already Installed ✅)

Dependencies are already installed! If you need to reinstall:

```powershell
npm install
```

### 3. Start Development Mode

```powershell
npm run electron:dev
```

**What happens:**

- ✅ Vite starts on http://localhost:5173
- ✅ Electron window opens
- ✅ DevTools opens automatically
- ✅ Hot reload enabled

### 4. Test the App

In the Electron window:

1. Click "Send Ping to Main Process"
2. See "Response: pong" appear
3. Check environment information

**Congratulations! 🎉 Your app is running!**

## 🎨 Make Your First Change

### Edit the UI

1. Open `src/App.tsx`
2. Find line 35:

```tsx
<h1>🚀 Modern Desktop Application</h1>
```

3. Change to:

```tsx
<h1>🎉 My Awesome App!</h1>
```

4. **Save** - Changes appear instantly!

### Change Colors

1. Open `src/App.css`
2. Find line 43:

```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

3. Change to your favorite gradient
4. **Save** - See it update immediately!

## 📦 Build for Production

### Create Executable

```powershell
# Build everything
npm run build

# Package for Windows
npm run package:win
```

**Output**: `release/ModernDesktopApp Setup 1.0.0.exe`

Install and run on any Windows computer!

## 🛠️ Common Commands

```powershell
# Development
npm run electron:dev     # Run app with hot reload

# Building
npm run build           # Build for production
npm run package         # Create installer

# Code Quality
npm run lint            # Check for errors
npm run format          # Format code

# Clean Start
rm -r node_modules
npm install
npm run electron:dev
```

## 🐛 Troubleshooting

### "Port 5173 already in use"

**Solution**: Change port in `vite.config.ts`:

```typescript
server: {
  port: 5174; // Use different port
}
```

### "Cannot find module"

**Solution**: Reinstall dependencies:

```powershell
rm -r node_modules
npm install
```

### App doesn't start

**Solution**: Check that you're in the right directory:

```powershell
cd E:\Training\desktop-app
npm run electron:dev
```

## 📚 Next Steps

### Learn the Basics

1. Read `docs/COMPLETE_GUIDE.md`
2. Understand project structure
3. Learn React fundamentals

### Build Features

1. Add new components in `src/`
2. Create IPC handlers in `electron/main.ts`
3. Style with CSS

### Deploy

1. Read `docs/DEPLOYMENT.md`
2. Build for all platforms
3. Publish your app

## 🎯 Quick Wins

### Add a New Button

In `src/App.tsx`:

```tsx
<button onClick={() => alert("Hello!")} className="button">
  Click Me!
</button>
```

### Change Window Size

In `electron/main.ts`:

```typescript
win = new BrowserWindow({
  width: 1600, // Change this
  height: 900, // And this
  // ...
});
```

### Add System Notification

In `electron/main.ts`:

```typescript
import { Notification } from "electron";

new Notification({
  title: "Hello!",
  body: "App is ready!",
}).show();
```

## ✨ Pro Tips

1. **Keep DevTools Open**: Press `Ctrl+Shift+I`
2. **Reload App**: Press `Ctrl+R` in Electron window
3. **Console Logs**: Show in DevTools console
4. **React DevTools**: Install browser extension

## 🎓 Learning Resources

- **Complete Guide**: `docs/COMPLETE_GUIDE.md`
- **Deployment**: `docs/DEPLOYMENT.md`
- **AI Prompts**: `docs/AI_PROMPTS.md`
- **Project README**: `desktop-app/README.md`

## 🚀 You're Ready!

Start building amazing desktop applications! 🎉

**Key Files to Know:**

- `src/App.tsx` - Main UI
- `electron/main.ts` - App behavior
- `electron/preload.ts` - IPC bridge
- `vite.config.ts` - Build config

**Happy Coding! 👨‍💻👩‍💻**
