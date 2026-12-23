# Titik G website

A separate static site for GitHub Pages. No npm installation, backend, build command or GitHub CLI is needed. Do not copy these files into the game project.

## Install on Windows

Download and extract this archive into `C:\TITIK\TITIK-G-WEBSITE`, replacing the empty website files there. Confirm that `index.html`, `app-ads.txt`, and the `assets` folder are directly in that folder. Do not remove its existing `.git` directory.

Preview by opening `index.html` in a browser.

In PowerShell:

```powershell
cd "C:\TITIK\TITIK-G-WEBSITE"
git status
git add index.html style.css script.js privacy.html terms.html app-ads.txt .nojekyll assets README.md
git commit -m "Create Titik G official website"
git push -u origin main
```

If Git needs your identity for the commit, set it locally: `git config user.name "Gerlyn Mae Grafil"` and `git config user.email "YOUR_GITHUB_EMAIL"` (use your GitHub account's verified or no-reply email; avoid publishing private email unnecessarily). Retry the commit and push. If authentication fails, sign in using Git Credential Manager if prompted, or upload the extracted files through the repository's Add file > Upload files page. Do not include the game project or .git folder. Verify that .nojekyll exists, creating an empty file with that name via the web interface if omitted.

After the push, open https://github.com/gerlynmaegrafil/gerlynmaegrafil.github.io/settings/pages and select Deploy from a branch > main > / (root), then Save. Wait for deployment. Check:
- https://gerlynmaegrafil.github.io/
- https://gerlynmaegrafil.github.io/privacy.html
- https://gerlynmaegrafil.github.io/terms.html
- https://gerlynmaegrafil.github.io/app-ads.txt

## Before publishing publicly

- The public APK and store link are not verified and are deliberately omitted. Replace the Coming soon download section with the actual official public URL when ready. Do not distribute the test APK as a production release.
- Privacy and terms are pre-release drafts based on the provided game source and this website. Confirm released SDK version, ad/consent configuration, audience classification, permissions, retention, hosting and support practices, and required store/legal disclosures. Amend the actual in-app policy as well as this website before production.
- The app-ads.txt line was supplied by the developer; compare it to AdMob's exact account-specific snippet. Host the file at the website root and use the verified website URL in the applicable store listing. Hosting alone does not guarantee approval or enable live ads.
- Sources: https://support.google.com/admob/answer/9363762 ; https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site ; https://developers.google.com/admob/android/privacy/play-data-disclosure

This package has no ad-serving code or tracking scripts. The original app icon and wordmark were copied from the supplied game assets without modifying the game. 
