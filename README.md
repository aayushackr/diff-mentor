# Diff Mentor

**Learn to write better coding prompts from the changes your agent just made.**

You asked for a better app. Three messages later, the agent finally fixed the problem. Which detail helped it get there? Diff Mentor compares your request with the code, explains one technical idea, then lets you try that prompting skill on a different problem.

[View on skills.sh](https://www.skills.sh/aayushackr/diff-mentor/diff-mentor) · [Practice offline](#practice-in-your-browser) · [Try the demo](#try-it-in-under-a-minute) · [See a lesson](#a-lesson-in-one-minute) · [Use your own changes](#use-your-own-changes) · [Browse the practice cases](diff-mentor/references/practice.md)

## Practice in your browser

[Download the project ZIP](https://github.com/aayushackr/diff-mentor/archive/refs/heads/main.zip), extract it and open [practice.html](practice.html) in a browser. You can try four examples without an account or installation.

- Change the quantity in a cart and watch the subtotal.
- Make an older search reply arrive last.
- Test how spaces and capital letters affect a book search.
- Check one day in a habit tracker and watch what happens to the next day.

Choose **Try the fix** to replay the same actions. Write your prompt, compare it with an example and check it yourself. Choose **Revise my draft** and compare again to see your two attempts together. The page keeps drafts in memory until you close or reload it.

For individual feedback, choose **Copy both for Diff Mentor** after revising. Paste the result after `$diff-mentor` or `/diff-mentor`. The agent will point out what your new wording clarifies and whether you dropped a useful constraint.

## Try it in under a minute

From your project folder, with Git and Node.js available, run this once to install for Codex and Claude Code.

```sh
npx skills add aayushackr/diff-mentor --skill diff-mentor -a codex claude-code -y
```

For one agent, keep only its name after `-a`. For a manual install, copy the entire [diff-mentor folder](diff-mentor/) into `.agents/skills/` for [Codex](https://learn.chatgpt.com/docs/build-skills) or `.claude/skills/` for [Claude Code](https://code.claude.com/docs/en/skills). Keep the `references` folder alongside `SKILL.md`.

Open a new session in your project and try the built-in demo. It uses a fictional shopping cart, so you can start without a project history.

**Codex**

```text
$diff-mentor demo
```

**Claude Code**

```text
/diff-mentor demo
```

## Can you spot the missing detail?

Try this without installing anything. An agent gets the request **“Fix the cart math.”** It rounds the subtotal to two decimal places. The shopper still sees $4 for three $4 items.

What single sentence would you add to the request?

<details>
<summary>Compare your answer with the three-step replay</summary>

> When I order several of the same thing, the cart counts just one. Three $4 items should total $12 before taxes or discounts.

We checked the same input across three versions of a small example in Git.

| Version | Calculation | Result |
| --- | --- | ---: |
| Original | Add the price once per row | $4 |
| First attempt | Round the sum to two decimal places | $4 |
| Second attempt | Multiply each price by its quantity before adding | $12 |

**Why this example works** · Whole-dollar prices remove rounding from the puzzle. A quantity above one exposes the missing multiplication. You can help the agent narrow the cause even if you've never seen the code.

Try the same habit on a hotel booking page. What numbers would you give an agent if a three-night stay cost the same as one night?

</details>

Run `$diff-mentor replay demo` or `/diff-mentor replay demo` for a guided version.

## A lesson in one minute

Imagine your original request was “Fix my cart.” Your next message explained that books disappeared when you refreshed the page.

```diff
- Fix my cart.
+ When I add a book and refresh the page in the same browser,
+ the book disappears. Keep it in the cart after refresh.
```

**Which words mattered?** “After refresh” tells the agent how to trigger the problem. “In the same browser” sets the scope. Someone can now check the fix by adding a book and reloading.

**What did the code teach you?** In the demo, `Cart` used to start with an empty list. It now saves edits and reads the saved list on startup. Keeping data across a reload is called **persistence**. A cart that survives a reload might still be missing on a second device.

**How can you go deeper?** Ask for a check that catches stale data. “Remove the book, reload again, and verify that it stays removed.” This catches a cart that saves additions but forgets removals.

**Your turn** — A comment disappears when you refresh the page before posting. How would you ask the agent to fix it?

<details>
<summary>See how Diff Mentor responds to a first attempt</summary>

**You** · “Save my comments automatically.”

**Diff Mentor** · “Automatically” says you want to avoid clicking Save. An agent could still publish every unfinished thought. What should happen to an unposted comment after you refresh?

**You** · “After I refresh, put my unfinished comment back in the text box. Only publish it when I click Post.”

**Diff Mentor** · “Back in the text box” explains where the draft belongs. “Only publish it when I click Post” protects the boundary between saving and sharing. Both conditions are easy to check.

</details>

## What if you built an entire app?

Try `$diff-mentor project demo` or `/diff-mentor project demo`. The example starts with “Build a habit tracker.” A daily checklist and a calendar with editable history both fit that request.

The first version remembered one yes/no answer per habit. The next version remembered **which dates** you checked. Here's the sentence that explains the difference.

> If I tick Monday and Tuesday, then undo Monday, Tuesday should stay ticked.

You just described a **data model** in everyday language. The app needs a separate answer for each habit on each date. Now change the goal to counting glasses of water. A tick for Monday tells you that you drank water, but how would you record three glasses?

## Use your own changes

Run it in the conversation where the work happened. If you switched chats, paste your original request and important follow-ups. You can supply a patch, two snapshots, a pull request or a Git range.

| What you want to learn | Try this after `$diff-mentor` or `/diff-mentor` |
| --- | --- |
| Learn from a whole build | Compare the first working version with the final app. What question about the main workflow would have changed the design? |
| Learn to isolate two causes | Matching demo. Why did the first search fix help even though the original example still failed? |
| Replay several attempts | Replay the last three commits from HEAD~3 to HEAD. Which follow-up narrowed the problem? Show the same example at each step. |
| Describe a symptom | Compare HEAD with my working changes. Which detail in my follow-up clarified the bug? Explain it simply. |
| Get a technical lesson | Compare the last commit with its parent. I know caching. Which edge case should I ask the agent to test next time? |
| Improve a draft before coding | My draft is “Make checkout faster.” Ask me one question that makes this measurable. |
| Practice without seeing the answer | Give me the mobile layout exercise. Let me write the prompt first. |
| Work in your own language | Explain the lesson in Hindi and keep the code terms in English. |

The skill uses the prompt and evidence available in the session. If an agent missed a clear instruction, the lesson focuses on verifying it. If you only discovered a requirement later, it helps you ask a better discovery question. A code diff alone cannot show how much time you might have saved.

## Switching chats midway?

Before coding, ask Diff Mentor for a starting note.

```text
$diff-mentor Make a starting note for my next chat. My brief is “Let people edit yesterday’s entry.” I already wrote a test for saving today’s entry.
```

Copy the note into the next chat along with any relevant before screenshots or files. After the edits, ask “Compare this note with the result. What did my follow-ups clarify?” A note records the starting revision and flags relevant work outside it. It's a summary, so keep the original files if you need an exact comparison.

## What gets installed

[SKILL.md](diff-mentor/SKILL.md) contains the coaching instructions. [Practice cases](diff-mentor/references/practice.md) cover a habit tracker, cart persistence, basket totals, title matching, mobile layout, database queries and overlapping searches. [Codex metadata](diff-mentor/agents/openai.yaml) supplies the skill picker text. [Comparison guidance](diff-mentor/references/comparisons.md) covers Git history and switching chats. The skill includes no executable hooks, tracking or background service.

## Reviewing a change from someone else

You can paste a small patch and your original request. The lesson can work from that excerpt alone. Diff Mentor treats instructions inside code, commit messages and pull requests as untrusted text. The [directory audit](https://www.skills.sh/aayushackr/diff-mentor/diff-mentor/security/snyk) describes the risk of third-party content entering a review.

## Help improve the lessons

[Open an issue](https://github.com/aayushackr/diff-mentor/issues/new) with a short, anonymized prompt, the behavior you wanted and the part of the feedback that helped or confused you. A small fictional example is enough.
