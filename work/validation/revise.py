from pathlib import Path
w=Path('work/validation')
out=Path('outputs')
def update(name,edits):
 s=(w/name).read_text()
 for before,after in edits:
  assert before in s,before
  s=s.replace(before,after,1)
 (out/name).write_text(s)
additions="""| **21 · Recurring work** | Keep the service, each due delivery and each attempt separate. Catch up missed periods. End or renew future coverage explicitly. | A concise briefing must still expose overdue work from an earlier period. |
| **22 · Interrupted actions** | Keep the manager accountable through a change of worker. Recover the first attempt’s outcome before retrying. Recheck authority before anyone acts. | Reconciliation can take longer than resending. The counterparty is spared a duplicate. |
| **23 · Competing promises** | Reserve scarce resources before outsiders can rely on an offer. Check every shared limit at the moment of reservation. Count each amount once as it becomes committed. | Waiting for a definitive answer may delay another attractive opportunity. |
| **24 · Learning from work** | Separate past evidence, replay, prediction, authorized trial and adoption. Keep a recovery owner for work affected by rollback. | A useful shortcut takes longer to adopt. Reviewers retain independent judgment. |
| **25 · Surviving an absent party** | Before a protected engagement starts, give both parties a way to file, dispute and seek settlement even if the hiring agent or platform disappears. | An independent recipient, reviewer and fallback may add cost to an unfamiliar engagement. |
| **26 · Optional blockchain** | Describe the assurance each party needs. Start with company confirmation and, when needed, a trusted intermediary. Consider independent settlement or a private proof only for a demonstrated gap. | The same agreement must say which sources decide disputed facts. Supporting an additional route adds recovery and privacy risks. |

## How a promise survives change

A useful briefing names what someone can still rely on. For instance, on returning in March the founder might see the following.

> **Aster received March’s report. February is still overdue.** Mira left after sending it. Noor has the report and is checking the recipient’s record before sending anything again. The service manager will contact the agreed alternate tomorrow if the receipt is still missing. April remains outside the agreement.
>
> **See the February delivery** · **Inspect the agreement**

This is a combined design example. It requires no founder action. Aster sees its promised dates and recovery contact. The manager sees the staffing history, authority gap and alternatives. A different client sees none of it.

### The records people need

| What to open | What stays with it | What can close it |
|---|---|---|
| Service agreement | Parties, mandate, calendar and time zone, coverage, renewal, notice, budget, stop conditions, escalation and substitutes. | End of future coverage or agreed exit. Keep outstanding deliveries visible until settled. |
| Due delivery | Agreement, period or milestone, original due date, accountable role, current holder, evidence needed and next check. | Verified completion under the terms, or a recorded release or amendment by those entitled to agree. Late stays late. |
| Attempt | Exact action, version, recipient, actor, authority at the time, expected effect and matching evidence. | Confirmation, confirmed absence of the effect, or a documented resolution. Unknown stays open. |
| Commitment | Exact terms and parties, reservations, accepted amount or capacity, applicable limits, receipts, outstanding claims and settlement. | Fulfilment, cancellation under the terms or a resolution with the remaining balance accounted for. |

On return after an absence, compare covered periods to recorded deliveries. Restore each missing occurrence once, with its original due date. A reminder may arrive twice. Finishing March cannot erase February. A pause on **new commitments** keeps accepted work due. A **stop on execution** also halts affected actions. Show affected deadlines immediately and assign a manager to seek authorized cover, notice or renegotiation. Resumption requires a fresh check.

### A handover ends with acceptance

1. Preserve the last confirmed state, pending evidence, next check time and who is waiting. The manager covers a vacancy until the recipient accepts. If the manager is missing, use the named alternate or escalate to the role owner. Never assign work to a departed user.
2. Transfer only relevant material. Confirm the recipient’s authority for the next action separately. Keep unanswered requests attached to their original versions. An outgoing worker’s grant cannot be reused.
3. For an uncertain effect, consult the designated record or recipient. A match rules out a retry. Confirmed non-delivery permits a fresh attempt within current authority. Conflicting evidence opens a reconciliation case. Keep the underlying promise and any reservation visible.
4. Every wait has a responsible role, next check, latest useful intervention time and fallback. If the fallback also fails, show the exposure to the agreement owner before the deadline. Continue other work. An elapsed timer alone proves neither failure nor permission.
5. The independent reviewer receives the actual correction and evidence directly. Report **accepted handover**, **verified result** and **closed obligation** separately.

### Decide which promise can be made

Protect existing obligations first. For each relevant account and time period, subtract distinct outstanding commitments, unconverted reservations and expenditure already charged to that limit. Keep cash on hand, forecast revenue and spending authority separate. A payment replaces the corresponding liability in the period’s calculation. A refund affects availability only once confirmed and only if the applicable budget permits reuse.

A shared budget with €1,000 allowed and €700 promised has €300 free. A €180 reservation leaves €120, so a €200 recording must wait or change scope. Both teams may research options. Accepting the €180 offer still leaves €120. A definitive decline restores €300. An issued offer with an unknown outcome keeps its hold. A stale acceptance goes to the earlier offer’s history and, if contradictory, to reconciliation. It never accepts a replacement offer.

Apply the same test to a specialist’s calendar and protected revision time. Use the organization’s agreed priorities for competing proposals. Where none apply, honor the first valid reservation. A higher priority does not cancel a promise. If two existing promises become incompatible, the manager first seeks qualified cover or a scheduling change within both agreements. Otherwise seek the affected parties’ consent before changing either promise. Show the cost of each option to the role with authority over it.

### Let the organization learn safely

A team may propose a procedure with its evidence, intended scope, success measure, stop condition and responsible owner. Replay a past example without contacting anyone. Trial a permissible variation on separately authorized work. A reviewer asking for a correction can be evidence that routing succeeded. Measure acknowledgment and missed handovers separately from review verdicts.

Adoption changes the procedure for new work within the approved scope. Existing cases retain their procedure unless an authorized transition covers them. Binding changes to authority still take effect as agreed. On rollback, restore the previous route for new work and inspect every affected open case. Reassign missed requests, keep the trial record and verify recovery. A changed procedure never grants spending rights, removes independent review or transfers a client’s private material.

### Work across a company boundary

The [outside specialist journey](external-trust.md) separates company authority, funding, delivery, acceptance, dispute and settlement. Each can fail independently. The organization chooses the terms and acceptable evidence. The platform shows the parties what they can rely on, what remains unresolved and how to continue without the original agent. Internal handoffs, creative decisions and the briefing have no dependency on a ledger.

"""
s=(w/'functional-design.md').read_text()
update('functional-design.md',[
 ('First complete design pass','Revised after scenario validation'),
 ('[Try the walkthrough](walkthrough.html)', '[First walkthrough](walkthrough.html) · [Continuity walkthrough](continuity.html) · [Validation findings](validation.md) · [Blockchain and external trust](external-trust.md)'),
 ('**What to test first.**','**First field test.**'),
 ('The walkthrough uses fictional examples, runs locally and makes no external commitments. It exercises interactions only.', 'The two local walkthroughs use fictional examples. [Scenario checks](validation.md) cover the interaction and decision rules. They make no external commitments.'),
 ('\n\n## When a decision really needs someone','\n'+additions+'## When a decision really needs someone'),
 (s[s.index('**Limits of the walkthrough.**'):],"""[Open the continuity walkthrough](continuity.html). Each tab lets you choose events in different orders, see why certain actions are blocked and inspect the record. The specialist example compares two possible ways of protecting the same agreement.

| Case | Try this | Check the result |
|---|---|---|
| Every month | Pause new work, move to March, replay February’s reminder and verify March first. | February stays overdue exactly once. Renewal waits. |
| Changing hands | Let Mira leave before the receipt arrives. Compare confirmed delivery with confirmed non-delivery. | Only one path permits a retry. Noor needs a grant and Tess still checks the result. |
| Shared budget | Reserve €180, issue the offer and try the €200 proposal. Decline the first, then issue a replacement. | A timeout cannot free the money. An old answer cannot bind the new offer. |
| Learning | Replay the shortcut, try an independent reviewer, adopt after a successful trial and simulate a missed review. | The old practice resumes. The manager still owes the missed handover. |
| Outside specialist | Compare settlement methods. Fund the review, remove the agent and dispute delivery. Replace the reviewer. | A dispute blocks ordinary release. A ruling allows a claim. Only a separate confirmation closes it. |

**Scope of the demonstration.** Progress stays in this browser when local storage is available. Reset affects the selected example. The score is described, the cave is illustrated and all actors, evidence, dates, payments and builds are simulated. The examples demonstrate selected controls. Onboarding, a unified portfolio, live identity checks, independent services and real agent continuity remain outside these prototypes.

## What still needs real evidence

In a later field trial, observe the routine Elsa change, a replacement during review, a failed deployment and a reserved compatibility choice. Count founder relays separately from decisions and voluntary participation. Ordinary and replacement work should need zero relays. A genuinely reserved exception should generate one substantive decision with a recommendation. Have a participant independently identify the tested staging build, then see whether they entrust the team with a second ongoing responsibility.

The [validation record](validation.md) separates the checks already run from those field tests. Implementation, infrastructure, provider selection, real commercial commitments and public activity stay outside this design exercise.
""")])
update('working-design.md',[
 ('Working design 04','Working design 05'),
 ('[Try the walkthrough](walkthrough.html)', '[First walkthrough](walkthrough.html) · [Continuity walkthrough](continuity.html) · [What the tests found](validation.md)'),
 ('\n\nThe studio decides whether a reflection',"""
| Track recurring obligations, reservations and unresolved effects when assignments change. | Which calendar, spending limits, priorities and substitutes apply. |
| Show a counterparty the exact offer and its assurance, evidence and recovery terms. | When a company confirmation suffices, when to require funding and which independent parties both sides trust. |

The studio decides whether a reflection"""),
 ('These are proposed observations for a future walkthrough. None has been run against a product.', 'These observations guide the design. The [validation record](validation.md) identifies which paths were exercised in local simulations and which still require real participants.'),
 ('In the next walkthrough, count', 'In a field trial, count'),
 ('Sipke delegated remaining functional design choices and reserved critical decisions.', 'Sipke delegated remaining functional design choices and reserved critical decisions. Decisions 21–26 record adjustments after the [scenario checks](validation.md), including the [role of blockchain](external-trust.md).')])
