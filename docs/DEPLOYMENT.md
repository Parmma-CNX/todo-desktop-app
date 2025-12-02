# Deployment Guide

Complete guide for deploying your Electron desktop application to production.

## 📑 Table of Contents

1. [Preparation](#preparation)
2. [Code Signing](#code-signing)
3. [Platform-Specific Deployment](#platform-specific-deployment)
4. [Distribution Channels](#distribution-channels)
5. [Auto-Update Setup](#auto-update-setup)
6. [Monitoring & Analytics](#monitoring--analytics)

---

## 🎯 Preparation

### Pre-Deployment Checklist

- [ ] All tests passing
- [ ] Code reviewed and merged to main
- [ ] Version number updated in `package.json`
- [ ] Changelog updated
- [ ] Icons and assets finalized
- [ ] Environment variables configured
- [ ] Security audit completed

### Update Version

```json
{
  "version": "1.0.0",
  "productName": "ModernDesktopApp"
}
```

### Build Configuration

Review `package.json` build settings:

```json
{
  "build": {
    "appId": "com.moderndesktop.app",
    "productName": "ModernDesktopApp",
    "copyright": "Copyright © 2025",
    "directories": {
      "buildResources": "assets",
      "output": "release"
    }
  }
}
```

---

## 🔐 Code Signing

### Why Code Signing?

- **Trust**: Users know the app is from you
- **Security**: Prevents tampering
- **OS Integration**: Required for some features
- **Distribution**: Required for app stores

### Windows Code Signing

#### Option 1: Certificate from CA

1. **Purchase Certificate**

   - DigiCert
   - Sectigo (formerly Comodo)
   - GlobalSign

2. **Configure electron-builder**

```json
{
  "win": {
    "certificateFile": "./cert/certificate.pfx",
    "certificatePassword": "your-password",
    "signingHashAlgorithms": ["sha256"],
    "signDlls": true
  }
}
```

3. **Use Environment Variables** (Recommended)

```powershell
$env:CSC_LINK = "path/to/certificate.pfx"
$env:CSC_KEY_PASSWORD = "your-password"
npm run package:win
```

#### Option 2: Self-Signed Certificate (Development Only)

```powershell
# Create self-signed certificate
New-SelfSignedCertificate -DnsName "ModernDesktopApp" -Type CodeSigning -CertStoreLocation Cert:\CurrentUser\My

# Export certificate
Export-PfxCertificate -Cert Cert:\CurrentUser\My\<Thumbprint> -FilePath certificate.pfx
```

⚠️ **Warning**: Self-signed certificates show security warnings to users.

### macOS Code Signing

#### Requirements

1. **Apple Developer Account** ($99/year)
2. **Developer ID Application Certificate**

#### Steps

1. **Join Apple Developer Program**

   - Visit [developer.apple.com](https://developer.apple.com)

2. **Create Certificate**

   - Xcode → Preferences → Accounts
   - Manage Certificates → Create Developer ID Application

3. **Configure electron-builder**

```json
{
  "mac": {
    "category": "public.app-category.productivity",
    "hardenedRuntime": true,
    "gatekeeperAssess": false,
    "entitlements": "build/entitlements.mac.plist",
    "entitlementsInherit": "build/entitlements.mac.plist"
  }
}
```

4. **Notarization** (Required for macOS 10.15+)

```json
{
  "afterSign": "scripts/notarize.js"
}
```

Create `scripts/notarize.js`:

```javascript
const { notarize } = require("@electron/notarize");

exports.default = async function notarizing(context) {
  const { electronPlatformName, appOutDir } = context;
  if (electronPlatformName !== "darwin") return;

  const appName = context.packager.appInfo.productFilename;

  return await notarize({
    appBundleId: "com.moderndesktop.app",
    appPath: `${appOutDir}/${appName}.app`,
    appleId: process.env.APPLE_ID,
    appleIdPassword: process.env.APPLE_ID_PASSWORD,
    teamId: process.env.APPLE_TEAM_ID,
  });
};
```

### Linux (No Signing Required)

Linux distributions don't typically require code signing, but you can use GPG keys for package verification.

---

## 💻 Platform-Specific Deployment

### Windows

#### NSIS Installer

Default configuration creates an installer:

```json
{
  "win": {
    "target": [
      {
        "target": "nsis",
        "arch": ["x64", "ia32"]
      }
    ]
  },
  "nsis": {
    "oneClick": false,
    "allowToChangeInstallationDirectory": true,
    "createDesktopShortcut": true,
    "createStartMenuShortcut": true
  }
}
```

#### Portable Version

```json
{
  "win": {
    "target": ["portable"]
  }
}
```

#### Build Command

```powershell
npm run package:win
```

Output: `release/ModernDesktopApp Setup 1.0.0.exe`

### macOS

#### DMG Installer

```json
{
  "mac": {
    "target": ["dmg"],
    "icon": "assets/icon.icns"
  },
  "dmg": {
    "contents": [
      {
        "x": 130,
        "y": 220
      },
      {
        "x": 410,
        "y": 220,
        "type": "link",
        "path": "/Applications"
      }
    ]
  }
}
```

#### Build Command

```bash
npm run package:mac
```

Output: `release/ModernDesktopApp-1.0.0.dmg`

### Linux

#### Multiple Formats

```json
{
  "linux": {
    "target": ["AppImage", "deb", "rpm", "snap"],
    "category": "Utility",
    "icon": "assets/icons/"
  }
}
```

#### Build Command

```bash
npm run package:linux
```

Outputs:

- `ModernDesktopApp-1.0.0.AppImage`
- `ModernDesktopApp_1.0.0_amd64.deb`
- `ModernDesktopApp-1.0.0.x86_64.rpm`

---

## 📦 Distribution Channels

### 1. GitHub Releases

**Pros**: Free, version control integrated
**Cons**: Manual downloads

#### Setup

```yaml
# .github/workflows/release.yml
name: Release

on:
  push:
    tags:
      - "v*"

jobs:
  release:
    runs-on: ${{ matrix.os }}
    strategy:
      matrix:
        os: [macos-latest, ubuntu-latest, windows-latest]

    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
      - run: npm ci
      - run: npm run package

      - name: Release
        uses: softprops/action-gh-release@v1
        with:
          files: release/*
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

#### Create Release

```bash
git tag v1.0.0
git push origin v1.0.0
```

### 2. Microsoft Store (Windows)

#### Requirements

- Windows Developer account ($19 one-time)
- MSIX package format

#### Configuration

```json
{
  "win": {
    "target": ["appx"]
  },
  "appx": {
    "applicationId": "ModernDesktopApp",
    "backgroundColor": "#FFFFFF",
    "displayName": "Modern Desktop App",
    "identityName": "YourCompany.ModernDesktopApp",
    "publisher": "CN=YourCompany",
    "publisherDisplayName": "Your Company"
  }
}
```

#### Submission Process

1. Build MSIX: `npm run package:win`
2. Upload to [Partner Center](https://partner.microsoft.com)
3. Fill app details, screenshots
4. Submit for certification

### 3. Mac App Store

#### Requirements

- Mac App Store provisioning profile
- App Store specific entitlements

#### Configuration

```json
{
  "mac": {
    "target": ["mas"],
    "entitlements": "build/entitlements.mas.plist",
    "entitlementsInherit": "build/entitlements.mas.inherit.plist",
    "provisioningProfile": "build/embedded.provisionprofile"
  }
}
```

### 4. Snap Store (Linux)

#### Build Snap

```json
{
  "linux": {
    "target": ["snap"]
  },
  "snap": {
    "confinement": "strict",
    "grade": "stable"
  }
}
```

#### Publish

```bash
snapcraft login
snapcraft upload release/*.snap --release=stable
```

---

## 🔄 Auto-Update Setup

### Configure Auto-Updater

#### 1. Install Dependencies

Already included in package.json:

```json
{
  "dependencies": {
    "electron-updater": "^6.1.7"
  }
}
```

#### 2. Update Main Process

```typescript
import { autoUpdater } from "electron-updater";
import { app } from "electron";

app.on("ready", () => {
  // Check for updates
  autoUpdater.checkForUpdatesAndNotify();

  // Check every hour
  setInterval(() => {
    autoUpdater.checkForUpdates();
  }, 3600000);
});

autoUpdater.on("update-available", () => {
  console.log("Update available");
});

autoUpdater.on("update-downloaded", () => {
  autoUpdater.quitAndInstall();
});
```

#### 3. Configure Update Source

**GitHub Releases**:

```json
{
  "publish": {
    "provider": "github",
    "owner": "yourusername",
    "repo": "your-repo"
  }
}
```

**Custom Server**:

```json
{
  "publish": {
    "provider": "generic",
    "url": "https://your-server.com/updates/"
  }
}
```

#### 4. Build with Auto-Update

```bash
npm run electron:build
```

This generates:

- Application installer
- `latest.yml` (Windows)
- `latest-mac.yml` (macOS)
- Update files

#### 5. Deploy Update Files

Upload to GitHub Releases or your server:

- Windows: `.exe`, `latest.yml`, `.nsis.7z`
- macOS: `.dmg`, `latest-mac.yml`, `.zip`
- Linux: `.AppImage`, `latest-linux.yml`

---

## 📊 Monitoring & Analytics

### Error Tracking

#### Sentry Integration

```bash
npm install @sentry/electron
```

```typescript
import * as Sentry from "@sentry/electron";

Sentry.init({
  dsn: "your-sentry-dsn",
  environment: process.env.NODE_ENV,
});
```

### Usage Analytics

#### Google Analytics

```bash
npm install electron-google-analytics
```

```typescript
import Analytics from "electron-google-analytics";

const analytics = new Analytics("UA-XXXXXXXXX-X");
analytics.pageview("/", "Main Window");
```

### Crash Reporting

```typescript
import { crashReporter } from "electron";

crashReporter.start({
  productName: "ModernDesktopApp",
  companyName: "Your Company",
  submitURL: "https://your-crash-server.com/submit",
  uploadToServer: true,
});
```

---

## 🚀 Deployment Checklist

### Pre-Release

- [ ] Version bumped
- [ ] Changelog updated
- [ ] All tests passing
- [ ] Code signed (Windows/macOS)
- [ ] Icons finalized
- [ ] Screenshots prepared

### Release

- [ ] Build for all platforms
- [ ] Test installers on clean machines
- [ ] Upload to distribution channels
- [ ] Create GitHub release
- [ ] Update website/documentation

### Post-Release

- [ ] Monitor error reports
- [ ] Check update system
- [ ] Gather user feedback
- [ ] Plan next version

---

## 🆘 Troubleshooting

### Common Issues

**Build fails on macOS**

```bash
# Install Xcode Command Line Tools
xcode-select --install
```

**Code signing fails**

```bash
# Verify certificate
security find-identity -v -p codesigning
```

**Auto-update not working**

- Check `latest.yml` is uploaded
- Verify update URL is accessible
- Ensure version numbers are correct

---

**Ready to Deploy! 🎉**

For more help, see the [Complete Guide](./COMPLETE_GUIDE.md) or open an issue.
