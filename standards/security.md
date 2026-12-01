# Security Standards

## 1. Secrets & Credentials
- Never hardcode API keys, tokens, or passwords in client-side code.
- Add `.env` and local secret files to `.gitignore` before creating them.

## 2. Input & DOM Safety
- Never insert untrusted user input via `innerHTML`; use `textContent` or safe DOM creation (`document.createElement`).
- Validate and sanitize all imported JSON or external API payloads before rendering or saving.

## 3. Transport & Permissions
- Serve PWAs strictly over HTTPS.
- Request browser permissions (notifications, camera, geolocation) only after an explicit user action.
