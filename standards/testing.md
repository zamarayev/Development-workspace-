# Testing & Verification Standards

## 1. Pre-Commit Checks
- Verify JSON validity for `manifest.webmanifest` and configuration files.
- Ensure no syntax errors or broken relative asset paths exist.

## 2. Manual Mobile QA Checklist
- Open the app on a narrow mobile viewport (`360px`–`412px` width) and check for horizontal overflow.
- Verify interactive controls work cleanly with touch input.
- Test offline behavior (reload after initial load with network disabled).
- Confirm Service Worker registers without console errors.
