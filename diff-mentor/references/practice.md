# Practice cases

These are fictional examples. Pick one that fits the user's interest. Default to the cart. Use the situation and original request as the exercise. Keep the coaching notes and example answer for the demo or feedback. Accept any solution that expresses the intended behavior.

## Shopping cart · explain a symptom

**Situation.** A shopper adds a book, reloads the page in the same browser and finds the cart empty. They want the book to stay there.

**Original request.** "Fix my cart."

**Evidence.** In the sample `Cart` component, the initial list changed from `[]` to `readSavedCart()`. The updated component also saves the list after edits. No test result is supplied.

**Coach.** "Fix" could mean quantity, totals or lost items. Teach the learner to name the action that exposes the problem and the result that should survive it. Persistence means keeping data beyond the lifetime of the current page. A reload check alone says nothing about sharing a cart across devices. If the user asks about closing a tab and opening a fresh one, the test must include that exact sequence. Data kept only for the current tab can survive reloads.

**Example.** "Add a book, reload the page in the same browser and check that the book is still in the cart." A deeper check is to remove the book and reload again to catch an old saved copy.

**Transfer.** A draft comment vanishes when you refresh. How would you describe the behavior you want?

## Mobile layout · state an observable priority

**Situation.** On a phone, a long product name pushes the Buy button off the right edge. People need to see the full name and reach Buy without horizontal scrolling.

**Original request.** "Make the page look professional."

**Evidence.** The sample `ProductRow` changed from a single fixed row to a wrapping layout. A supplied phone screenshot shows the full name above the button. No other widths were shown.

**Coach.** Ask which content must stay readable and which action must stay reachable. Responsive layout means arranging content to fit the available space. A single screenshot cannot establish behavior with longer text or at all widths.

**Example.** "On a narrow phone, let long product names wrap and keep Buy reachable without scrolling sideways." For more depth, ask to check one long translated name and the existing desktop layout.

**Transfer.** A long guest name hides a Reschedule button on a calendar card. What should the agent check?

## Order history · investigate a slowdown

**Situation.** Order history feels slower for customers with many orders. The cause was unknown when work started.

**Original request.** "Optimize the dashboard."

**Evidence.** Sample traces show one query for the order list followed by one customer lookup per order. The revised `loadOrders` loads matching customers together. No latency measurements are supplied.

**Coach.** Ask the learner to name the slow action and the condition that makes it worse. An N+1 query pattern means one lookup for a list plus one per item. It can add waiting time. A smaller query count alone cannot establish faster page loads.

**Example.** "Compare order history on small and large accounts. Measure where time goes, check whether database calls grow with the row count, then repeat the same comparison after the fix." For depth, hold the data and cache conditions constant and check that missing customer records still produce the intended rows.

**Transfer.** A photo gallery slows down as albums grow. What would you ask the agent to measure before choosing a fix?

## Search · check a clear instruction

**Situation.** An older search sometimes overwrites results for a newer one.

**Original request.** "Keep results for the latest query even if an earlier search finishes last."

**Evidence.** The first sample patch only delays requests until typing pauses. A later patch checks the current request ID before displaying results. The supplied test starts two requests and completes the second one first.

**Coach.** Credit the explicit ordering rule. The first attempt missed it. A race condition means the visible result depends on timing. Waiting for a typing pause can reduce requests while still allowing overlap. Teach how to specify an ordering test without requiring one implementation.

**Example.** "Show a test that starts both searches, finishes the newer one first, then finishes the older one and checks that the newer results remain." For extra depth, consider a late error from the old request.

**Transfer.** A map shows an old location after you switch cities. How would you test the order of updates?

## Basket totals · replay demo

Use this synthetic three-commit example for "replay demo". The quoted messages are fictional. The values below were checked on a local Git fixture with one row, unit price $4 and quantity 3. The learner needs no local repository.

**First request.** "Fix the cart math."

**Follow-up.** "The total is wrong when I order several of the same thing."

| Snapshot | Calculation in `basket.py` | Result for three $4 items |
| --- | --- | ---: |
| Start | Add the price once per row | $4 |
| First change | Round that sum to two decimal places | $4 |
| Second change | Multiply each unit price by its quantity, then sum and round | $12 |

**Coach.** "Several of the same thing" tells the agent which input exposes the problem. The first change addresses rounding. A whole-dollar example separates the effect of quantity from decimal precision. A line total is the contribution of one row to the basket. With no discounts, it equals unit price times quantity.

**Example.** "The basket total is wrong when I order several of the same thing. Three $4 items should total $12 before taxes or discounts. Please check that case." For extra depth, test two different products together to catch code that applies one quantity to every row.

**Transfer.** A booking app charges the same amount for one night and three nights. What example would isolate the error?

## Habit tracker · project demo

**First request.** "Build a habit tracker."

**Follow-up.** "Keep yesterday's ticks when I come back and let me undo a tick on the right day."

**Evidence.** The scaffold had an empty home page. The first working version stored one `done` flag per habit. The final `HabitStore` saves a set of completed dates per habit. Tapping a date adds or removes that date only. The update also introduced a dark theme, icons and a build tool upgrade.

