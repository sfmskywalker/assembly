# What can an outsider rely on?

**Working product decision · 23 December 2026**  
[Platform design](functional-design.md) · [Try the specialist case](continuity.html#specialist) · [Try shared funding](continuity.html#funding) · [Validation](validation.md)

**Recommendation.** Keep internal work private and let an organization choose how to back a promise to someone outside it. Give the other party an independent way to check a consequential promise and pursue it after the person or agent who made it disappears. Start with direct company confirmation. When payment needs protection, compare a trusted intermediary with conditional settlement. Only add a blockchain route when it changes what the other party can verify or recover.

A founder may be delighted to discover that their AI CEO hired an architect within budget. The architect faces a harder question. *If this CEO vanishes tomorrow, who owes me €700, how do I submit my work and who can release the money?* An internal green check is of little use to that person.

## A job offer from an unfamiliar company

In the [walkthrough](continuity.html#specialist), select **Compare conditional settlement**, verify the offer, confirm funding and accept, then remove the hiring agent. Try both an unchallenged delivery and a disputed one. **Reset example** lets you try the same agreement with a trusted intermediary.

### What the specialist gets before starting

| Question | What the specialist can inspect or keep | What remains to establish |
|---|---|---|
| Who is hiring me? | An independently located company contact or trusted issuer confirms the company and links this representative to it. | Possession of a signing key alone cannot identify the employer. |
| Can this agent offer me this job? | Company confirmation covering this offer, recipient, terms, fee, duration and authority at acceptance. Check revocation and expiry before acceptance. | A general job title or old delegation cannot establish current authority. |
| Is the fee available? | Funding evidence for this obligation, amount, beneficiary, release and refund conditions. The specialist checks it independently before starting. | An internal budget reservation does not give the specialist a claim on protected funds. |
| What do I owe? | Agreed questions, deliverables, exclusions, due time, private filing route, invoice and acceptance criteria. | A fixed fee covers the agreed result. Hourly work needs a time record and supporting evidence. |
| How can either party act later? | A copy of the exact agreement, receipt and claim instructions, independent point of contact, review window, dispute route, reviewer and fallback. | A link that works only while the organization’s app is online is inadequate for this engagement. |

Company confirmation can be as simple as a direct, independently verifiable response to the exact offer. A credential could carry a reusable issuer claim. The verifier must still decide which issuer to trust and whether the claim covers this act. The [W3C Verifiable Credentials Data Model](https://www.w3.org/TR/vc-data-model/) explains this distinction.

### What happens if the CEO disappears

1. **Keep the accepted promise.** The company still owes performance under the agreed terms. Its manager arranges a successor with appropriate authority. A departure before acceptance instead requires fresh confirmation if the grant has ended.
2. **File once.** The architect sends the report and invoice to the agreed independent recipient. A receipt identifies the exact submission and filing time. If acknowledgment fails, use the alternative filing record or refer non-delivery for review. A missing receipt justifies neither automatic payout nor automatic refund.
3. **Check the review window.** For example, both parties could agree on seven days from a verified filing. Specify the time zone, cutoff, authoritative objection record and outage rule. A timely objection blocks ordinary release. Conflicting records suspend it until reconciled. Use the original filing time if recovered.
4. **Distinguish acceptance from a right to claim.** Explicit acceptance can allow immediate release. The parties can also agree in advance that an undisputed deadline makes the fee claimable. This grants no general power to infer approval from silence. An independent reviewer considers contested quality privately. A named alternate takes over if the reviewer misses the agreed deadline.
5. **Confirm the outcome.** The entitled party or its authorized service submits the permitted release or refund. An uncertain attempt stays open. Check the exact agreement, destination, amount and attempt before retrying or marking it settled. If the agreed reviewer and fallback both fail, keep the claim visible and use the recorded final dispute route. Never give either party unilateral control through a timeout.

If the platform itself disappears, both parties must be able to take the retained instructions to the provider, agreed reviewer or independent settlement route. A production proposal would have to demonstrate that recovery without using the platform’s own account or unavailable keys. The local walkthrough simulates the hiring agent’s departure. It supplies no operational recovery service.

## Where the technology could earn its place

| Situation | Starting point | What an alternative would need to add |
|---|---|---|
| A trusted client approves music or a reviewer returns a correction | Private record of decisions, versions, authority, evidence and direct handover. | No independent settlement problem has emerged. Keep this work off a public ledger. |
| Unfamiliar company hires an architect | Company confirms the offer. A mutually accepted provider holds the funded milestone and supports disputes. [Upwork’s published milestone process](https://support.upwork.com/hc/en-us/articles/44564821903763-Understanding-milestones-on-fixed-price-contracts) illustrates that pattern. | **Cardano** could let the specialist inspect locked assets and the conditions for spending them independently of the company. The [lock-and-spend guide](https://developers.cardano.org/docs/developers/curriculum/smart-contracts/lock-and-spend/) illustrates a separate transaction to spend locked value. A deadline alone initiates no payment. |
| The company wants to keep its mandate private | Confirm only this specific offer, using the least disclosure the counterparty accepts. | **Midnight** could be explored if the counterparty needs to verify that the offer satisfies a privately held mandate. Its [Kachina model](https://docs.midnight.network/concepts/kachina) connects private and public state using zero-knowledge proofs. Someone must still establish which mandate is authoritative and current. |
| Buyers want collective funding with confidential terms | An agreed administrator verifies the commitments and attests to the condition. | A private proof might allow buyers to check a threshold independently against an agreed set of commitments. It cannot establish the completeness, collectability or truth of the underlying records on its own. |

Cardano and Midnight are independent candidates. This design assumes no connection between them. A conditional payment route would need agreed assets, value conversion, fees, recovery, confirmation rules, dispute evidence and a submitter who remains available. A €700 promise needs a credible way to deliver the agreed value. The existence of an asset lock alone does not establish that value. Keep reports, invoices, budgets, customer identities and private terms out of public records. Check what amounts, timing and repeated activity could reveal before promising confidentiality.

## Several buyers fund one service

The [shared funding case](continuity.html#funding) uses a hypothetical year of workflow upgrade checks. The venture has authority and capacity to offer the service on the agreed condition. The buyers want proof that enough others have committed. They have no reason to share their prices with one another.

**Worked example for the designer.** Two eligible commitments of €6,000 and €4,000 leave a €2,000 gap against a €12,000 threshold. A repeated record and a message of interest add nothing. A distinct authorized €2,000 commitment reaches the threshold provisionally. If the €4,000 commitment is withdrawn before cutoff, only €8,000 remains. A buyer who relied on an earlier success indication would be misled.

- Fix the service, term, currency, cutoff, minimum, withdrawal rights, eligible evidence, exclusivity of pledged funds, remedy for disagreement and release conditions in advance. Verify each contribution once against that offer. Check for money already pledged elsewhere.
- Show a buyer their own terms and the permitted result at cutoff. Live changes in a small pool can expose another subscriber’s contribution by inference. The simulator shows the organizer’s changing assessment separately from the buyer’s view. All example values are inspectable in the local file.
- Recheck at cutoff. Resolve conflicting records against the agreed source as of that time. A late pledge cannot repair the earlier total. A confirmed shortfall or unresolved evidence at the fallback deadline releases conditional obligations under these sample terms. Confirm any actual return of money separately.
- A successful result activates the authorized year of service. Track invoices, collected cash, each promised delivery, costs and renewal independently. A met threshold alone proves neither cash receipt nor self-sufficiency.

## What would justify a technology decision?

Test the same agreement twice, first with a mutually trusted provider. Remove the hiring agent and platform access, then have the other party establish authority, funding and the ability to claim or dispute. For collective funding, introduce a duplicate, a withdrawal and a missing record. Compare who must be trusted, what remains private, recovery time, cost and whether the counterparty would accept the terms. If a provider meets those needs, keep the simpler route.

No organization has chosen a provider, asset, dispute period or chain. The architect and pooled-service examples elaborate R23–R26 of the organization research. The seven-day idea and fixed-fee preference came from the interview. The precise conditions, review fallback and pooled amounts are design examples. The separate Cardano and Midnight contribution remains independent.
