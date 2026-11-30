---
name: delivery-checks
description: Prepare a Trustor Studio change for handoff by running the repository's configured quality checks and reporting their results.
---

Use this skill before handing off an application change or pull request.

1. Check the current diff and preserve unrelated user changes.
2. Run `npm run lint`, `npm run typecheck`, and `npm run build` for application changes.
3. If a command fails, include its actual failure and do not describe the change as verified.
4. Do not claim tests ran when this repository has no configured test suite.
5. State what changed, checks passed or failed, and any remaining manual setup.
