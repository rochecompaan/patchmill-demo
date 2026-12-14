# Team Lunch Poll app scaffold: design

Issue: [#1](https://github.com/rochecompaan/patchmill-demo/issues/1)

## Intent

Team Lunch Poll is a small web app. It lets a team create a lunch poll, vote
for one option, and see the winner (`PROJECT_BRIEF.md`). The repository
contains only documents today. Contributors need a working app to build from.

This change adds the first runnable app. The app shows a heading, a short
product description, and a placeholder area. Later issues put poll creation
and results in that area. The README tells contributors how to install
dependencies, run the app, and run checks.

The scaffold must stay small and plain. Each later issue (data model, form,
voting, results, persistence, tests) must be a small, focused change on top of
it.

## Goals

- A TypeScript web app that runs locally with one command.
- An app shell with the heading "Team Lunch Poll", one sentence that describes
  the product, and an empty placeholder area for the poll.
- One check command that runs the type check, the lint, and the production
  build.
- A README section with the install, run, and check commands.

## Non-goals

- Poll data, forms, voting, results, or browser storage. Issues #2 to #6 own
  these.
- Automated tests and a test runner. Issue #9 owns these. A test of static
  placeholder text has little value.
- A backend, authentication, deployment, or continuous integration. The brief
  puts these out of scope.
- Code formatting tools, such as Prettier.

## Anti-goals

- A UI framework or extra runtime dependencies. The app has no runtime
  dependencies.
- Web fonts, CDNs, or other network assets. The app must work offline after
  `npm install`.
- Fake poll content in the shell. The placeholder must not look like a working
  poll.

## Approaches

The maintainer picked approach A.

| Approach                         | Trade-off                                                                                                  |
| -------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| A. Vite with plain TypeScript    | Fewest dependencies. Fast dev server. Later issues write small DOM code for forms and results themselves. |
| B. Vite with React and TypeScript | Easier forms and state as the app grows. Adds React, JSX, and more lint rules to learn.                   |
| C. Only `tsc` and a static page   | Smallest setup. No dev server, no hot reload, and a poor contributor experience.                          |

Approach A matches the brief ("a small TypeScript web app using local state")
and the triage comment on the issue.

## Design

### Toolchain

- Package manager: npm. Commit `package-lock.json`.
- Node.js: `^20.19.0 || ^22.13.0 || >=24`. This is the range that Vite 8 and
  ESLint 10 both support. Put it in `package.json` `engines`.
- Dev dependencies only:
  - `vite` `^8.4.3`
  - `typescript` `~6.0.3`. Do not use TypeScript 7: `typescript-eslint` 8.75
    supports only `>=4.8.4 <6.1.0`.
  - `eslint` `^10.17.0`, `@eslint/js` `^10.0.1`, `typescript-eslint`
    `^8.75.0`, `globals` `^17.15.0`.
- `package.json` sets `"private": true` and `"type": "module"`.

### Scripts

| Script              | Command                                              | Purpose                               |
| ------------------- | ---------------------------------------------------- | ------------------------------------- |
| `npm run dev`       | `vite`                                               | Start the local dev server.           |
| `npm run build`     | `vite build`                                         | Write the production build to `dist/`. |
| `npm run preview`   | `vite preview`                                       | Serve the production build locally.   |
| `npm run typecheck` | `tsc --noEmit`                                       | Type check all TypeScript.            |
| `npm run lint`      | `eslint .`                                           | Lint the app's JavaScript and TypeScript. |
| `npm run check`     | `npm run typecheck && npm run lint && npm run build` | Run all checks. Fails on first error. |

Issue #9 adds a `test` script and adds it to `check`.

### Files

```text
.gitignore            # node_modules/, dist/
index.html            # app shell markup, loads src/main.ts
package.json
package-lock.json
tsconfig.json         # strict, bundler resolution, vite/client types
eslint.config.js      # flat config: @eslint/js + typescript-eslint recommended
src/
├── main.ts           # entry point, imports the styles
└── style.css         # tokens and layout of the shell
README.md             # new "Run the app" section
```

`tsconfig.json` uses `strict: true`, `target: ES2022`,
`lib: ["ES2022", "DOM", "DOM.Iterable"]`, `module: ESNext`,
`moduleResolution: bundler`, `noEmit: true`, `types: ["vite/client"]`, and
`include: ["src"]`. The `vite/client` types are necessary: they declare CSS
imports, so `import "./style.css"` passes the type check.

`eslint.config.js` uses `globals.browser`. Its global ignores are `dist/`,
`.patchmill/`, and `.worktrees/`. ESLint flat config does not read
`.gitignore`. Without these ignores, `eslint .` lints the Patchmill tooling
scripts and the nested issue worktrees in the main checkout, and the check
fails.

### App shell

The shell markup is static HTML in `index.html`. `src/main.ts` imports
`./style.css` and does nothing else. This change has no behavior to put in
TypeScript. Later issues add their code to `src/` and render into the poll
area.

Structure:

```html
<main class="app">
  <header>
    <h1>Team Lunch Poll</h1>
    <p>Ask your team what to eat, let everyone vote, and see which lunch wins.</p>
  </header>
  <section id="poll-area" aria-labelledby="poll-area-title">
    <!-- decorative empty plate, aria-hidden -->
    <h2 id="poll-area-title">No poll yet</h2>
    <p>Poll creation and results will appear here.</p>
  </section>
</main>
```

- The page `<title>` is "Team Lunch Poll" and `<html lang="en">`.
- `#poll-area` is the stable mount point for later issues. Issue #3 replaces
  its placeholder content with the create-poll form.
- The section keeps an accessible name. Content that replaces the
  placeholder must keep a heading with the id `poll-area-title`, or update the
  `aria-labelledby` attribute of the section.
- The copy above is exact.

### Frontend design

Frontend design applies. This change creates the first browser-visible layout,
type, and color of the app. The mockup in Companion artifacts shows the
intended look.

Subject: a friendly, low-friction tool for coworkers who pick a lunch spot. Its
job is to tell a new visitor what the app does and where the poll will appear.

Tokens:

| Name    | Value     | Use                                     |
| ------- | --------- | --------------------------------------- |
| Sky     | `#EAF2FB` | Page background                         |
| Ink     | `#1D2B4F` | Headings and body text                  |
| Slate   | `#55627F` | Secondary text                          |
| Tray    | `#FFFFFF` | Poll area surface                       |
| Mustard | `#F4B63F` | Plate rim (decorative only)             |
| Basil   | `#2E7D5B` | Reserved for actions and the winner later |

- Type: headings use the system rounded stack
  `ui-rounded, "SF Pro Rounded", "Nunito", system-ui, sans-serif`, weight 800.
  Body uses `system-ui, sans-serif` with line height 1.6. No web fonts.
- Layout: one left-aligned column, at most `40rem` wide, centered in the page.
  The heading is large (about `clamp(2.25rem, 7vw, 3.5rem)`). The description
  stays under 60 characters per line where possible.
- The memorable element is the poll area: a white tray with a dashed border
  and a simple empty plate drawn in CSS (two circles, mustard rim). It tells
  the visitor "nothing is served yet". Everything else stays quiet.
- Mobile: the tray fills the column width with `1rem` page padding. The plate
  shrinks. Desktop: the page has more top space and the tray padding grows.
- Accessibility: text contrast meets WCAG AA. The plate is decorative
  (`aria-hidden="true"`). The shell has no motion. Later interactive controls
  use a visible 3 px Ink focus ring with a 3 px offset. Do not use Mustard
  for the focus ring: its contrast is only 1.6:1 on Sky, and WCAG 2.1 SC
  1.4.11 asks for 3:1.

The approved project requirements win over the mockup. The mockup wins over
generic design taste.

### README

Add a "Run the app" section after the intro of `README.md`. It lists:

1. The supported Node.js versions.
2. `npm install`.
3. `npm run dev`, and that Vite prints the local URL.
4. `npm run check`, and what it runs.
5. `npm run build` and `npm run preview`.

Keep the existing Patchmill demo text.

## Domain and architecture

This change sets the project structure and toolchain. It adds no domain
concepts. The poll, option, and vote names belong to issue #2, so this change
creates no glossary. It adds no modules, interfaces, seams, or adapters, so
codebase design does not apply. The toolchain choice is recorded here and in
Approaches. It does not need an ADR: the reversal cost is low while the app is
this small.

## Verification

| Criterion                                   | Method                                                                                     |
| ------------------------------------------- | ------------------------------------------------------------------------------------------ |
| Dependencies install from the lockfile      | `npm ci` exits 0.                                                                          |
| Type check, lint, and build pass            | `npm run check` exits 0 and writes `dist/index.html`.                                      |
| The app runs locally                        | `npm run dev`, then open the URL. The heading, description, and placeholder show.          |
| The shell matches the design on two widths  | Open the dev server at 375 px and 1280 px width. Compare with the mockup.                  |
| README commands are correct                 | Run each README command in a clean clone.                                                  |

No automated tests. Issue #9 adds the test runner and the first tests.

## Left to the builder

- Exact spacing, plate size, and CSS structure, within the tokens above.
- A favicon is optional. If added, it must be a local file.

## Visual explanation

What the contributor runs, and what each command uses:

```mermaid
flowchart LR
  dev["npm run dev"] --> vite["Vite dev server"]
  vite --> html["index.html (app shell)"]
  html --> main["src/main.ts"]
  main --> css["src/style.css"]
  check["npm run check"] --> tc["tsc --noEmit"]
  tc --> lint["eslint ."]
  lint --> build["vite build → dist/"]
```

Where later issues plug in:

```text
<main class="app">
  <header>               # this issue: heading + description
  <section #poll-area>   # this issue: "No poll yet" placeholder
    ← #3 create-poll form replaces the placeholder
    ← #4 voting and #5 results render here
```

## Companion artifacts

- `docs/mockups/2026-12-14-team-lunch-poll-app-shell.html`:
  [Full-page mockup](../mockups/2026-12-14-team-lunch-poll-app-shell.html)
- `docs/specs/2026-12-14-issue-1-create-the-team-lunch-poll-app-scaffold-design-explainer.html`:
  [Spec explainer](2026-12-14-issue-1-create-the-team-lunch-poll-app-scaffold-design-explainer.html)

## Planning review

### Pass 1: initial combined review

- Scope: this spec, together with the plan
  `docs/plans/2026-12-14-issue-1-create-the-team-lunch-poll-app-scaffold-plan.md`.
- Reviewer: `reviewer` agent with `claude-bridge/claude-opus-5-5`, thinking
  `xhigh`. The model was passed. The configured model,
  `openai-codex/gpt-6.1-sol`, failed twice with an OAuth refresh error. The
  maintainer approved the fallback to the session model.
- Base revision: `b8fcfd5`.
- Reviewed body SHA-256: `7a6afce229c550bac56830ee96fe03c292a1751d6a0bf5e1d84c0d555c12beea`.
- Survey: the base has only documents (`PROJECT_BRIEF.md`, `README.md`,
  `issues/`). It has no code, tests, glossary, or ADRs. The scaffold creates
  the `npm run check` interface and the `#poll-area` mount point. The reviewer
  checked the versions, peer ranges, and engines with `npm view`.
- Findings:
  - B1 (blocker): `eslint .` also lints `.patchmill/` and `.worktrees/`, so the
    check fails in the main checkout. Accepted. The ESLint global ignores are
    now `dist/`, `.patchmill/`, and `.worktrees/`. The plan has probes for
    them.
  - S1: the Mustard focus ring has 1.6:1 contrast. Accepted. The focus ring
    is now Ink. The mockup is updated.
  - S2: the `aria-labelledby` contract of `#poll-area` was loose. Accepted.
    The App shell section now gives the rule.
  - S3: plan steps assumed a person at a browser. Accepted. These steps are in
    the plan.
  - S4: one sentence of the explainer was wrong. Accepted. The page is
    rebuilt and checked again.
  - S5: the `lib` lists did not match, and the lint probe did not use the
    check command. Accepted. `DOM.Iterable` is in the spec now.
- Limits: the reviewer did not run `npm install`, `tsc`, `eslint`, or `vite`,
  and did not open the HTML in a browser.

### Pass 2: scoped confirmation

- Same reviewer, model, and base.
- Result: B1 and S1 to S5 are resolved in this spec. The new plan-only finding
  N1 is recorded in the plan.
- Final body SHA-256: `d7249d85185fd2a077bd8f865563b1656c963168165a147f3ba67c487014be23`.
- Outcome: `ready`.
