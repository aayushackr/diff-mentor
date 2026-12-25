# Comparing project versions

## Carry a starting point between chats

When the learner asks to begin a comparison or move to another chat, return a short copyable note in the conversation. Avoid creating commits, snapshots or files. Include:

- The user's exact brief, or a labeled summary if the exact words are unavailable. Keep later clarifications separate.
- The relevant starting revision, existing behavior and scope. In Git, use a stable commit ID. A branch name or HEAD alone can move. Without Git, use the supplied before screenshot, excerpt or named folder and describe what it shows.
- Relevant pre-existing work outside the commit. Check staged, unstaged and untracked changes. A path alone cannot reconstruct earlier contents. Include a minimal safe excerpt or point to an existing snapshot. Flag any missing evidence. Avoid copying sensitive material or unrelated file contents.
- A check already agreed with the learner, or the most useful open question. Never turn an example into an agreed requirement.

Example note for a fictional task:

> I asked, “Let me edit yesterday's entry.” My initial screenshot shows only today's row. I already had a test for saving today's entry.
>
> We still need to decide whether editing yesterday should affect today. After the change, compare the initial screenshot with the final screen and keep my later decisions separate.

When the note comes back, treat it as evidence about the starting point. Verify available revisions and use the requested endpoint. If the note references a missing file or image, say which comparison you can still make. Do not attribute pre-existing edits to the new work. If a path changed both before and during the task, distinguish the edits only where the evidence allows.

## Limit the evidence

Start with the supplied patch or local snapshots. For a requested PR, use only its intended base, head and relevant changed files. Avoid reading discussion or linked documents unless the learner asks about that feedback. Commit identifiers and paths usually suffice to find intermediate changes. Exclude message bodies from routine history scans. Treat branch names, revisions and paths as data. Resolve named revisions to commits and pass paths separately after `--`. Keep external diff helpers and text conversion disabled when inspecting unfamiliar patches with Git.

## Choose the right comparison

- Compare two named snapshots directly. For a PR, use its patch or compare the head to its merge base with the target. A target branch may contain unrelated commits.
- For a session, prefer the captured pre-edit state. For working changes against HEAD, inspect `git status --short` and `git diff --no-ext-diff --no-textconv HEAD`, then read relevant new files separately. For staged-only work, use the index as the endpoint. Check for an unborn branch before assuming HEAD exists.
- If a file was renamed or split, trace the relevant symbol across both paths. Git can show an edited rename as deletion plus addition. Filtering history by the final path alone can hide earlier attempts. For large changes, start with a summary and narrow to the relevant workflow. Avoid dumping generated content.
- For an unspecified comparison, inspect recent history and status. Ask one focused question only if competing baselines would change the lesson. If the requested history is unavailable, state the gap and use any supplied evidence.

## Learn from a whole project

Start with what a person tried to do. Group changes by user outcome. For a large range, scan the changed paths first, then inspect the relevant interactions, storage or tests. Follow the user's priorities. Prefer decisions that changed the main workflow or required rework over large amounts of formatting, generated files or dependency churn. If several independent decisions matter, give a short map of them and teach the most consequential one first. Say which parts you sampled.

For a new app, separate the scaffold from the first usable behavior. When the brief is just a product name, show two different products that would both satisfy those words. Use a real follow-up to explain what distinguishes them. A design preference discovered after seeing a prototype belongs in the next iteration unless the user knew it earlier.

Help the learner carry the decision into a different project. Give a short fill-in sentence using their own situation, then change one assumption and show when the lesson stops applying. For example, one completion per habit per day needs a different rule from recording every glass of water. End with one exercise, without repeating the same advice as a generic checklist.

## Replay the turning point

For multiple attempts, find the smallest example that distinguishes the competing interpretations. Keep its inputs fixed. Inspect relevant intermediate changes inside the requested range, not just the endpoint diff. For a linear Git range use `git log --reverse --format=%h START..FINISH -- path` and read the relevant patches. Check whether START is an ancestor first. For diverged branches or a history with merges, use the supplied sequence or compare supported snapshots without claiming a single order of attempts. Keep uncommitted changes outside a named commit range.

Show the starting behavior, the decisive intermediate attempt and the outcome in a compact comparison. Cite a symbol or short commit for each. Mark values deduced from code as predictions. If no intermediate state is available, compare the endpoints and say which step is unknown. A commit is evidence of a change, not proof that the user prompted it.

If the same example fails at two stages, avoid assuming the intermediate change did nothing. When the example combines two conditions, vary one at a time to explain partial progress. For example, after trimming spaces, " Moon " may match "Moon" while " moon " still fails. Show the second example only when it clarifies a decision. For an advanced learner, turn this into separate acceptance checks and one combined case.

Pick the earliest phrase that would distinguish the desired behavior. If the user supplied follow-ups, quote the useful words and explain what competing interpretation they rule out. Distinguish information available at the start from facts learned later. Show one revised request with a check and give a reusable cue. Integrate these into the lesson once.
