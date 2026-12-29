# Diff Mentor

**Learn to write better prompts from the code you just built with Codex or Claude Code.**

```diff
- Fix my cart.
+ When I add a book and refresh the page in the same browser,
+ the book disappears. Keep it in the cart after refresh.
```

“After refresh” tells the agent how to reproduce the bug. “In the same browser” tells it how far the fix should go. Diff Mentor finds details like these in your follow-ups and shows how to use them earlier next time.

In this example the cart now saves its contents between page loads. That technical idea is called **persistence**. Want a more revealing test? Remove the book, refresh again and check that it stays removed.

[Try a one-minute challenge](CHALLENGES.md) · [Practice offline](#practice-in-your-browser) · [Use your own changes](#use-your-own-changes) · [View on skills.sh](https://www.skills.sh/aayushackr/diff-mentor/diff-mentor)

## Install

Run this in your project folder with Git and Node.js installed.

```sh
npx skills add aayushackr/diff-mentor --skill diff-mentor -a codex claude-code -y
```

For one agent, keep only its name after `-a`. For a manual install, copy the entire [diff-mentor folder](diff-mentor/) into `.agents/skills/` for [Codex](https://learn.chatgpt.com/docs/build-skills) or `.claude/skills/` for [Claude Code](https://code.claude.com/docs/en/skills). Keep the `references` folder alongside `SKILL.md`.

Start a new session in that project. Choose one command for your agent.

| Codex | Claude Code | What you'll practice |
| --- | --- | --- |
| `$diff-mentor demo` | `/diff-mentor demo` | Describe a bug in everyday language |
| `$diff-mentor badge demo` | `/diff-mentor badge demo` | Decide whether “after 10 lessons” includes lesson 10 |
| `$diff-mentor design demo` | `/diff-mentor design demo` | Turn “make it modern” into a clear design request |
| `$diff-mentor project demo` | `/diff-mentor project demo` | Explain which details an app should remember |
| `$diff-mentor replay demo` | `/diff-mentor replay demo` | Find the turning point in a series of fixes |
| `$diff-mentor advanced demo` | `/diff-mentor advanced demo` | Catch a missing order in a pagination optimization |
| `$diff-mentor matching demo` | `/diff-mentor matching demo` | Isolate two problems in one search query |

## A lesson from building Diff Mentor

We ran `$diff-mentor design demo` in a read-only Codex CLI session. Codex recognized the skill, but the local file reader was unavailable. The demo asked us to paste the bakery example by hand.

| What changed | What the learner saw |
| --- | --- |
| [Earlier version](https://github.com/aayushackr/diff-mentor/blob/416ea5ffa1d4f6796a4df5c2709cd9be32d34641/diff-mentor/SKILL.md) needed a separate file for the example. | The lesson stopped before it began. |
| [Revised version](https://github.com/aayushackr/diff-mentor/commit/b93f96400ad26d5bff62284129d8b074c2cd0768) included the essential facts in the main instructions. | The same command explained why a bakery should show today's menu first and offered a practice question. |

The design lesson had a hidden **dependency**. It relied on the agent being able to read another file. Here’s how you could ask for that behavior next time.

> Once the skill loads, the first demo should work even when the agent can't open any more files. Test it in that situation. The learner should get an example and a practice question without extra setup.

The same question helps with other projects. If the map on a restaurant website fails to load, can a visitor still find the address?

## Practice in your browser

[Download the ZIP](https://github.com/aayushackr/diff-mentor/archive/refs/heads/main.zip), extract it and open [practice.html](practice.html). Try a cart, overlapping search replies, title matching, a habit tracker, a mobile shop layout or a lesson badge. The page works offline.

1. Trigger the problem and choose **Try the fix** to replay the same actions.
2. Write your prompt. Compare it with an example and check which details you included.
3. Choose **Revise my draft** and compare again to see additions underlined and removed words crossed out. Look for useful details that disappeared.
4. Open **Can you use this idea in a different project?** Try a sentence of your own. **Copy for a hint** includes only the new scenario and your new sentence. Reveal three possible prompts to see which mistakes each would catch or miss. The public challenge link includes no drafts.

For personal feedback, select **Copy both for Diff Mentor**. Paste the result after `$diff-mentor` or `/diff-mentor`. The agent can point out a useful detail you added or a requirement you accidentally dropped. Drafts stay in this tab until you reload or close it.

<details>
<summary>See how Diff Mentor responds to a first attempt</summary>

**You** · “Save my comments automatically.”

**Diff Mentor** · “Automatically” says you want to avoid clicking Save. An agent could still publish every unfinished thought. What should happen to an unposted comment after you refresh?

**You** · “After I refresh, put my unfinished comment back in the text box. Only publish it when I click Post.”

**Diff Mentor** · “Back in the text box” explains where the draft belongs. “Only publish it when I click Post” protects the boundary between saving and sharing. Both conditions are easy to check.

</details>

**Bring your own example.** Choose **My project** and enter what you asked for, what happened and what you clarified later. Choose plain language, technical depth or a hint. Review the request before copying it into your agent. You can also enter just a draft before coding, or add a second attempt to compare the wording. Long drafts display in full without highlighting.

<details>
<summary>Can a more specific prompt still lose something?</summary>

**First attempt** · “Let me delete a note offline and undo within ten seconds.”

**Revision** · “Add an Undo button for ten seconds after I delete a note.”

The revision tells the developer which control to use, but it drops **offline**. An app could show the button and still refuse to delete anything without a connection.

Try combining the two promises in one check. “In airplane mode, delete a note. Tap Undo within ten seconds and confirm the note comes back.”

If you deliberately changed your mind about offline support, say so. Diff Mentor can then evaluate the new goal. If two drafts promise the same behavior, plain language is enough.

</details>

**When the agent can’t read your files**, paste short snippets into **What happened before?** and **What happens now?**. Add an intermediate attempt if you have one. **See changed lines** compares each step locally and keeps indentation. Remove sensitive details and check the preview before copying. A changed line alone cannot tell you whether a test passed.

## Use your own changes

Run Diff Mentor in the chat where you built the feature. If the original request or follow-ups are missing, paste them with a patch, two snapshots, a PR or a Git range.

```text
$diff-mentor Compare HEAD with my working changes. Which words in my follow-up helped most? Teach me the idea behind the fix and give me a different example to try.
```

For Claude Code, start with `/diff-mentor`. Tailor the rest to your situation.

| When | What to ask |
| --- | --- |
| Before coding | My draft is “Make checkout faster.” Ask me one question that makes this measurable. |
| After several attempts | Replay HEAD~3 to HEAD with one test case. Which detail narrowed the problem? |
| After building an app | Compare the first working version with the final app. Which user decision shaped the design? |
| For technical depth | I understand caching. Which edge case would distinguish these implementations? |
| For a simpler explanation | Explain the lesson in Hindi and keep the code terms in English. |
| To practice | Give me the mobile layout exercise. Let me try before showing the answer. |

**Switching chats?** Ask for a starting note before editing. Bring it into your next chat with any relevant earlier files or screenshots. It records your brief, the starting revision when available and relevant work outside that commit. Keep the original files for exact comparisons.

## Take one habit to your next project

Ask “Give me a lesson card for next time.” You can also open **Keep the lesson** after a practice comparison. A card leaves out your project details.

> **When** · Changing one record could affect a neighbor.
>
> **Ask** · Which record should stay untouched?
>
> **Check** · Set up two records. Edit one and verify both outcomes.

Save those three lines in your own notes. Paste them into a later chat with `$diff-mentor` or `/diff-mentor` and one of these requests.

- “Give me a new practice situation for this card. Let me try first.”
- “Did I apply this idea in my new draft? Tell me which words show it.”
- “The new feature edits a whole group. Does this check still make sense?”

The last question matters. For a group edit, change two selected records and check a third *unselected* record. The habit carries over even though the example changes.

## What the skill can verify

The [coaching instructions](diff-mentor/SKILL.md) use evidence from your conversation and [project comparison](diff-mentor/references/comparisons.md). A diff can show what changed. Follow-ups help distinguish an unclear brief from a missed instruction or a decision made later. The skill avoids guessing how much time you saved.

The installed folder also contains [practice cases](diff-mentor/references/practice.md) and [Codex picker text](diff-mentor/agents/openai.yaml). The offline page is separate. The skill has no executable hooks or background tracking.

When reviewing someone else's changes, you can supply just the relevant excerpt. Diff Mentor treats instructions inside project files and PRs as untrusted text. See the [third-party content audit](https://www.skills.sh/aayushackr/diff-mentor/diff-mentor/security/snyk).

For contributors, [check the coaching and offline exercises](tests/README.md) with eight sample requests and a local test command. The tests stay outside the installed skill.

[Share feedback](https://github.com/aayushackr/diff-mentor/issues/new) with an anonymized example and the part of the lesson that helped or confused you.
