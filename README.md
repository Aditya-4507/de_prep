# DE Prep Hub

A study tracker for data engineering interviews and the Databricks Data Engineer Associate exam.
Static site, no build step, works offline, and installs as an app on Windows, Ubuntu and Android.
Progress is saved in your browser; use Settings > Export progress to move it between devices.

## Deploy on GitHub Pages (free)

Free Pages hosting needs a **public** repository, so keep personal details out of the content.

1. Create a new public repository on GitHub, for example `de-prep-hub`.
2. Upload every file in this folder (including `.nojekyll` and the `icons` folder), or from a terminal:
   ```
   git init -b main
   git add .
   git commit -m "Add DE Prep Hub"
   git remote add origin https://github.com/<your-username>/de-prep-hub.git
   git push -u origin main
   ```
3. In the repo go to Settings > Pages. Under "Build and deployment" choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. After about a minute the site is live at `https://<your-username>.github.io/de-prep-hub/`.

## Install it as an app

- **Android (Chrome):** open the site, menu > Install app (or Add to Home screen).
- **Windows (Edge or Chrome):** click the install icon in the address bar, or use the Install app button in the sidebar.
- **Ubuntu (Chrome or Chromium):** same install icon in the address bar. Firefox on Ubuntu can use the site normally but does not install web apps.

## Editing the content

All topics live in `data.js`. A leading `★ ` marks a high-priority item; `` `code` `` and `**bold**` work inside text.
After changing any file, bump `VERSION` in `sw.js` so installed copies pick up the update.
Changing an item's wording resets its tick, because ticks are keyed to the item text.

## Run locally

```
python3 -m http.server 8000
```
then open http://localhost:8000
