# Free browser-validation setup for Beta

This is an add-on for the accepted dev.14 full release, not a game-engine update. It can be retained in future releases. No app source, service worker, version, or actual saves are changed by this add-on.

## Install (manual, repository owner)

1. Ensure dev.14 is uploaded at the root of the **Beta** branch. Extract this ZIP, including the hidden `.github` directory. Its files must be merged into that same root (not into a folder named `za-ci-addon`).
2. Add `.github/workflows/validation.yml`, `tests/ci/` and this setup document using GitHub's file upload or your normal Git workflow. On the web UI, check that the workflow is actually at `.github/workflows/validation.yml`; if the hidden directory was skipped, create that exact path with Add file > Create new file and paste the YAML content. Do not replace the app's existing root `package.json` with the nested testing package.
3. Open the repository's **Actions** tab. If actions are disabled, enable GitHub Actions in Settings > Actions > General (owner access required). The workflow runs after a push to Beta and on pull requests targeting Beta. Manual Run workflow is normally available once the workflow exists on the default branch; it is not required for the Beta push trigger.
4. Open the latest **Validate Pokémon Z-A Companion** run. Expand the failing step if a check is red. Provide the run link or error log for diagnosis. A green check means that exact commit passed these checks, not that all gameplay behavior is verified.

## Cost and privacy

- Public repository, standard `ubuntu-latest` runner only; job is skipped if repository is private. No paid larger runners, secrets, hosted artifact upload, cache storage or deployment steps. GitHub's standard public runner usage is free under current policy: https://docs.github.com/en/actions/concepts/billing-and-usage
- The synthetic save is generated in memory from fictional records; it is not copied from a real save. Do not commit your real `main`, backup saves, or browser test outputs. No real save is needed to run CI. Tests never write to GitHub or deploy the app.
- Each run has a 15-minute limit and overlapping runs on the same ref are cancelled. This validates commits after upload; GitHub Pages deployment is not blocked by this workflow.

## What the workflow checks

- Existing dev.14 engine suite and deterministic synthetic binary parsing/corruption test.
- Real Chromium desktop and Pixel 7 viewport; version, standalone roadmap, validated synthetic save import, manual MM5 selection, exactly two tables and the locked finale roster.
- Service worker controller, key cached assets, stale-cache deletion, offline reload and offline synthetic re-import. Snapshots are intentionally RAM-only and must be re-imported after a reload.
- Uncaught JavaScript errors and corrupt import retaining the last validated snapshot.

## Local optional testing

Node 22+: run `node test-all.mjs` and `node tests/ci/fixture-check.mjs` from the repository root. Then `cd tests/ci`, `npm install --ignore-scripts --no-audit --no-fund --no-package-lock`, `npx playwright install chromium`, `npm test`. The test runner is pinned to 1.56.1; no generated lockfile is included because npm registry access was blocked in the preparation environment. Browser execution has not yet been verified; the first GitHub run is the acceptance check. Actual Android/Peanuts Native directory permissions still require real-device testing.

Future game-engine releases must retain these CI files and update the assertions when deliberately changing the UI or baseline policies. The current tests derive the version from root package.json and expect the dev.14 locked finale and synthetic MM5 behavior.
