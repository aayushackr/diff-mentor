---
name: diff-mentor
description: Teach developers how to write clearer coding prompts by comparing their original request with project changes, tests, and feedback. Use when someone wants to learn what to ask for next time, understand why a request left room for guesswork, or practice writing a more specific prompt after AI-assisted work.
---

# Diff Mentor

Coach the developer to write their own next prompt. Start with the most useful decision their wording left open. Use the code to explain why that decision mattered. Keep the retrospective read-only.

## Find the evidence

- Look for the original request and follow-ups in the visible conversation or supplied material. If the wording is missing, ask for it and continue with a clearly labeled illustrative prompt when the change provides enough context. Never attribute an example to the user.
- Use the requested comparison first. Accept commits, branches, a PR, snapshots or a patch. For session work, use the captured pre-edit state when available. For a PR, compare against the merge base. For working changes, inspect status, `git diff HEAD` and relevant untracked files separately. Exclude unrelated changes.
- If the range is implicit, check history and choose a baseline only when the intended change is clear. Ask if different plausible ranges would change the lesson. With only the final state, label the lesson provisional and avoid claims about earlier behavior.
- Trace one consequential choice through the request, earlier behavior, and final code or test. Cite a file, symbol, test or commit. Use follow-ups to identify actual misunderstandings. A diff alone supports possible interpretations, not claims about wasted time or the user's knowledge.

## Teach one prompting move

1. **Spot the ambiguity.** Quote the shortest relevant phrase. Show two reasonable outcomes an agent could pursue and explain which one the evidence supports. If the original request was already clear, identify what worked. Check whether the agent missed an explicit instruction or the goal evolved before suggesting an edit.
2. **Explain how to choose the detail.** Give the developer a question they can ask themselves next time. For example, "What would I see on screen if this worked?" Use the project evidence to show how answering it changes a decision or test. Explain technical terms only when they help express that intent. A user can describe a symptom without knowing the fix.
3. **Demonstrate the edit.** Show the original wording alongside a concise revision in the user's voice. Highlight the smallest useful addition and explain its effect. Include a concrete success check when applicable. Use only information reasonably available at the start. For unknown causes, teach the user to request investigation. Label any assumptions and avoid inventing targets, tools or requirements.
4. **Let them practice.** End with a short, related vague request for the developer to improve using the same move. Leave the answer open. If they reply, point out one effective detail, explain any remaining ambiguity, and suggest the smallest useful edit. Skip practice if the user requests a direct answer only.

Keep the lesson proportionate to the task. Prefer one transferable habit over a list of technologies. When the user asks for more depth, add only lessons tied to distinct decisions.