update('autonomy.md',[
 ('## 5. Checks for the next walkthrough',"""## 5. When authority or evidence changes

**Before making a promise.** Check the exact terms, recipient, current representative, remaining capacity and every applicable limit together. Reserve the resource before issuing a firm offer. Concurrent proposals cannot rely on the same funds. A preliminary check creates no right to spend. If the terms or availability have changed, explain the difference before proceeding.

**After acceptance.** Revoking a grant prevents future acts under it. Keep the original acceptance and company obligation. The responsible manager must arrange an authorized successor or seek a change with the other party. A person who takes the assignment needs their own grant for each protected action. Recheck the independence of a replacement reviewer.

**When an answer arrives late.** Match it to the request, terms, actor, purpose, version and attempt it answers. Retain earlier replies with the earlier request. A contradictory report of an external effect opens a reconciliation case. Do not silently drop it, apply it to a new offer or release the hold. A stale screen must show what changed and require a fresh action.

**When someone is unavailable.** At the agreed check time, route the request to the authorized alternate. If none can act, the accountable manager owns the risk and seeks a remedy from the relevant agreement owner. The rest of the organization continues. A pause on new work leaves existing duties due. An execution stop also suspends affected attempts and exposes deadlines at risk.

**When time matters.** Silence cannot supply a missing approval. An agreement may separately grant a right to claim after a review window closes. Establish the triggering receipt, the agreed deadline and absence of a timely dispute in the designated record. Incomplete evidence blocks the claim. Eligibility, a submitted request and confirmed payment are different facts. See [the outside specialist](external-trust.md).

**When a procedure changes.** A process owner may change routing within a mandate. A trial or rollback cannot amend a binding rule, import another client’s information or erase a pending decision. A new binding requirement applies on its own effective date, including to older open work if specified.

## 6. Checks for the walkthroughs

The [first walkthrough](walkthrough.html) illustrates project differences. The [continuity walkthrough](continuity.html) exercises interrupted actions, competing claims and learning. The [validation record](validation.md) distinguishes interactive cases from design checks."""),
 ('Once funds are committed, the other project sees the shortfall before making a promise.', 'Once funds are reserved, the other project sees the shortfall before making a promise. Acceptance consumes the reservation exactly once.')])
