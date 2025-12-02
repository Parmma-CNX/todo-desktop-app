# 🏗️ Application Architecture

Visual guide to understanding the desktop application architecture.

---

## 📊 System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    DESKTOP APPLICATION                       │
│                                                              │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Operating System Layer                 │    │
│  │    (Windows / macOS / Linux)                        │    │
│  └────────────────────────────────────────────────────┘    │
│                          ▲                                   │
│                          │                                   │
│  ┌────────────────────────────────────────────────────┐    │
│  │              Electron Framework                     │    │
│  │                                                      │    │
│  │  ┌──────────────┐         ┌──────────────┐        │    │
│  │  │ Main Process │◄───────►│   Renderer   │        │    │
│  │  │  (Node.js)   │   IPC   │   Process    │        │    │
│  │  │              │         │              │        │    │
│  │  │  electron/   │         │    React     │        │    │
│  │  │  main.ts     │         │  TypeScript  │        │    │
│  │  └──────────────┘         └──────────────┘        │    │
│  │         ▲                         ▲                │    │
│  │         │                         │                │    │
│  │         │    ┌──────────────┐    │                │    │
│  │         └────┤   Preload    │────┘                │    │
│  │              │ (Bridge/API) │                      │    │
│  │              │ preload.ts   │                      │    │
│  │              └──────────────┘                      │    │
│  └────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────┘
```

---

## 🔄 Process Communication Flow

```
┌──────────────────────────────────────────────────────┐
│                   User Interface                      │
│               (Browser Window / React)                │
└────────────────────┬─────────────────────────────────┘
                     │
                     │ User Action (Click, Input, etc.)
                     ▼
┌──────────────────────────────────────────────────────┐
│              Renderer Process (src/)                  │
│                                                       │
│  ┌─────────────────────────────────────────┐        │
│  │          React Components                │        │
│  │  - App.tsx                               │        │
│  │  - Custom Components                     │        │
│  │  - Hooks & State                         │        │
│  └────────────┬────────────────────────────┘        │
│               │                                       │
│               │ window.electronAPI.method()          │
│               ▼                                       │
│  ┌─────────────────────────────────────────┐        │
│  │      Exposed API (TypeScript)            │        │
│  │  - ping()                                 │        │
│  │  - onMessage()                            │        │
│  │  - versions                               │        │
│  └────────────┬────────────────────────────┘        │
└───────────────┼──────────────────────────────────────┘
                │
                │ IPC Message
                ▼
┌──────────────────────────────────────────────────────┐
│         Preload Script (electron/preload.ts)         │
│                                                       │
│  ┌─────────────────────────────────────────┐        │
│  │     contextBridge.exposeInMainWorld      │        │
│  │  - Safely expose APIs                    │        │
│  │  - Bridge Main ↔ Renderer                │        │
│  │  - Type-safe interface                   │        │
│  └────────────┬────────────────────────────┘        │
└───────────────┼──────────────────────────────────────┘
                │
                │ ipcRenderer.invoke() / ipcRenderer.on()
                ▼
┌──────────────────────────────────────────────────────┐
│         Main Process (electron/main.ts)              │
│                                                       │
│  ┌─────────────────────────────────────────┐        │
│  │        IPC Handlers                      │        │
│  │  - ipcMain.handle('ping')                │        │
│  │  - win.webContents.send('message')       │        │
│  └────────────┬────────────────────────────┘        │
│               │                                       │
│               ▼                                       │
│  ┌─────────────────────────────────────────┐        │
│  │      Business Logic                      │        │
│  │  - File system operations                │        │
│  │  - OS integration                         │        │
│  │  - Database access                        │        │
│  │  - External APIs                          │        │
│  └────────────┬────────────────────────────┘        │
└───────────────┼──────────────────────────────────────┘
                │
                │ Result
                ▼
         Back to Renderer (Update UI)
