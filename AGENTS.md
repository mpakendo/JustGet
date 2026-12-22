# Working on JustGet

JustGet is a mobile-first shopping list built with Next.js App Router, React,
TypeScript and Tailwind CSS. Inactive items form a reusable catalogue. Keep
them available for future trips unless the user explicitly deletes them.

## Before making changes

- Read the [development workflow](docs/workflow.md) for the planning, manual
  verification and review steps. For feature work, implement one agreed step
  at a time and wait for the developer's feedback before starting the next.
- Check the relevant [specifications](docs/specs/) and the current code.
  Flag differences that affect the requested change. Confirm ambiguous
  behaviour before changing it.
- Check the working tree for edits made since the last step. Preserve
  unrelated work, including changes made during manual verification.

## Code and tests

- Keep routes and metadata in `app/`, UI in `components/`, list state in
  `hooks/useShoppingList.ts` and domain logic and persistence in `lib/`.
- Keep browser storage access behind `lib/storage.ts`. Preserve existing
  saved lists and ensure the first client render matches the server HTML.
- Prefer small, conventional changes. Explain new dependencies or major
  design choices. Remove temporary demonstration code when it is superseded.
- Cover non-trivial logic with focused Jest tests in `__tests__/`. Include
  relevant edge cases and failure paths. Update the specs alongside approved
  changes to behaviour.

## Commands and handoff

Run commands from the repository root. Use `npm ci` for a fresh installation,
`npm test -- --runInBand` for tests, `npm run lint` for ESLint and
`npm run build` for a production build. Report any checks skipped or failing.

The developer runs `npm run dev` for interactive verification and controls
commits, pushes and deployment unless explicitly requested otherwise.