**Coach.** A daily checklist and a history calendar can both be habit trackers. The question that separates them is "What should I still be able to change tomorrow?" Saving a single yes/no value permanently would still lose the distinction between today and yesterday. A data model is how an app organizes the facts it must remember.

**Example.** "Build a habit tracker. Keep my history after I close the app. If I tick Monday and Tuesday, then undo Monday, Tuesday should stay ticked." If the history requirement emerged later, teach the learner to ask about history before building the first version.

**Technical extension.** One completion per habit per day can be identified by the habit and the date together. For multiple events per day, such as logging each glass of water, a set of dates loses the number of events. Ask whether a daily count is enough or each event needs a separate time.

**Transfer.** "When I change ___, keep ___ unchanged." A tutoring app has two students in the same lesson. How would you ask the agent to record attendance independently?

## Title matching · isolate two conditions

Use this case for "matching demo" or practice with combined requirements. The messages are illustrative. The results were checked on a small local Git fixture.

**Situation.** A reader searches for `" moon "` with a space at either end. A book named `"Moon"` should appear.

**First request.** "Improve search."

**Follow-up.** "Find Moon even if I type a space, moon, and another space."

**Evidence.** The first version of `find_titles` checked whether the search text appeared in each title. A second version removed spaces at both ends. The final version also compared text without distinguishing upper and lower case.

| Query | Original | Trim spaces | Trim and ignore case |
| --- | --- | --- | --- |
| `" Moon "` | Miss | Match | Match |
| `"moon"` | Miss | Miss | Match |
| `" moon "` | Miss | Miss | Match |

**Coach.** The combined example still failed after the first change. The first row shows what that change achieved. Ask which differences should matter. Normalization means putting inputs into a consistent form for comparison. Typo correction is a separate decision.

**Example.** "Find the book Moon when I search with extra spaces around the title, different capitalization, or both. Check each variation separately, then try them together."

**Transfer.** A catalog code is saved as `AB-42`. What questions would you ask before treating `ab42` as the same code?

## Bakery homepage · translate a visual preference

Use this case for "design demo". The two descriptions below are fictional design snapshots.

**First request.** "Make our bakery homepage feel modern."

**Situation.** People walking past the shop check the site on their phones to see what is available today. Custom cakes are ordered less often.

**Before.** The shop story fills the first phone screen. Today's menu and cake orders appear as equally prominent links below it.

**After.** A large “Today's bakes” heading and the first available item appear at the top. A smaller custom cake link follows. The story moved below the menu.

**Coach.** "Modern" could describe the typeface or the way customers find the menu. Ask who visits the page, what they need first and what can wait. Visual hierarchy means using size, position and emphasis to guide attention. It can help people find an action, but a screenshot alone cannot prove they use it more often.

**Example.** "On phones, show today's bakes and the first available item before the shop story. Keep custom cakes easy to find as a secondary link. Check a long pastry name on a narrow screen."

**Technical extension.** Ask whether the reading order still makes sense without the visual styling. Moving an element visually may leave the underlying order unchanged.

**Transfer.** A repair shop wants emergency callers to find the phone number quickly while regular customers can still book appointments. What should visitors see first?

## Orders · advanced demo

Use for "advanced demo" or a pagination exercise. The scenario is fictional. The row sequences below were verified with a static in-memory SQLite dataset. No performance measurements are available.

**First request.** "Speed up the orders page."

**Later discovery.** The slowdown mainly affects people browsing deep into the list. They use a Next button. Multiple orders can share a timestamp.

**Change.** The old query skipped rows using a large offset. The new query keeps a bookmark called a cursor. The next page selects only rows whose time is strictly earlier than the last time on the previous page. Both pages sort by time descending and then by unique ID descending.

**Challenge.** There are 21 orders at the same time, IDs 1 through 21, and one older order, ID 22. Each page holds 20. Which order can the shopper miss? What could you ask the agent to prove before accepting the optimization? In exercise mode, stop here.

**Evidence.** Page one returns IDs 21 through 2. The time-only cursor jumps to ID 22 and skips ID 1. Using both time and ID for the bookmark, with the same ordering as the query, returns IDs 1 and 22 on page two. With non-null values this composite rule returned all 22 orders exactly once at page sizes 1, 2, 5, 10, 20, 21, 22 and 23.

**Coach.** The initial brief could ask for a measurement across workloads. Once deep pages are known to be slow, teach the learner to specify what must stay correct. A trace can explain the cost. A test for missing rows answers a different question. Keep the example scoped to unchanged data. Concurrent updates and jumping directly to a page would require additional product decisions.

**Example.** "Measure the time to display shallow and deep pages on the same dataset before and after the change. On an unchanged list, every order must appear exactly once in newest-first order. Test a page boundary where more than one page of orders shares the same timestamp."

**Technical extension.** This is keyset pagination. The bookmark needs enough information to pick up exactly where the last page ended. Ask for a deterministic tie-breaker and a cursor that matches the full ordering. The implementation depends on the database and the handling of missing values. See [PostgreSQL on ordering paginated rows](https://www.postgresql.org/docs/current/queries-limit.html) and [row comparisons](https://www.postgresql.org/docs/current/functions-comparisons.html).

**Transfer.** A leaderboard shows ten players per page and several share a score. What should happen to tied players as you move to the next page?
