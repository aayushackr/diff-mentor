# Six one-minute prompting challenges

Pick a bug. Write one sentence you would send to a coding agent, then open the answer. If your sentence would catch the same mistake, it works even if your words are different.

[Hotel bill](#hotel-bill) · [Weather](#weather) · [Product codes](#product-codes) · [Attendance](#attendance) · [Downloads](#downloads) · [Free shipping](#free-shipping)

## Hotel bill

**“Fix the booking total.”** One night costs $60. The price stays at $60 when you select three nights. There are no fees or discounts. What should the agent check?

<details>
<summary>Compare your sentence</summary>

> At $60 per night, switching from one night to three should change the room total from $60 to $180. Switch back to one and check it returns to $60.

**Why it works** — The starting price is already correct. A one-night test would hide the bug. Going back to one also catches a fix that sets the total permanently to $180.

**Technical idea** — A *unit price* is the cost of one item. Distinguish it from the total by supplying a quantity other than one. With discounts, add a separate example for the pricing rule.

</details>

## Weather

**“Make the weather app faster.”** You choose Paris and immediately switch to Rome. Rome's forecast appears first. Then a late reply replaces it with rain in Paris. What should stay visible?

<details>
<summary>Compare your sentence</summary>

> Select Paris, then Rome. Let Rome’s reply arrive first and Paris’s last. Keep Rome’s forecast on screen.

**Why it works** — “Faster” could improve average load time while the screen still shows the wrong city. Your sentence can specify both the order of the choices and the order of the replies.

**Technical idea** — A *race condition* makes the outcome depend on timing. As a harder check, let the older Paris request fail. Its error should leave Rome's forecast alone too.

</details>

## Product codes

**“Improve product search.”** The shop carries `AB-42`. Searching for `" ab-42 "` fails. The shop wants to ignore outer spaces and capitalization while keeping the dash meaningful. What examples would tell you which rule failed?

<details>
<summary>Compare your sentence</summary>

> Find AB-42 using `" AB-42 "`, `"ab-42"` and `" ab-42 "`. Keep `"AB42"` distinct.

**Why it works** — The first two examples change one thing each. The third checks that both changes work together. The last protects a difference that matters.

**Technical idea** — *Normalization* puts values into a consistent form for comparison. A rule that removes every punctuation mark could merge two different products. Ask which differences carry meaning.

</details>

## Attendance

**“Let teachers correct attendance.”** Two students are marked present in the same lesson. Undoing one mark clears both. How would you specify a safe correction?

<details>
<summary>Compare your sentence</summary>

> In the same lesson, mark Ana and Lee present. Undo Ana’s mark. Verify that Ana is unmarked and Lee is still present.

**Why it works** — Checking only Ana lets a “clear everyone” implementation pass. Naming Lee reveals the boundary of the edit.

**Technical idea** — A *data model* describes the facts an app stores. Here a mark belongs to one student in one lesson. To test the other boundary, keep the student fixed and change the lesson.

</details>

## Downloads

**“Make the mobile file list look better.”** On a narrow phone, a long report name pushes Download off the edge. The only difference between two reports is the last word of their names. What must the design preserve?

<details>
<summary>Compare your sentence</summary>

> On a narrow phone, show the full names of two long reports ending in “draft” and “final”. Let me download the final one without scrolling sideways.

**Why it works** — Cutting off the ends could make the button fit while hiding which file you’re choosing. Your example protects the decision and the action.

**Technical idea** — A *responsive layout* adapts to available space. Letting text wrap is one option. Try larger text too, since a layout that works at the default size can still hide the button.

</details>

## Free shipping

**“Fix shipping fees.”** A shop promises free shipping on orders of at least $50. A $51 order ships free, but a $50 order still gets charged. Which three amounts would you tell the agent to check?

<details>
<summary>Compare your sentence</summary>

> Charge shipping at $49.99. Waive it at exactly $50 and at $50.01.

**Why it works** — “More than $50” and “at least $50” agree on both sides. Only the exact $50 check distinguishes them.

**Technical idea** — *Boundary testing* checks the point where a rule changes. For prices in cents, use a one-cent step. For a count of lessons, use one lesson.

</details>

---

[Diff Mentor](README.md) can coach your answer or compare your own project's before and after. Paste the scenario and your sentence after `$diff-mentor` in Codex or `/diff-mentor` in Claude Code. Ask for one hint before a rewrite.
