# Team Lunch Poll app scaffold implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use executing-plans to implement
> this plan task-by-task (inline execution for the Patchmill kernel run). Steps
> use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a runnable Vite + plain TypeScript app shell for Team Lunch Poll,
with one check command and README instructions.

**Architecture:** The app shell is static markup in `index.html`. `src/main.ts`
is the entry point and imports `src/style.css`. npm scripts run Vite, `tsc`,
and ESLint. The app has no runtime dependencies.

**Tech Stack:** npm, Vite 8, TypeScript 6.0, ESLint 10 with
typescript-eslint 8.

**Spec:**
[`docs/specs/2026-12-14-issue-1-create-the-team-lunch-poll-app-scaffold-design.md`](../specs/2026-12-14-issue-1-create-the-team-lunch-poll-app-scaffold-design.md)

**Inputs:**

- The spec above, including its `## Visual explanation`.
- Mockup:
  [`docs/mockups/2026-12-14-team-lunch-poll-app-shell.html`](../mockups/2026-12-14-team-lunch-poll-app-shell.html).
  The production CSS can copy its styles.
- Spec explainer:
  [`docs/specs/2026-12-14-issue-1-create-the-team-lunch-poll-app-scaffold-design-explainer.html`](../specs/2026-12-14-issue-1-create-the-team-lunch-poll-app-scaffold-design-explainer.html).

## Global Constraints

- Node.js `engines`: `^20.19.0 || ^22.13.0 || >=24`.
- Dev dependencies only: `vite` `^8.4.3`, `typescript` `~6.0.3`, `eslint`
  `^10.17.0`, `@eslint/js` `^10.0.1`, `typescript-eslint` `^8.75.0`,
  `globals` `^17.15.0`. No runtime dependencies.
- Do not use TypeScript 7: `typescript-eslint` 8.75 supports only
  `>=4.8.4 <6.1.0`.
- `package.json`: `"private": true`, `"type": "module"`. Commit
  `package-lock.json`.
- No web fonts, CDNs, or other network assets.
- Exact copy: page title and `h1` "Team Lunch Poll". Description "Ask your
  team what to eat, let everyone vote, and see which lunch wins." Poll area
  heading "No poll yet". Poll area text "Poll creation and results will appear
  here."
- `#poll-area` is the stable mount point for later issues.
- No test runner and no `test` script. Issue #9 adds them.

## Review Focus

1. A type error or a lint error in `src/`: `npm run check` must exit
   non-zero. Task 1 step 5 proves this.
2. A built `dist/` folder, Patchmill tooling in `.patchmill/`, or nested
   worktrees in `.worktrees/` exist: `npm run lint` must not lint them, so
   the check also passes in the main checkout. Task 1 step 6 and Task 3
   step 2 prove this.
3. A narrow phone screen (320 px): no horizontal scroll, and the heading
   wraps cleanly. Task 2 step 3 checks this.
4. No network: the page must render after `npm install` without fonts or
   assets from the network. Task 2 step 2 checks this with a search.
5. A contributor on an older Node.js: the README must name the supported
   versions. Task 3 states them.

## Verification choice

The Testing Value Gate excludes automated tests here. The change has no
behavior beyond static markup, styles, and configuration. `npm ci`,
`npm run check`, the failure probes in Task 1, and a visual comparison with
the mockup prove the work.

## Visual explanation

Task order and what each task delivers:

```mermaid
flowchart LR
  t1["Task 1: toolchain + shell markup<br/>npm run check passes"] --> t2["Task 2: styles<br/>matches mockup"]
  t1 --> t3["Task 3: README<br/>commands documented"]
  t2 --> done["Final: npm ci && npm run check"]
  t3 --> done
```

Files that each task owns:

```text
Task 1  package.json, package-lock.json, .gitignore, tsconfig.json,
        eslint.config.js, index.html, src/main.ts, src/style.css (empty)
Task 2  src/style.css
Task 3  README.md
```

---

### Task 1: Toolchain and app shell markup

**Files:**

- Create: `package.json`, `package-lock.json`, `.gitignore`, `tsconfig.json`,
  `eslint.config.js`, `index.html`, `src/main.ts`, `src/style.css` (empty)

