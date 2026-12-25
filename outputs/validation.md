# What changed after the scenario checks

**23 December 2026 · Local functional design validation**  
[Revised design and decisions 21–27](functional-design.md#delegated-decisions) · [First walkthrough](walkthrough.html) · [Six new cases](continuity.html) · [Blockchain assessment](external-trust.md)

**Result.** The ten original scenarios and six new ones passed their scripted browser checks after revision. A separate set of checks explored the decisions available in each new case. The most consequential change is that an unanswered action remains owned. A missing response cannot free the budget, confirm delivery, transfer approval or justify repeating an uncertain payment.

## Where the design failed and what changed

| Finding | Revised behavior | How it was checked |
|---|---|---|
| Leaving an engineering example discarded the chosen compatibility outcome. A reload lost all examples. | Preserve work separately by organization and scenario when browser storage is available. | Leave and return to the exception. Close and reopen the browser mid-case. Verify outstanding work and the next allowed action. |
| Changing a trailer take correctly cleared current approvals but lost the earlier approver. A used revision still appeared available. | Keep each submission with its earlier reviews. Show when the reserved revision has been consumed. | Approve in either order, replace the take, inspect earlier decisions, give creative feedback and return. |
| In the first budget simulation, an old acceptance could bind a replacement offer for the same project. | Match each answer to the specific offer and each settlement response to its attempt. | Decline offer one, issue offer two and replay acceptance of one. Fail a payment, retry and replay confirmation of the earlier attempt. Neither changes the current decision. |
| Two tabs could overwrite the same available funds. | Recheck the current case before accepting a change. Warn the user if the case has advanced. Preserve unrelated work. | Submit sequential stale and concurrent reservation requests in two tabs. One hold survives. Try to approve a replaced take and then change two independent cases. |
| A funded job could stall if the company failed to acknowledge delivery or the neutral reviewer disappeared. | Accept an agreed independent filing record, permit a non-delivery dispute and name a fallback reviewer. | Simulate a missing receipt, a timely filing, an unavailable reviewer and both possible rulings. A disputed claim cannot expire into a payout. |
| A live funding indicator could expose individual participation and become stale before the deadline. | Separate the organizer’s provisional view from the buyer’s permitted result. Reconcile at cutoff. | Reach the target, repeat an entry, withdraw a contribution and test conflicting cutoff records. The buyer panel withholds the live result. No privacy guarantee was tested. |

## What survives each interruption

| Walkthrough | Challenge and required result | Outcome |
|---|---|---|
| [Every month](continuity.html#monthly) | Advance two months, repeat a reminder, verify March before February, pause new commitments and try April renewal. Retain the overdue period, its original due date and one occurrence only. | Passed |
| [Changing hands](continuity.html#handover) | Lose the sender while delivery is uncertain. Check the recipient, obtain a fresh grant and return to an independent reviewer. Only confirmed non-delivery allows a retry. | Passed |
| [Shared budget](continuity.html#budget) | A €180 pilot and €200 recording compete for €300. Reverse the order. Acceptance consumes a hold once. An unanswered offer keeps its hold. | Passed |
| [Learning](continuity.html#learning) | Replay a shortcut that would allow self-review. Try an independent route, fail a trial or roll back after adoption. An owner must recover each missed request. | Passed |
| [Outside specialist](continuity.html#specialist) | Lose authority before acceptance or the hiring agent afterward. Test a disputed deadline, failed transfer and duplicate claim. Distinguish a receipt from an entitlement and from confirmed settlement. | Passed |
| [Shared funding](continuity.html#funding) | Check interest, duplicated commitments, withdrawals, replacement, late changes, disputed records and failure at the fallback deadline. Activate only on a verified sufficient result. | Passed |

## What happens when several problems coincide?

The following is a **design review across cases**. The interactive examples are independent. This exercise checks the decisions they imply when events overlap.

1. **Friday.** A service manager has promised February’s report. A contractor’s already funded €700 review counts against a €1,000 operating limit. The studio reserves €200 of the remaining €300 for a recording. The catalog team can investigate its €180 pilot but cannot offer it. Free capacity is €100.
2. **Monday.** March begins. The February sender has left and the receipt is missing. The manager owns the check. Noor can accept the handover while awaiting authority. March can proceed. A replacement needs the latest report, destination and attempt record, without receiving the contractor’s confidential terms.
3. **Tuesday.** A trial routes the recheck to the author. The independence rule blocks the route. The manager restores the prior procedure, secures an independent reviewer and keeps the original due date. A matched February receipt prevents a second send. The reviewer still has to verify it.
4. **Wednesday.** The hiring agent disappears and a timely objection arrives. The contractor uses the agreed dispute channel. The €700 stays accounted for. The recording offer is definitively declined, releasing €200. The €180 pilot now fits, leaving €120. A later payment of the €700 replaces the liability with expenditure. It leaves €120 under this period’s spending limit.
5. **At the funding cutoff.** Several buyers meet a separate venture’s subscription threshold. The only qualified worker has since become unavailable. Changing the funding result would misrepresent the buyers’ commitments. The manager must find cover or seek an agreed remedy. This is why decision 27 protects capacity before an offer can bind the company.

**Founder impact.** No relay or founder exception is required under these sample grants. If the only available remedy requires the founder’s own time or a right they explicitly retained, route that single choice to them with the recommendation, deadline and fallback. If clients control the amendment, approach their authorized representatives directly.

## Evidence and limits

The checks ran against the local HTML in Chromium. They covered narrow and wide layouts from 320 to 1,216 pixels, a storage-disabled fallback, direct links, switching cases, return after browser restart and two tabs in the same browser profile. The scripted journeys made no network requests. There is no backend, shared authority service or live organization behind them.

| New example | Distinct modeled states | Permitted transitions checked | Blocked choices checked |
|---|---:|---:|---:|
| Every month | 104 | 350 | 20 |
| Changing hands | 15 | 18 | 12 |
| Shared budget | 45 | 60 | 54 |
| Learning | 9 | 9 | 2 |
| Outside specialist | 198 | 288 | 72 |
| Shared funding | 36 | 48 | 12 |
| **Total** | **407** | **773** | **172** |

The checks replayed saved histories, applied separate assertions to the model embedded in the walkthrough and checked that blocked choices left the state unchanged. They also ran 23 targeted event sequences. The counts sum six separate examples. Exploration stopped after two reservations per project or two settlement attempts, leaving 30 transitions beyond those bounds. A repeated reminder can be a permitted transition with no change. Neither the counts nor the two-tab check establish behavior across real independent systems.

**Still unverified.** Real agent handovers, authorization enforcement, cross-device continuity, actual worker availability, full portfolio coordination, data confidentiality, payment and dispute services, private proofs, blockchain settlement, customer demand and sustainable revenue. The prototype presents roles and example evidence together so a designer can exercise them. It does not enforce production access controls.

**Next evidence worth collecting.** In an authorized future pilot, give the engineering team a real review finding and replace the implementer. Count founder relays, independently identify the tested staging build and ask whether the founder would entrust a recurring responsibility next. For external trust, compare recovery without platform access under the same offer using each proposed assurance route. No such pilot, transaction or external contact was undertaken.
