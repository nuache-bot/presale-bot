# Desktop builds

Signal AV Presale uses the same offline web application on macOS and Windows.

## Local development

Install Node.js 22, then run:

```sh
npm install
npm start
```

## Distribution builds

- macOS universal DMG and ZIP: `npm run dist:mac`
- Windows x64 installer and portable EXE: `npm run dist:win`

Windows artifacts must be built on Windows. The GitHub Actions workflow builds
both platforms automatically when a tag such as `v0.8.0` is pushed, or when
started manually from the Actions tab.

The test builds are unsigned. Production distribution requires Apple
Developer ID signing/notarization and a Windows code-signing certificate.