**Interfaces:**

- Produces: npm scripts `dev`, `build`, `preview`, `typecheck`, `lint`,
  `check`. The element `section#poll-area` in `index.html`.

- [ ] **Step 1: Create `package.json`**

  Set `name: "team-lunch-poll"`, `private`, `type`, `engines`, and the scripts
  from the spec:

  ```json
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "typecheck": "tsc --noEmit",
    "lint": "eslint .",
    "check": "npm run typecheck && npm run lint && npm run build"
  }
  ```

  Install the dev dependencies with the exact ranges in Global Constraints:
  `npm install --save-dev vite@^8.4.3 typescript@~6.0.3 eslint@^10.17.0 @eslint/js@^10.0.1 typescript-eslint@^8.75.0 globals@^17.15.0`.
  Confirm that `package.json` stores `~6.0.3` for TypeScript, not `^`.

- [ ] **Step 2: Create the config files**

  - `.gitignore`: `node_modules/` and `dist/`.
  - `tsconfig.json`: `strict: true`, `target: "ES2022"`,
    `lib: ["ES2022", "DOM", "DOM.Iterable"]`, `module: "ESNext"`,
    `moduleResolution: "bundler"`, `noEmit: true`,
    `types: ["vite/client"]`, `include: ["src"]`.
  - `eslint.config.js`: use `defineConfig` and `globalIgnores` from
    `eslint/config`. Set the global ignores to `dist/`, `.patchmill/`, and
    `.worktrees/`. Apply `js.configs.recommended` and
    `tseslint.configs.recommended`. Set `languageOptions.globals` to
    `globals.browser`.

- [ ] **Step 3: Create the shell**

  - `index.html`: `<html lang="en">`, the viewport meta tag, `<title>Team
    Lunch Poll</title>`, the markup from the spec's App shell section with the
    exact copy, classes `app`, `intro`, `poll-area`, and `plate` as in the
    mockup, and `<script type="module" src="/src/main.ts"></script>`.
  - `src/main.ts`: `import "./style.css";` only.
  - `src/style.css`: an empty file. Task 2 fills it.

- [ ] **Step 4: Run the checks**

  Run: `npm run check`
  Expected: exit 0. `dist/index.html` exists.

- [ ] **Step 5: Prove that check fails on errors**

  Temporarily add `const n: number = "x";` to `src/main.ts`. Run
  `npm run check`. Expected: `tsc` reports TS2322 and the command exits
  non-zero. Then replace it with `let unused = 1;`, and run `npm run check`.
  Expected: `tsc` passes, ESLint reports an error, and the command exits
  non-zero. Remove the line.

- [ ] **Step 6: Prove that lint ignores build output and tooling**

  With `dist/` present from step 4, run `npm run lint`. Expected: exit 0 and
  no file in `dist/` named in the output. Then run
  `npx eslint --debug . 2>&1 | grep -F -e "Linting code for $PWD/dist/" -e "Linting code for $PWD/.patchmill/" -e "Linting code for $PWD/.worktrees/"`.
  Expected: no output. Then read `eslint.config.js` and confirm that the
  global ignores contain exactly `dist/`, `.patchmill/`, and `.worktrees/`.
  The worktree has no `.patchmill/` folder, but the main checkout has one.

- [ ] **Step 7: Commit**

  ```bash
  git add package.json package-lock.json .gitignore tsconfig.json eslint.config.js index.html src/main.ts src/style.css
  git commit -m "feat(app): add Vite TypeScript scaffold and app shell"
  ```

### Task 2: Shell styles

**Files:**

- Modify: `src/style.css`

**Interfaces:**

- Consumes: the classes `app`, `intro`, `poll-area`, and `plate` from Task 1.

- [ ] **Step 1: Write the styles**

  Use the tokens, type stack, and layout from the spec's Frontend design
  section. The mockup CSS is a valid start. Keep the plate decorative. Use
  the 3 px Ink `:focus-visible` outline with a 3 px offset, not Mustard.

