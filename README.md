# Diff Mentor

Learn to write clearer prompts for Codex and Claude Code by studying a change you just made. Diff Mentor compares your words with the earlier and improved versions of your project, shows where the agent had to guess, and gives you a chance to practice.

## Example lesson

Suppose you asked **"Make search better."** Your final patch changes `SearchBox` so a slow response for an earlier query can no longer replace the latest results.

**Where could the agent guess?** "Better" could mean faster results or more relevant matches. The patch addresses a third problem. When you type quickly, results for an older query can appear under the new one.

**What question should you ask yourself?** What can I do to reproduce the problem, and what should I see afterward?

**Try this edit**

> Make search better. **When I type "cat" and then "cats" quickly, keep showing results for "cats" even if the "cat" response arrives last. Test that order.**

The added sentence gives the agent a way to reproduce the bug and check the fix. You can describe that behavior even if you have never heard the term *race condition*.

**Your turn.** Rewrite "Fix the cart" for a case where a shopper clicks Add twice quickly. What should the quantity show?

## Install

Copy the [diff-mentor folder](diff-mentor/) into the skills directory for your project. Create the parent directories if needed.

| Agent | File location |
| --- | --- |
| Codex | `.agents/skills/diff-mentor/SKILL.md` |
| Claude Code | `.claude/skills/diff-mentor/SKILL.md` |

See the [Codex](https://learn.chatgpt.com/docs/build-skills) and [Claude Code](https://code.claude.com/docs/en/skills) guides for personal installation.

## Use it after a change

In Codex, try

```text
$diff-mentor Compare HEAD with my working changes. My prompt was "Make search better." Teach me how to make that request clearer.
```

In Claude Code, try

```text
/diff-mentor Compare the last commit with its parent. Use my original request in this chat and give me one prompting habit to practice.
```

You can also supply a patch or two snapshots. Include the original request and any follow-ups if they are outside the current chat. Those messages help distinguish a vague instruction from a missed requirement or a goal that changed along the way.
