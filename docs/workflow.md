# Development workflow

Use this process for feature work. Planning, implementation and review can
be carried out by the same contributor or assigned separately. Keep small
corrections proportional to their scope.

## 1. Agree on the change

Start with the expected user experience. Read the relevant [specs](specs/)
and compare them with the current implementation. Describe any discrepancy
that affects the change and identify decisions the developer needs to make.

For substantial changes, write or update a feature spec before coding.
Cover scope, interactions, data and persistence, accessibility, error cases
and acceptance criteria as applicable. Propose small steps, each with a way
to observe the result. Wait for approval of the scope and plan.

## 2. Implement one step

Summarise the agreed step, make the smallest useful change and run focused
checks. Include tests for new logic and relevant edge cases. Keep the
application runnable during intermediate steps.

## 3. Hand over for manual verification

At the end of each step, give the developer a short walkthrough.

1. List changed files, significant decisions and assumptions.
2. Provide an observable result, even early in development. For example,
   display the seed items as a plain list before implementing tile styling.
   For a change without visible UI, give a focused check and expected output.
3. Give reproducible instructions and the expected result. The developer
   starts the application with `npm run dev` and can inspect or edit the code.
4. Report test results, limitations and anything that deserves closer review.

Stop for questions and explicit approval before starting the next step.
Re-read any files edited during the checkpoint. Remove demonstration code
when the permanent implementation replaces it.

## 4. Review the completed feature

Review the diff against the agreed behaviour. Use an independent reviewer
when requested. Check for regressions, missed edge cases, excessive complexity,
unclear names, accessibility issues and missing tests.

Report findings in priority order, with affected files, impact and the
smallest useful correction. Keep review feedback separate from edits.
When the scope includes corrections or testing, add focused regression
tests and report what they cover. Identify gaps requiring manual checks.

## 5. Finish

Reconcile the specs with approved changes and remove obsolete instructions.
Run the relevant checks in [AGENTS.md](../AGENTS.md) and review the final
diff. Distinguish existing failures from new regressions. Summarise the
result and any open decisions for the developer before release.
