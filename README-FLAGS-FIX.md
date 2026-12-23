# LipSync Labs — country flag fix

## What was fixed
- Changed flag image paths from `/flags/...` to `./flags/...` so they work on both a domain root and a subdirectory deployment such as GitHub Pages.
- Changed Vite's `base` to `./` for relative production asset paths.
- Made the language flag images explicitly visible and sized consistently.
- Kept the existing SVG flag assets and website content.

## Run locally
Install Node.js LTS first: https://nodejs.org/en/download

Open PowerShell in this folder and run:

```powershell
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for deployment
```powershell
npm run build
```
Deploy the generated `dist` folder (or let your hosting provider run the build).

The ZIP intentionally excludes `node_modules` and `.git`; `npm install` recreates dependencies.
