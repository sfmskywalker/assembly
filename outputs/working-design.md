# An organization you can come back to

**Working design 05  ·  23 December 2026  ·  Product promise, examples and decision history**

[First walkthrough](walkthrough.html) · [Continuity walkthrough](continuity.html) · [What the tests found](validation.md) · [Platform design and delegated decisions](functional-design.md) · [Decision rights](autonomy.md)

Give a team a responsibility you would otherwise keep putting off. Choose the parts you want to do together. When you return, try the work, see where the team used its judgment and pick up where you left off, even if the people or agents have changed.

[Illustrated storyboard](two-visits.pdf) · [Decisions 01 to 03](#decision-01) · [Functional checks](#functional-checks)

The studio and Elsa are examples for testing the platform. A choice made for one organization applies there. The platform design describes how different organizations can make different choices and still coordinate work reliably.

## Who this could serve

Start with a founder who knows what a good result feels like, has another venture in flight and keeps declining an opportunity because someone would have to run it. Sipke can picture the opening of a game in Greece. He also knows how easily a single review can stall while he is busy with Elsa or Packboat.

The studio tests whether a team can bring something of its own to a creative partnership. The first operational test is the Elsa handoff, where we can tell whether the team still needs the founder to pass messages. The commercial case tests whether a CEO can choose work and protect existing promises. These are design choices for evaluation. Market demand remains untested.

A good development studio could offer continuity too. A founder might happily direct a few agents personally. The case for this product depends on whether the founder can change how closely they participate, inspect commitments and replace contributors without taking coordination back. A useful sign would be entrusting the team with another obligation after seeing how it handled the first one.

## The first assignment

### Start with a studio template

The founder chooses **Indie Game Studio**. Its description opens with what the studio will take care of, who answers for the result and an example of a decision the team would make itself. A producer brings together design, art, sound and playtesting. People and agents can share that work. The founder can change the arrangement or speak directly to a specialist.

The template supplies a starting way of working. The founder gives this particular studio its authority. A founder who begins with a game idea could reach the same proposal through conversation. There is no need to choose a roster or compare a marketplace of studios to try this journey.

### Agree on what the team owns

Sipke describes a top-down adventure. You wake in a cave in Greece with no memory. You will gradually discover who and where you are. Above all, setting out should feel like something you do alone.

The producer turns that conversation into a short, editable agreement. These are sample terms a founder could accept.

| What the producer offers | What it means in this example |
|---|---|
| **We’ll take care of the opening.** | Bring back a private preview from waking up to the first view of the sea. Leave room for one revision after feedback. |
| **We’ll decide what’s worth trying.** | Within the agreed budget and boundaries, the studio chooses which alternatives to explore, how many and when to stop. That includes routes, sound and temporary art. Rich 16-bit-inspired art and restrained cel-shaded 3D remain possibilities. |
| **We’ll invite you.** | Join the sound designer to try different cues whenever you like. Missing that invitation holds up no one. |
| **We’ll wait for you.** | Leave the protagonist’s identity and the final visual direction open. The earlier story can come later. Work around these choices in the preview. |
| **Here’s where we stop.** | In this example, keep enough for the promised revision and stay within the private preview assignment. No publishing, purchases or outside commitments. |

The founder can edit the scope, set an allowance, see what is reserved and start or decline the assignment. A missing allowance confers no spending authority. Nothing in this example grants real permission.

### While the founder is away

The level designer lays a stripe of daylight across the floor. The sound designer lets the player hear the sea long before seeing it. In a side approach the music starts while the player is still looking at stone. The playtester sends that observation straight to the pair. They move the cue to the first view of the coastline and check both approaches. The producer owns the result through the recheck.

The preview is ready, but Sipke is busy for a week. The composer wonders whether the coast would feel lonelier with just wind and waves. The studio tries that, then a version where the music waits until the player takes a first step toward the horizon. Stand still and you hear only the sea. Take a step and the adventure begins.

The team thinks it has learned enough and leaves some budget unused. It could also have decided that the first take already worked. Neither choice needs a message to the founder. The studio can explain what it tried, why it stopped and what remains for the promised revision.

### First visit back

**Play the opening** comes first. No briefing gives away the reveal. You hear waves in the dark. A strip of light leads you out. In this walkthrough the team prefers the original cue. The coastline opens up, and only then do you hear music. Afterward you can compare the other takes at the same moment, inspect the producer’s reasoning or go straight to the moment you want to change. The [agreement for this project](autonomy.md) determines whether the team can build on a provisional take while the final choice is pending.

Imagine leaving this note at the first pool.

> Keep the quiet cave and the music when I see the coast. I felt as if I was following a line. I’d like to find my own way out.

The producer checks its interpretation beside the note. “We’ll keep the timing of the music for this opening and rethink how you discover the exit. We’ll leave the route to the level designer.” The founder can correct this or send the note once to start the agreed revision. The other takes remain available. The choice applies to this scene alone.

### Second visit back

A different designer takes over. They receive the exact preview, the marked moment, the reason for the change, what must survive it, the remaining allowance and the pending playtest. They can ask the sound designer directly about the cue.

This time the way ahead seems to end at a wall. A wave recedes. In a pool beside you, a patch of sky shivers. Turn the corner and you discover where the light came from. The music waits for the coastline. The team has also tried the route with sound off, so the player has a clue even in silence.

**Try the new opening** starts you just before the pool. **Compare with the first** returns to the same moment. **Why this changed** connects the reflection to the note and shows what the team checked. The founder judges whether the discovery feels earned. The agreed work ends here. A new direction needs another agreement.

## Monday with the Elsa 4 team

The reported problem is real. A reviewer sends a finding to Sipke and the feature waits for him to forward it. The example feature, findings and outcomes below are fictional. Friday to Monday illustrates a clear assignment with no intervening product decision.

1. **Friday.** The engineering manager accepts responsibility for getting a reviewed change onto staging under the team's existing rules. The example task is to keep a selected customer name connected to a greeting when a workflow is reopened.
2. **During review.** The reviewer finds that reopening loses the selection and sends the reproduction directly to the implementer. If the implementer leaves, the manager assigns a replacement with the failing example, current work, earlier decisions and obligation to return for review. The reviewer checks the fix. Unresolved technical disagreement goes to the tech lead or architect.
3. **Monday.** The manager leads with **Try it on staging** and the steps to reproduce the original problem. The founder can inspect the review, tests, merge and which build actually reached staging. If deployment failed, the briefing says so and identifies who is restoring it. Production follows release policy.
4. **Variation.** A proposed fix would change behavior for existing workflows. Apply a policy that covers the case. For a gap or requested exception, present the effect, evidence, options and recommendation to Sipke. Hold the affected change and continue unrelated work. If he grants an exception, propose a separate amendment. Only an adopted amendment changes the rule for future cases.

In the studio, trying another mix is discretionary. In engineering, getting a requested fix back to the reviewer is already owed. Making both depend on a fresh instruction from the founder would reproduce the original problem.

## What belongs where

| The platform makes this possible | Each organization decides |
|---|---|
| Start from an editable template. Show responsibilities, access, resources and who can make which decisions. | How to staff the work, who answers to the founder, what practices to inherit and which decisions to reserve. |
| Keep a named owner for every commitment. Let people and agents exchange findings, transfer work and see who owes the next action. | Who can take over, when to call in a specialist, how to resolve a disagreement and what counts as good work. |
| Distinguish an invitation from a required decision. Apply agreed limits. Surface conflicts with their consequences and keep independent work moving. | Which choices require consultation or approval, who can amend a rule and when to stop. |
| Keep versions, reasons, feedback and evidence together across sessions. Distinguish a suggestion, a decision for this case and a standing rule. | What the founder should experience first, how to judge the result and which practices deserve reuse. |
| Track recurring obligations, reservations and unresolved effects when assignments change. | Which calendar, spending limits, priorities and substitutes apply. |
| Show a counterparty the exact offer and its assurance, evidence and recovery terms. | When a company confirmation suffices, when to require funding and which independent parties both sides trust. |

The studio decides whether a reflection makes a good clue. The engineering team decides which checks make a build fit to try. The platform should make it possible to find out who decided, why, under what authority and what is still owed.

### What the founder sees on return

Open the organization to the work itself. The producer can put **Play the opening** first and hold the explanation until afterward. The engineering manager can put **Try it on staging** beside a short test. Both can offer **How we got here** for the relevant decisions, earlier versions, screenshots or test results.

Show **Needs your decision** only when a specific choice depends on the founder. Say what is waiting, what can continue and who will act on the answer. Put optional invitations under **Join the team**. If the founder talks directly to a designer, the producer and affected colleagues should receive any resulting direction without the founder having to repeat it.

## Could the same organization choose its own business?

Treat how the company earns money and who chooses its ventures as separate questions for now. A consultancy might win and serve clients. A product business might own a product and its support. Either could have a CEO empowered to choose a new venture. The autonomous entrepreneur is the most ambitious test.

Imagine the CEO spots demand for a service unrelated to the founder's interests. Within a suitably broad mandate the CEO could launch, sign customers and hire a person or agent. Permission to use spare resources need not include permission to divert a promised studio revision. Using Sipke's name or the Elsa brand in marketing, or promising his personal involvement, calls for consultation in his example.

The briefing would need to show what customers actually paid, recurring revenue, the costs of keeping promises, money already committed and what remains to reinvest. A first sale alone tells us little about self-sufficiency. No budget or revenue target is assumed here.

## Functional checks

These observations guide the design. The [validation record](validation.md) identifies which paths were exercised in local simulations and which still require real participants.

| Situation | What a founder or team member should be able to verify |
|---|---|
| Founder skips a sound session and a story choice is still open | The preview advances without inventing a backstory. The founder can join the designer later without becoming the team's point of contact for routine work. |
| A contributor leaves in the middle of a revision | The replacement can identify the last accepted direction, the open question, the evidence and who needs to check the work. If nobody can take it, the manager sees an unfilled responsibility. |
| The studio considers more alternatives while the founder is away | It can try several or none without a per-variant approval. The team can explain its judgment and show what it spent. Money left in the budget creates no obligation to use it. |
| Another experiment would consume resources reserved for the revision | The studio protects the commitment. It can drop the experiment or propose a change to the agreement. Other work within scope continues. |
| The team has evidence against a direction | It offers the smallest comparison that might change the decision. Once the founder hears the case and confirms their choice, the team follows it. |
| A review finds a defect while the founder is offline | The implementer receives it, the reviewer sees the correction and the manager can distinguish tested, merged and available on staging. No founder relay is needed. |
| A later team encounters a similar compatibility issue | It can inspect the earlier exception and the policy in force. It cannot inherit permission from that exception alone. |

In a field trial, count how often work waits for the founder to pass something on. Record separately the decisions that needed the founder and the moments they chose to join for pleasure or craft. More creative time could be a successful outcome.

## Decision 01

**Accepted by Sipke · 23 December 2026 · Indie Game Studio**

**The studio decides how many alternatives are worth exploring within the agreed budget and boundaries.**

Sipke chose independent experimentation (B) and removed the suggested cap. The team can keep exploring while the founder is away or stop when further effort seems unlikely to pay off. The platform should respect the agreed limits without requiring a number of variants or approval for each one.

This decision covers exploration in Sipke’s studio. The private preview, protected revision and reserved story choices remain illustrative terms. Other organizations can choose their own arrangements.

## Decision 02

**Reframed as a configuration example · 23 December 2026 · Choosing a working version**

Sipke pointed out that different users, clients and projects will want different degrees of control. The platform needs to express both arrangements below. The founder’s own preference can stay open.

Suppose the team prefers the first-step cue before the founder has heard any version. The level designer wants to time the camera movement to that first step.

| Who chooses the working version? | Consequence |
|---|---|
| **A. The studio** | The designer can try the camera movement now. The founder experiences a coherent scene and can compare takes later. Changing direction could mean redoing the camera work. |
| **B. The founder** | The founder chooses from a shortlist before the designer builds on a cue. Unrelated work continues. The team avoids committing to the wrong timing, but the founder hears the options without the finished camera movement. |

Choosing a working version, committing to the final score and publishing it are separate decisions. The project can give different people or agents responsibility for each.

## Decision 03

**Accepted by Sipke · 23 December 2026 · Platform-wide**

**C. Inherit defaults and enforce binding requirements.** An authorized lead may tailor inherited defaults within delegated authority. A binding obligation continues to apply until the parties with authority over it change it.

A project cannot silently set aside a client commitment. Making every inherited preference mandatory would also force routine decisions back up the organization. The distinction lets teams act without losing either safeguard.

The [rules and examples](autonomy.md) describe how this works. Decisions about delegation, handoffs, budgets, learning and the founder experience appear in the [delegated decision record](functional-design.md#delegated-decisions). Sipke delegated remaining functional design choices and reserved critical decisions. Decisions 21–27 record adjustments after the [scenario checks](validation.md), including the [role of blockchain](external-trust.md).

## Source and scope

The handover, approved opening, contribution and research notes remain separate. Only the opening was approved verbatim.

- **Sipke's experience and preferences.** Direct handoffs, escalation and policy exceptions come from R6-R9. Challenge and participation draw on R15-R19. The entrepreneurial mandate comes from R23. The game, enthusiasm for templates and response to the musical reveal come from R26-R28.
- **Interview proposals.** The audience hypothesis, imagined reveal, studio comparison and suggested return visit draw on R26-R29. The sound cue was an example Sipke liked. The request to make the path less obvious was hypothetical.
- **Local design discussion.** Decisions 01 and 03 record Sipke’s subsequent direction at different scopes. The sample agreement, musical variations, scene at the pool, changes of personnel, example Elsa feature and screen wording are illustrative. The audience, first release and technology remain open.
