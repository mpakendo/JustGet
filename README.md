# JustGet

JustGet is a mobile-first shopping list for repeat trips. Tap an item to
move it from **To get** to **Inactive**. Tap it again when you need it
next time. Filter the list to see what's left to buy, add items by name
or emoji, and delete entries you no longer want to keep.

One list is saved in the current browser's localStorage for this site.
Clearing site data removes it. Lists do not sync across browsers or devices.
A first visit starts with seven example items. Reloading an empty list
currently brings those examples back.

## Run locally

Use Node.js 20.9 or later and npm. From the repository root, run

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No account, API key or database
is required. Local development and the deployed site have separate lists.

## Check and build

| Command | Purpose |
| --- | --- |
| `npm test -- --runInBand` | Run the Jest suites once |
| `npm run test:watch` | Watch for changes during development |
| `npm run lint` | Check the code with ESLint |
| `npm run build` | Build the production application |
| `npm start` | Serve the production build locally after building |

The application uses Next.js App Router, React, TypeScript and Tailwind CSS.
AWS Amplify hosts the deployment connected to `main`. Check the branch and
review the diff before pushing to `main`, as a push can trigger deployment.

## Project documentation

- [Shopping list behaviour, architecture and design references](docs/specs/01-overall-application.md)
- [Emoji selection and name suggestions](docs/specs/02-emoji-selection.md)
- [Development and review workflow](docs/workflow.md)
- [Coding agent instructions](AGENTS.md)
