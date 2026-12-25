# First Elsa shared feature round

**Design working note · 23 December 2026**  
The [buyer brief](elsa-waiting-brief.md) summarizes the proposed pilot. No one has been contacted. The scope, price and delivery terms are proposals.

## What to sell first

An Elsa 3 Studio view that helps a support engineer decide what to do about one suspended production instance. Start with teams that run long-lived customer processes and routinely interrupt a developer to investigate. The likely budget owner is the engineering or operations manager responsible for that support cost. A consultancy running five client systems still counts as a single buyer if it controls the spend.

This has stronger direct evidence in the material reviewed than the brochure’s upgrade test suite. The evidence supports a recurring symptom. It does **not** establish demand for this solution, three distinct employers, or willingness to pay. Current number of qualifying orders **0 of 3**.

## Where the idea came from

| Evidence | What it suggests | Reason it might fail the test |
|---|---|---|
| [#7223](https://github.com/elsa-workflows/elsa-core/issues/7223) reports successful task-completion responses followed by workflows still waiting. | Support needs to distinguish an accepted request from a confirmed advance. | The reporter later described a configuration workaround. They may have no remaining need. |
| [#7397](https://github.com/elsa-workflows/elsa-core/issues/7397) reports completed child workflows whose parents stayed suspended without visible faults. | Show the last progress of the parent alongside evidence from the exact child it awaited. | A runtime fix or upgrade may already solve their specific incident. |
| [#9250](https://github.com/elsa-workflows/elsa-core/issues/9250) describes a background failure leaving no incident or visible way to resume. The issue is closed. | Explain when the available evidence cannot account for the wait. | A historical example for testing. A closed defect is weak evidence of a current purchase. |

Look for independent teams that have investigated a real workflow wait recently. Screen for the specific failure being investigated. A request for dispatch queue depth alone belongs in a separate study. Verify purchasing independence before counting a company toward the funding threshold.

Check each buyer’s actual version before quoting. [Elsa’s investigation guide](https://docs.elsaworkflows.io/operate/workflow-state-and-journal) already explains status, incidents, journals and separate access to execution records. [The dashboard](https://github.com/elsa-workflows/elsa-core/blob/main/core/src/modules/Elsa.Dashboard.Api/README.md) already reports operational issues. There is also a [permission-controlled list of failed or expired resume messages](https://github.com/elsa-workflows/elsa-core/blob/main/core/src/modules/Elsa.Workflows.Api/Endpoints/BookmarkQueueDeadLetters/List/Endpoint.cs). The potential value is the time saved connecting evidence for one wait. Try the normal tools first. If a tip or configuration change solves the problem, give it to the user and close that lead.

## Validate without writing code

**1. Reconstruct the last incident.** Select six to eight potential buyers from prior requests. Speak to the person who handled the incident before showing the brief. Ask what they expected, what they saw, who got pulled in, how long each person spent, how often it happens, and whether an upgrade fixed it. Ask which decision they were afraid to get wrong. Capture the next check they eventually made. A history of repeated interruptions is stronger than a hypothetical time saving.

**2. Try a manual answer.** With permission, use the customer’s own redacted timeline to write the four lines in the brief by hand. Keep the known outcome hidden from another operator until they choose their next action. Compare elapsed time, escalation and correctness with the original investigation. Show them a healthy wait as a control. If even an expert cannot link the relevant evidence reliably on their version, narrow the promise or stop. No access to their database, production environment or workflow payloads is needed for the conversation.

**3. Freeze one brief.** Limit the pilot to one agreed Elsa 3 configuration, one instance at a time, documented evidence sources and the following checks. Use only a redacted or synthetic case each sponsor has approved for the shared specification.

| Example | Acceptance test |
|---|---|
| A timer is due tomorrow. | Show the next due time. Do not raise a warning merely because the instance is old. |
| The exact child being awaited finished, the parent still waits, and the agreed grace period has passed. | Show both timestamps, the outstanding wait and a sensible next check. Never claim the message was lost without evidence. |
| No matching record is visible, the data has expired or access is restricted. | State that progress cannot be established. Do not disclose restricted details or recommend replay. |

The pilot excludes automatic repair, a fleet-wide alerting system, queue durability guarantees, backports, bespoke integrations and 24-hour support. A sponsor may provide an example but cannot add a private requirement to the shared scope. If fixing an Elsa defect is all the customer needs, handle it through normal maintenance.

**4. Check the economics on both sides.** Two monthly escalations × two people × one hour saved per person × €90 of internal hourly cost × 12 months equals €4,320 of annual time saved. Once a quarter at the same cost saves only €720. Substitute their numbers and include installation time. For our side, price Sipke’s estimated hours for the shared work once, plus private verification, packaging and support. Check feasibility and margin before making a firm offer. €6,000 is a price experiment. If it cannot fund the work, shrink the scope or requote everyone together.

**5. Ask for the purchase.** For a January round, aim for a common decision by **5 February 2027**. Before requesting an order, put the exact supported versions, frozen brief revision, acceptance cases, delivery date, license, payment terms and remedy for non-delivery in the same proposal for each company. The deliverable must be independently installable even if upstream review takes longer. If that cannot be promised, stop and revise the brief.

> If two other independent companies commit to this same scope by 5 February, will you approve a €2,000 conditional order for your company? If so, can we put it through your usual purchasing process now? If that wouldn’t work, what would you do instead?

Count only a signed conditional order or equivalent purchasing authorization from a distinct budget owner that requires no further internal approval. Each is conditional on the other two matching orders. Hold no funds during discovery. If the deadline passes with fewer than three, let the conditions lapse and charge nothing. A change to common terms requires fresh approval from all three. The proposed first round closes at three. The brochure’s fourth-buyer rebate can wait.

## Invitation for an existing contact

**Subject — A question about investigating suspended workflows in Elsa**

Hi [name],

I remember we discussed a workflow that didn’t resume when you expected it to. Did you manage to resolve that, and does your team still run into similar situations?

I’ve had a few people ask about this. The underlying causes can be quite different, but in each case someone has to work out what the workflow is waiting for and why it hasn’t moved on.

I’m exploring whether it would make sense for a few companies to share the cost of making this easier in Elsa Studio. Before going any further, I’d like to understand how you investigate this today. Would you have 20 minutes to walk me through the last time it happened? There’s no need to send me any production data.

Best regards,  
Sipke

## Decision record

Keep a private row per independent buyer. Record the evidence of a recent incident, current workaround, common version, annual cost, required change, budget authority, order status and reason for declining. Keep sponsor identities private unless they opt in to sharing them. Use a single agreed offer and ordinary purchasing channels.

- **Three matching orders and a viable delivery estimate** justify this feature. They say little about demand for a platform.
- **Two buyers and a third who needs custom work** leave the shared round unfunded. Offer a separate quotation only if appropriate.
- **Enthusiasm without purchasing approval** means the test failed at this price and scope. Record whether the obstacle was urgency, value, procurement, fit or waiting for the open-source release.
- **After delivery**, ask whether sponsors would fund a second improvement. Repeat with another maintainer running the round. That is the test of whether the coordination itself deserves a product.
