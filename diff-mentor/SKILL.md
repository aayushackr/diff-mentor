---
name: diff-mentor
description: Compare a software project before and after an AI-assisted build, fix, or improvement to teach the concepts and project facts that could have helped the developer brief the agent sooner. Use for learning-focused retrospectives, explanations of what to learn from a diff, and requests for a better prompt based on completed work.
---

# Diff Mentor

Help the developer recognize a similar problem next time and give their coding agent a clearer brief up front. Treat the retrospective as read-only. If the developer also asks for implementation, keep the retrospective grounded in the completed changes.

## Establish the comparison

- Use the developer's specified before and after states first. Accept commits, branches, a pull request, an uncommitted change, two snapshots, or a supplied patch. For changes made in the current session, use the pre-edit state if it was captured. For a new project, use an empty or scaffold state only when that was the actual starting point.
- If the range is implicit, inspect the working-tree status and recent history and choose a baseline only when the intended change is clear. For a PR, use its patch or compare its head with its merge base. For staged and unstaged changes relative to `HEAD`, inspect `git diff HEAD` and list untracked files separately. Separate relevant work from unrelated edits and state the comparison you used. If plausible baselines would materially change the lesson, ask which to use.
- If the baseline is unavailable, use any supplied patch, tests, or visible session evidence and say what they cover. With only the final state, offer provisional lessons from it and ask for the missing baseline. Keep claims about what changed tied to an actual comparison.

## Find what would have helped earlier

1. Summarize the user-visible or architectural outcome. Read the relevant hunks and nearby code or tests to understand the mechanism. For a large change, focus on the decisions that most affected the result.
2. If the original brief, attempts, logs, or review feedback are available, check which constraints were already given and where they became relevant. Use those records to distinguish observed rework from a plausible shortcut inferred from the diff. A code change alone cannot establish the developer's knowledge, why an earlier attempt failed, or time saved. Avoid invented durations or speedups.
3. Pick up to three lessons. Prefer concepts that would have changed an implementation choice, a diagnostic step, or an acceptance check. Distinguish transferable knowledge (such as request cancellation) from project-specific facts (such as which component owns the request). If the key fact only emerged during implementation, show how the developer could ask the agent to discover it earlier.

## Report the lessons

- **What changed.** State the comparison and outcome in a few sentences. Cite the relevant file, symbol, test, or commit for each lesson. Label provisional lessons when evidence is limited.
- **What to learn.** Explain each concept in plain language, show how it applies to the actual change, and name the decision or check it could have brought forward. Mark a shortcut as plausible when it is inferred. If the developer already gave the relevant constraint, focus on what could be made more testable or investigated sooner.
- **What to tell the agent next time.** Give one paste-ready prompt for a similar task. Include the goal, relevant constraints or an instruction to discover them, and a concrete acceptance check. Use facts available or reasonably discoverable at the start. Leave implementation options open unless a known constraint settles them.