```

---

## 🎯 Main Process Responsibilities

```
┌─────────────────────────────────────────┐
│         Main Process (Node.js)          │
│         electron/main.ts                │
├─────────────────────────────────────────┤
│                                         │
│  ✓ Application Lifecycle                │
│    - app.whenReady()                    │
│    - app.on('window-all-closed')        │
│    - app.on('activate')                 │
│                                         │
│  ✓ Window Management                    │
│    - Create windows                     │
│    - Manage window state                │
│    - Handle close/minimize              │
│                                         │
│  ✓ Native OS Features                   │
│    - File system access                 │
│    - System dialogs                     │
│    - Native menus                       │
│    - Notifications                      │
│                                         │
│  ✓ IPC Communication                    │
│    - Handle messages from renderer      │
│    - Send messages to renderer          │
│    - Validate inputs                    │
│                                         │
│  ✓ Security                              │
│    - Manage permissions                 │
│    - Handle certificates                │
│    - Secure data storage                │
│                                         │
└─────────────────────────────────────────┘
```

---

## 🎨 Renderer Process Responsibilities

```
┌─────────────────────────────────────────┐
│      Renderer Process (Chromium)        │
│           src/ folder                   │
├─────────────────────────────────────────┤
│                                         │
│  ✓ User Interface                       │
│    - React components                   │
│    - CSS styling                        │
│    - Responsive layout                  │
│                                         │
│  ✓ State Management                     │
│    - React hooks (useState, useEffect)  │
│    - Context API                        │
│    - Local state                        │
│                                         │
│  ✓ User Interactions                    │
│    - Handle clicks                      │
│    - Form inputs                        │
│    - Keyboard shortcuts                 │
│                                         │
│  ✓ Communication                        │
│    - Call exposed APIs                  │
│    - Listen for messages                │
│    - Update UI on events                │
│                                         │
│  ✓ Presentation Logic                   │
│    - Data formatting                    │
│    - Conditional rendering              │
│    - Animations                         │
│                                         │
└─────────────────────────────────────────┘
```

---

## 🔒 Security Architecture

```
┌───────────────────────────────────────────────────────┐
│              Security Layers                           │
└───────────────────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│  1. Context Isolation                   │
│     ✓ Enabled in BrowserWindow          │
│     ✓ Prevents direct access to Node.js │
│     ✓ Renderer can't access main process│
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  2. Node Integration Disabled           │
│     ✓ No Node.js in renderer by default │
│     ✓ Prevents XSS attacks               │
│     ✓ Limits attack surface             │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  3. Preload Scripts                     │
│     ✓ Controlled API exposure           │
│     ✓ Input validation                  │
│     ✓ Type-safe interfaces              │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  4. IPC Handlers                        │
│     ✓ Validate all inputs               │
│     ✓ Sanitize data                     │
│     ✓ Error handling                    │
└─────────────────────────────────────────┘
                    ↓
┌─────────────────────────────────────────┐
│  5. Content Security Policy             │
│     ✓ Restrict resource loading         │
│     ✓ Prevent inline scripts            │
│     ✓ Same-origin policy                │
└─────────────────────────────────────────┘
```

---

## 📦 Build Process Flow

```
┌──────────────────────────────────────────────────────┐
│                Source Code                            │
│  - TypeScript (.ts, .tsx)                             │
│  - React Components                                   │
│  - CSS Styles                                         │
│  - Assets                                             │
└────────────────────┬─────────────────────────────────┘
                     │
                     │ npm run build
                     ▼
┌──────────────────────────────────────────────────────┐
│              Vite Build Process                       │
│                                                       │
│  ┌────────────────────────────────────────┐         │
│  │  TypeScript Compilation                 │         │
│  │  - Type checking                        │         │
│  │  - Transpilation to JavaScript          │         │
│  └────────────────────────────────────────┘         │
│                     │                                 │
│  ┌────────────────────────────────────────┐         │
│  │  React Build                            │         │
│  │  - JSX transformation                   │         │
│  │  - Component optimization               │         │
│  └────────────────────────────────────────┘         │
│                     │                                 │
│  ┌────────────────────────────────────────┐         │
│  │  Asset Processing                       │         │
│  │  - CSS bundling                         │         │
│  │  - Image optimization                   │         │
│  │  - Code splitting                       │         │
│  └────────────────────────────────────────┘         │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│              Build Output                             │
│  - dist/ (Renderer files)                             │
│  - dist-electron/ (Main process files)                │
└────────────────────┬─────────────────────────────────┘
                     │
                     │ npm run package
                     ▼
┌──────────────────────────────────────────────────────┐
│           electron-builder                            │
│                                                       │
│  ┌────────────────────────────────────────┐         │
│  │  Platform-Specific Packaging            │         │
│  │  - Windows: NSIS installer              │         │
│  │  - macOS: DMG package                   │         │
│  │  - Linux: AppImage, deb, rpm            │         │
│  └────────────────────────────────────────┘         │
└────────────────────┬─────────────────────────────────┘
                     │
                     ▼
