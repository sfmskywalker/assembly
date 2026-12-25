from pathlib import Path
w=Path('outputs')
p=w/'functional-design.md'
s=p.read_text()
s=s.replace('\n\n## How a promise survives change',"""
| **27 · Conditional ventures** | Reserve the capacity to honor the offer before inviting binding subscriptions. At cutoff, count distinct, eligible commitments still in force. Disclose only the agreed result. | A provisional campaign ties up capacity. The company can release it when the terms conclusively lapse. |

## How a promise survives change""")
s=s.replace("Internal handoffs, creative decisions and the briefing have no dependency on a ledger.", """Internal handoffs, creative decisions and the briefing have no dependency on a ledger.

An offer contingent on shared funding can bind the organization when the condition is satisfied. Before making that offer, check authority and reserve the delivery capacity, or make the remaining condition explicit to buyers. Recheck the funding evidence for this service and period at the agreed cutoff. Count each eligible pledge once. Record disputes and withdrawals under their original terms. A successful campaign becomes a set of service obligations. Report collections separately. If capacity is lost after the company made the promise, treat that as a delivery risk requiring recovery. Never rewrite a positive funding result to conceal it.""")
s=s.replace('The specialist example compares two possible ways of protecting the same agreement.', 'The [specialist example](continuity.html#specialist) compares two ways of protecting one agreement. [Shared funding](continuity.html#funding) shows what each buyer needs to know.')
s=s.replace('\n\n**Scope of the demonstration.**',"""
| Shared funding | Add the final pledge, replay one, withdraw an earlier pledge and reach the cutoff. Compare with a disputed record. | The provisional result can change. Only eligible commitments at the cutoff count. A missing record blocks activation pending reconciliation. |

**Scope of the demonstration.**""")
p.write_text(s)
p=w/'working-design.md'
p.write_text(p.read_text().replace('Decisions 21–26','Decisions 21–27'))
p=w/'autonomy.md'
p.write_text(p.read_text().replace('**After acceptance.** Revoking','**For conditional offers.** Check authority and protect the required capacity before the offer can bind the organization. A later threshold result establishes whether the agreed condition was satisfied. Any unfulfilled delivery remains visible if a worker then leaves.\n\n**After acceptance.** Revoking'))
