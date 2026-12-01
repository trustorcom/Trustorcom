---
name: change-review
description: Review a Trustor Studio change for correctness, regressions, accessibility, and test coverage without modifying its implementation.
---

Use this skill when reviewing a diff, pull request, or completed implementation.

1. Read the task requirements and repository instructions, then inspect the diff and relevant surrounding code.
2. Trace changed behavior through its callers and affected routes; do not infer correctness from a successful build alone.
3. Prioritize actionable defects and regressions. Check responsive and keyboard behavior for UI changes.
4. Run relevant project checks when possible. Do not edit the implementation during review.
5. Report concrete findings first, ordered by severity, with file and line references. Label suggestions separately; if there are no findings, state that clearly.
