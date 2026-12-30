# Diesel Average — GitHub Pages
Same Diesel Average V14 UI and calculations. Android and iPhone use one installable web app (PWA). Google Sheet is read directly using the original Google CSV / Visualization endpoints. No ChatGPT sign-in, API key or server is required. The sheet must remain available to the intended visitors.

## Deploy
1. Extract this ZIP. Put all of its contents, including the hidden .github directory and .nojekyll, in your GitHub repository's main branch.
2. In Settings > Pages > Build and deployment, select **GitHub Actions**.
3. In Actions, run **Publish Diesel Average**, or push to main. When the deployment succeeds, open the URL in Settings > Pages.
4. Android: Chrome > Add to Home screen / Install app. iPhone: Safari > Share > Add to Home Screen.
5. For future changes, edit index.html (and other relevant files), then commit to main. The workflow creates a new content-based version and publishes it. Open/foreground web apps check automatically, also every two minutes when online. No repeated ZIP/APK download for the PWA. Sheet changes are refreshed separately automatically and with Refresh.

The root files can also be deployed as an ordinary static folder. With branch-root publishing instead of the included workflow, run `node scripts/build.mjs --in-place` after edits and commit the resulting index.html, sw.js and version.json so the update check sees the new version.

Existing Android V14 APK is connected to the current website, not to an unknown GitHub URL. Send the final GitHub Pages URL after deployment to connect that APK to the new host. Keep the old app working until migration is verified. The new PWA can be installed directly from the Pages URL without an APK.

The offline snapshot is the source-sheet data checked on 30 Dec 2026. Google Sheet live requests replace it on successful refresh. Actual GitHub deployment must be performed in your repository. This package includes business data from the linked sheet; only deploy to an audience allowed to see the sheet.
