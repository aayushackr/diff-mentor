# Diff Mentor

Diff Mentor is a skill for Codex and Claude Code that turns an AI-assisted code change into a short lesson. It compares the project before and after, explains the concepts behind the changes, and gives you a prompt you can reuse the next time you face a similar problem.

Run it after a feature, fix, or refactor. Give it a pull request, two commits, a patch, or the current working changes. If you have the original prompt or failed attempts, include them so it can check where an earlier instruction could have changed the outcome.

## Install in a project

Copy the [`diff-mentor`](diff-mentor/) folder into the matching skills directory in the project you want to analyze. Create that directory if needed.

| Agent | Skill file in your project | Example invocation |
| --- | --- | --- |
| Codex | `.agents/skills/diff-mentor/SKILL.md` | `$diff-mentor Compare HEAD with my working tree. What should I learn from this fix?` |
| Claude Code | `.claude/skills/diff-mentor/SKILL.md` | `/diff-mentor Compare v1.0.0 with HEAD. What should I have told the agent up front?` |

See the [Codex skill docs](https://learn.chatgpt.com/docs/build-skills) and [Claude Code skill docs](https://code.claude.com/docs/en/skills) for other install locations.

## Example

You asked an agent to make a search box feel more responsive. The diff changes `SearchBox` so an older request can no longer overwrite newer results. The new regression test resolves the two requests in reverse order.

**What to learn.** Responses can arrive in a different order from the requests that produced them. Recognizing that possibility could have prompted a reverse-order test before implementation.

**What to tell the agent next time.**

> Make search results match the latest query. Inspect how overlapping requests are handled. Add a regression test where the newer request resolves first and verify that the older response cannot overwrite its results.

Diff Mentor can suggest a shorter path from the diff. It uses the original prompt and attempt history, when available, to identify actual rework.