┌──────────────────────────────────────────────────────┐
│            Final Distributable                        │
│  - ModernDesktopApp Setup.exe (Windows)               │
│  - ModernDesktopApp.dmg (macOS)                       │
│  - ModernDesktopApp.AppImage (Linux)                  │
└──────────────────────────────────────────────────────┘
```

---

## 🔄 Development Workflow

```
Developer makes changes
         │
         ▼
┌──────────────────┐
│   File saved     │
└────────┬─────────┘
         │
         ▼
┌─────────────────────────────────┐
│   Vite detects change           │
│   - TypeScript compilation      │
│   - Hot Module Replacement      │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│   Update sent to browser        │
│   - Module replaced             │
│   - State preserved (if React)  │
└────────┬────────────────────────┘
         │
         ▼
┌─────────────────────────────────┐
│   UI updates instantly          │
│   - No full reload              │
│   - Preserves app state         │
└─────────────────────────────────┘
```

---

## 📁 Directory Structure Architecture

```
desktop-app/
│
├── electron/                    ← Main Process
│   ├── main.ts                  │  Application logic
│   └── preload.ts               │  IPC bridge
│
├── src/                         ← Renderer Process
│   ├── components/              │  React components
│   ├── types/                   │  TypeScript definitions
│   ├── App.tsx                  │  Main component
│   ├── main.tsx                 │  Entry point
│   └── *.css                    │  Styles
│
├── public/                      ← Static Assets
│   └── icons, images, etc.      │
│
├── dist/                        ← Build Output (Renderer)
│   └── HTML, CSS, JS            │  Vite output
│
├── dist-electron/               ← Build Output (Main)
│   └── main.js, preload.js      │  Compiled Electron
│
├── release/                     ← Packaged Apps
│   └── Installers               │  electron-builder output
│
└── Configuration Files          ← Project Setup
    ├── package.json             │  Dependencies
    ├── tsconfig.json            │  TypeScript
    ├── vite.config.ts           │  Build tool
    └── .eslintrc.cjs            │  Code quality
```

---

## 🚀 Startup Sequence

```
1. User launches app
         │
         ▼
2. Electron starts
         │
         ▼
3. Main process initialized (main.ts)
         │
         ▼
4. app.whenReady() triggered
         │
         ▼
5. Create BrowserWindow
         │
         ▼
6. Load preload script (preload.ts)
         │
         ▼
7. Load index.html
         │
         ▼
8. React app starts (main.tsx)
         │
         ▼
9. Render UI (App.tsx)
         │
         ▼
10. App ready for user interaction
```

---

## 🎯 IPC Message Flow Example

### Ping Example

```
User clicks "Send Ping" button
         │
         ▼
React onClick handler
         │
         ▼
await window.electronAPI.ping()
         │
         ▼
contextBridge exposed method
         │
         ▼
ipcRenderer.invoke('ping')
         │
         ▼
IPC Message sent to Main
         │
         ▼
ipcMain.handle('ping') receives
         │
         ▼
Returns 'pong'
         │
         ▼
Promise resolves in Renderer
         │
         ▼
React state updated
         │
         ▼
UI shows "Response: pong"
```

---

## 🔧 Technology Stack Layers

```
┌─────────────────────────────────────────┐
│         Presentation Layer              │
│  React + TypeScript + CSS               │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          Bridge Layer                   │
│  Preload Scripts + IPC                  │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│         Application Layer               │
│  Electron Main Process                  │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│          Runtime Layer                  │
│  Node.js + Chromium                     │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│        Operating System                 │
│  Windows / macOS / Linux                │
└─────────────────────────────────────────┘
```

---

## 📊 Data Flow

```
User Input
    │
    ▼
UI Component (React)
    │
    ▼
Local State Update
    │
    ▼
Need Main Process? ──No──► Update UI
    │
    │ Yes
    ▼
Call electronAPI
    │
    ▼
Preload Bridge
    │
    ▼
IPC Message
    │
    ▼
Main Process Handler
    │
    ▼
Business Logic
    │
    ▼
Return Result
    │
    ▼
Back to Renderer
    │
    ▼
Update React State
    │
    ▼
Re-render UI
```

---

**Understanding the Architecture = Better Development! 🚀**

This architecture ensures:

- ✅ **Security** - Isolated processes
- ✅ **Performance** - Optimized communication
- ✅ **Maintainability** - Clear separation of concerns
- ✅ **Scalability** - Modular design
