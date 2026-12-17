# Release, smoke check, rollback and recovery

Scope: publishing the static DoRoboty.ai teaching prototype for AIPH3 participants. The app is a static Vite build (`dist/`) with hash routes, no server, no database and no secrets. All data is synthetic and stays in each visitor's browser (localStorage).

Owner and incident responder: the prototype author (course participant). Users report problems in the AIPH3 course channel (text shown on `/#/polityka-prywatnosci` and on the error screen). The owner has write access to this repository and to the hosting project once it is created.

## 1. Release a known version

1. Commit all changes; a release is always one Git commit. Note the short hash (`git rev-parse --short HEAD`).
2. Use Node.js 24 (`.nvmrc`) and the lockfile: `npm ci`.
3. Run the gate: `./scripts/verify` (format, design-system kit, lint, types, unit tests, packet, build, browser journeys). On a Windows checkout with `core.autocrlf=true`, `prettier --check` and `verify:packet` report CRLF line endings only; CI on Linux runs the full gate.
4. Build: `npm run build` produces `dist/`.
5. Hosting settings (any static host, e.g. Vercel, Netlify, Cloudflare Pages): build command `npm run build`, output directory `dist`, Node 24, no environment variables, no rewrites (HashRouter). Connect the Git repository so each deployment is tied to a commit.
6. Record the deployed commit and URL in the production-readiness report (deployment stage).

## 2. Smoke check right after publishing (about 5 minutes)

On the public URL, in a private browser window:

1. The page opens over `https://` and shows the homepage without errors.
2. `/#/oferty` lists offers; open one offer.
3. Choose a candidate persona (`Strefa case`), save an offer, write and submit an application.
4. Switch to the employer persona of that company and move the application to the next stage.
5. Reload the page: the application and its stage are still there.
6. Open `/#/polityka-prywatnosci`: the support note is visible.
7. In DevTools → Network, confirm there are no requests to other domains.

Rollback condition: any of steps 1–5 fails, or the page is blank.

## 3. Roll back to the previous working version

- In the hosting dashboard, open the deployment list and promote/redeploy the previous deployment (or revert the commit with `git revert <hash>` and push).
- Effect on data: none. Scenario data lives only in visitors' browsers and the storage format is versioned (`storage.ts`); an older build reads the same version-1 save. If a save is unreadable, the app does not overwrite it and offers download, import or reset in `Ustawienia`.
- After rollback, repeat the smoke check.

## 4. Recovery steps in an incident

1. Confirm: open the URL in a private window and reproduce the report.
2. Blank page or broken main journey → roll back (section 3), then fix on a branch and release again.
3. A single user's broken state → ask them to export their data in `Ustawienia`, then reset the scenario.
4. Hosting outage → check the provider status page; nothing to restore because no server data exists.
5. Inform users in the course channel what happened and when it is fixed.
