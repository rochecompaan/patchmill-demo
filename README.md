# Team Lunch Poll

Team Lunch Poll is a small greenfield demo app for trying Patchmill on a safe,
disposable repository.

The app should let a team create a lunch poll, add meal or restaurant options,
vote on those options, and see the current winner. The repository intentionally
starts with documentation and issue prompts only. Patchmill agents should build
the application from the seeded issues.

## Run the app

The app is a small web app. It uses Vite and plain TypeScript.

1. Install Node.js. The supported versions are `^20.19.0 || ^22.13.0 || >=24`.
2. Install the dependencies:

   ```bash
   npm install
   ```

3. Start the local dev server:

   ```bash
   npm run dev
   ```

   Vite prints the local URL, for example `http://localhost:5173/`. Open this
   URL in your browser.

4. Run all checks before you push a change:

   ```bash
   npm run check
   ```

   This command runs the type check (`npm run typecheck`), the lint
   (`npm run lint`), and the production build (`npm run build`). It stops at
   the first error.

5. To make and look at the production build:

   ```bash
   npm run build
   npm run preview
   ```

   `npm run build` writes the build to `dist/`. `npm run preview` serves
   `dist/` and prints the local URL.

## Demo workflow

After this repository is seeded, try Patchmill manually:

```bash
patchmill init
patchmill triage --dry-run
patchmill triage
```

## Source of truth

This repository is disposable. The reusable project brief and issue prompts live
in the Patchmill package under `fixtures/patchmill-test-repo/`.
