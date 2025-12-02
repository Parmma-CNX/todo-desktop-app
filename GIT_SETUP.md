# Git Repository Setup Script

This script initializes a Git repository for your desktop application.

## 🚀 Quick Setup

### Option 1: Manual Commands

```powershell
# Navigate to project
cd E:\Training\desktop-app

# Initialize Git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Modern desktop app with Electron + React + TypeScript"

# (Optional) Add remote repository
# First, create a repository on GitHub, then:
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git

# Push to remote
git branch -M main
git push -u origin main
```

### Option 2: With GitHub CLI (if installed)

```powershell
cd E:\Training\desktop-app

# Initialize and create GitHub repo in one command
gh repo create modern-desktop-app --public --source=. --remote=origin --push

# Or for private repo
gh repo create modern-desktop-app --private --source=. --remote=origin --push
```

---

## 📋 Pre-Commit Checklist

Before your first commit:

- [ ] Review .gitignore file
- [ ] Update package.json metadata
  - [ ] Name
  - [ ] Description
  - [ ] Author
  - [ ] Repository URL
- [ ] Update README.md
  - [ ] Project name
  - [ ] Your information
- [ ] Remove placeholder content

---

## 🌿 Recommended Branch Strategy

### Main Branches

- `main` - Production-ready code
- `develop` - Development branch

### Feature Branches

- `feature/feature-name` - New features
- `bugfix/bug-name` - Bug fixes
- `hotfix/issue-name` - Urgent fixes

### Example Workflow

```powershell
# Create feature branch
git checkout -b feature/user-settings

# Make changes...
git add .
git commit -m "feat: Add user settings panel"

# Push feature branch
git push -u origin feature/user-settings

# After review, merge to develop
git checkout develop
git merge feature/user-settings

# When ready for release, merge to main
git checkout main
git merge develop
git tag v1.0.0
git push --tags
```

---

## 📝 Commit Message Convention

Use conventional commits for better changelog generation:

### Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

### Types

- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation only
- `style`: Code style (formatting)
- `refactor`: Code refactoring
- `perf`: Performance improvement
- `test`: Adding tests
- `chore`: Build process or tools
- `ci`: CI/CD changes

### Examples

```bash
# Feature
git commit -m "feat(ui): Add dark mode toggle"

# Bug fix
git commit -m "fix(ipc): Resolve window close memory leak"

# Documentation
git commit -m "docs: Update deployment guide"

# Breaking change
git commit -m "feat(api): Redesign IPC communication

BREAKING CHANGE: IPC methods renamed for consistency"
```

---

## 🔧 Git Configuration

### Set Your Identity

```powershell
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Useful Aliases

```powershell
git config --global alias.st status
git config --global alias.co checkout
git config --global alias.br branch
git config --global alias.ci commit
git config --global alias.unstage 'reset HEAD --'
git config --global alias.last 'log -1 HEAD'
git config --global alias.visual 'log --oneline --graph --all'
```

---

## 📦 .gitignore Highlights

Already configured to ignore:

- `node_modules/` - Dependencies
- `dist/`, `dist-electron/` - Build outputs
- `release/` - Packaged apps
- `.env`, `.env.local` - Environment variables
- Editor-specific files

---

## 🚀 GitHub Repository Setup

### Create Repository on GitHub

1. Go to https://github.com/new
2. Repository name: `modern-desktop-app`
3. Description: "Modern desktop app built with Electron, React, and TypeScript"
4. Choose Public or Private
5. **Don't** initialize with README (we have one)
6. Click "Create repository"

### Connect Local to Remote

```powershell
cd E:\Training\desktop-app
git remote add origin https://github.com/YOUR_USERNAME/modern-desktop-app.git
git branch -M main
git push -u origin main
```

---

## 🔐 Protecting Secrets

### Never Commit

- API keys
- Passwords
- Private keys
- Certificates

### Use Environment Variables

Create `.env` file (already in .gitignore):

```
API_KEY=your_api_key_here
DATABASE_URL=your_database_url
```

Load in code:

```typescript
const apiKey = process.env.API_KEY;
```

---

## 📊 Repository Settings

### Branch Protection (Recommended)

On GitHub:

1. Settings → Branches
2. Add rule for `main`
3. Enable:
   - Require pull request reviews
   - Require status checks to pass
   - Include administrators

### Enable GitHub Actions

Already configured in `.github/workflows/build.yml`

Will automatically:

- Run on push to main
- Build for Windows, macOS, Linux
- Run linter
- Create release artifacts

---

## 🎯 Next Steps After Git Setup

1. **Make First Commit**

   ```powershell
   git add .
   git commit -m "Initial commit: Desktop app setup"
   ```

2. **Push to GitHub**

   ```powershell
   git push -u origin main
   ```

3. **Create Development Branch**

   ```powershell
   git checkout -b develop
   git push -u origin develop
   ```

4. **Start Development**
   ```powershell
   git checkout -b feature/my-first-feature
   # Make changes...
   git commit -m "feat: My first feature"
   git push -u origin feature/my-first-feature
   ```

---

## 📚 Git Resources

### Learning

- [Git Documentation](https://git-scm.com/doc)
- [GitHub Guides](https://guides.github.com/)
- [Atlassian Git Tutorial](https://www.atlassian.com/git/tutorials)

### Tools

- [GitHub Desktop](https://desktop.github.com/) - GUI for Git
- [GitKraken](https://www.gitkraken.com/) - Advanced Git client
- VS Code built-in Git support

---

## ✅ Verification

After setup, verify everything works:

```powershell
# Check Git status
git status

# View commit history
git log --oneline

# Check remote
git remote -v

# View branches
git branch -a
```

---

**Git Setup Complete! Ready to track your code! 🎉**