- [ ] **Step 2: Compare with the mockup and check for network assets**

  Start `npm run dev` in the background, wait for the printed local URL, and
  take headless screenshots of the app and the mockup at 375 px and 1280 px
  wide. Stop the server. Expected: the same layout, copy, and colors.

  Run: `grep -rnE "https?://|@import|url\(" index.html src`
  Expected: no output.

- [ ] **Step 3: Check a narrow screen**

  At 320 px wide: no horizontal scroll bar, and the heading wraps.

- [ ] **Step 4: Run the checks and commit**

  Run: `npm run check`. Expected: exit 0.

  ```bash
  git add src/style.css
  git commit -m "feat(app): style the Team Lunch Poll app shell"
  ```

### Task 3: README commands

**Files:**

- Modify: `README.md`

- [ ] **Step 1: Add a "Run the app" section after the intro**

  Keep the existing text. List, in this order: supported Node.js versions
  (`^20.19.0 || ^22.13.0 || >=24`), `npm install`, `npm run dev` (Vite prints
  the local URL), `npm run check` (type check, lint, and production build),
  and `npm run build` with `npm run preview`. Write it in simple English.

- [ ] **Step 2: Run each README command**

  In a clean copy (`git clone` of the branch into a temp folder), run
  `npm install`, `npm run check`, and `npm run build`. Start `npm run dev` in
  the background, wait until it prints a local URL, then stop it. Do the same
  for `npm run preview`. Use a time limit, for example `timeout 30`, for each
  server. Expected: all commands succeed, and each server prints a URL.

  To copy the state of the main checkout, copy its `.patchmill/skills/`
  folder into the clean copy as `.patchmill/skills/`. Then run
  `npm run check` in the clean copy again. Do not change the main checkout.
  Expected: exit 0.

- [ ] **Step 3: Commit**

  ```bash
  git add README.md
  git commit -m "docs: document how to run and check the app"
  ```

### Final verification

- [ ] Run `npm ci && npm run check`. Expected: exit 0.
- [ ] `git status` is clean, and `dist/` and `node_modules/` are not tracked.

## Planning review

### Pass 1: initial combined review

- Scope: this plan, together with the spec
  `docs/specs/2026-12-14-issue-1-create-the-team-lunch-poll-app-scaffold-design.md`.
- Reviewer: `reviewer` agent with `claude-bridge/claude-opus-5-5`, thinking
  `xhigh`. The model was passed. The configured model,
  `openai-codex/gpt-6.1-sol`, failed with an OAuth refresh error. The
  maintainer approved the fallback.
- Base revision: `b8fcfd5`.
- Reviewed plan body SHA-256: `023d7598a71ba6631a17a7d90688963586c6450453b51e42137c1de60a90bd67`.
  Spec body SHA-256: `7a6afce229c550bac56830ee96fe03c292a1751d6a0bf5e1d84c0d555c12beea`.
- Findings for this plan: B1 (ESLint ignores and probes), S1 (Ink focus
  ring in Task 2), S3 (headless and bounded checks in Tasks 2 and 3), and S5
  (lint probe through `npm run check`). All are accepted and revised, as the
  spec record says.
- Limits: the reviewer did not run the toolchain.

### Pass 2: scoped confirmation

- Result: every Pass 1 finding is resolved. New finding N1 (blocker): the
  `--debug` grep probe in Task 1 Step 6 matched the worktree's own absolute
  path. New finding N2 (suggestion): Review Focus item 2 cited only one step.
- Outcome: `blocked`.

### Pass 3: new review at the maintainer's request

- Scope: the N1 and N2 corrections of this plan. The spec was an input only.
- Same reviewer and model. Base revision: `b8fcfd5`.
- N1: accepted. The probe uses `grep -F` with `$PWD`-anchored prefixes.
  Resolved: the reviewer checked the absolute-path log format of ESLint 10.17.0.
- N2: accepted. Review Focus 2 cites Task 1 step 6 and Task 3 step 2.
  Resolved.
- Spec body SHA-256 compared: `d7249d85185fd2a077bd8f865563b1656c963168165a147f3ba67c487014be23`.
- Final plan body SHA-256: `4019b314e8c7565503ae88a6e80fd6c7dd9ad60561f819b71b599b2b89935a58`.
- Outcome: `ready`.
