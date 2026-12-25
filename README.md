# Diff Mentor

Learn to write better coding prompts from a project you just worked on. Diff Mentor compares your original request with the changes, shows you how to describe the outcome in everyday words, and teaches a technical idea you can use in a similar project.

You can start with "Explain it like I'm new" or ask for a deeper look at trade-offs and testing. If you give no preference, you get both levels in one short lesson.

## Example lesson

**Your prompt** · "Make search better."

Suppose the original search box showed results for "cat" even after you typed "cats". The updated `SearchBox` ignores replies for older searches. Its new test makes the older reply arrive last.

### How could you say it more clearly?

"Better" could mean faster results or more relevant matches. The clue here is **when the wrong results appear**. Ask yourself, "What did I do just before it went wrong, and what did I expect to see?"

> When I type "cat" and then "cats" quickly, the results sometimes switch back to "cat". Keep the results for my latest search on screen.

Those extra words tell the agent how to reproduce the problem and how to tell whether the fix works.

### What technical idea can you use next time?

This is a **race condition**. Two searches are in progress at once, and the result depends on which reply arrives last. The rule you want is **latest query wins**. Only the current search may update the results.

You might also hear about **debouncing**, which waits for a pause in typing before sending a search. It can reduce the number of searches, but two searches can still overlap if you pause between them.

Once you recognize that pattern, you can add a precise test to your prompt.

> Check for a race condition. Test two overlapping searches by returning the second reply first. Verify that the older reply cannot overwrite the newer results.

The test makes the bug reproducible without relying on typing speed or a slow connection.

### Try it on another project

When a screen changes after you have moved on, ask which action should still be allowed to update it.

You select Paris in a weather app, switch to Rome, and then see Paris temperatures under the Rome heading. How would you rewrite "Fix the weather screen" in your own words? For an extra challenge, describe how to reproduce the bug in an automated test.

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
