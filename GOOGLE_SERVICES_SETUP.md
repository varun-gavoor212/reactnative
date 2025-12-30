# Google Services Setup - Prevents File Deletion

## ⚠️ Problem

`expo prebuild --clean` deletes the entire `android/` directory and regenerates it, which removes `google-services.json`.

## ✅ Solution

We've set up an automated system to preserve `google-services.json`:

### 1. Place File in Project Root

**Keep `google-services.json` in the project root** (not in `android/app/`):

```
app-name/
├── google-services.json  ← Place it here (project root)
├── android/
│   └── app/
│       └── google-services.json  ← Auto-copied here
└── ...
```

### 2. Automatic Copy Script

A script automatically copies the file after prebuild:

```bash
# Manual copy (if needed)
npm run copy-google-services

# Or it runs automatically after npm install
```

### 3. After Prebuild

After running `npx expo prebuild --clean`, the script will automatically copy `google-services.json` from root to `android/app/`.

## 📋 Setup Steps

1. **Download `google-services.json`** from Firebase Console
2. **Place it in project root**: `./google-services.json`
3. **Run prebuild**:
   ```bash
   npx expo prebuild --clean
   npm run copy-google-services  # If not auto-run
   npx expo run:android
   ```

## 🔧 How It Works

- **Source**: `google-services.json` (project root) - **This is your master copy**
- **Target**: `android/app/google-services.json` - **Auto-copied during prebuild**
- **Script**: `scripts/copy-google-services.js` - Copies file automatically
- **Post-install**: Runs automatically after `npm install`

## ⚠️ Important Notes

1. **Keep the file in project root** - This is your source of truth
2. **Don't edit `android/app/google-services.json`** - It will be overwritten
3. **Edit the root file** if you need to update it
4. **Run `npm run copy-google-services`** after prebuild if needed

## 🐛 Troubleshooting

### File still getting deleted?

1. Make sure `google-services.json` is in project root (not `android/`)
2. Run: `npm run copy-google-services`
3. Check: `ls -la android/app/google-services.json`

### File not copying automatically?

1. Check if script exists: `ls -la scripts/copy-google-services.js`
2. Run manually: `node scripts/copy-google-services.js`
3. Check file permissions

### Still having issues?

1. Verify file exists in root: `ls -la google-services.json`
2. Check package.json has postinstall script
3. Manually copy: `cp google-services.json android/app/google-services.json`



