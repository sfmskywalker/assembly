# Who runs the team and where the work lives

**Design proposal · 24 December 2026**

[Aegean Studio org chart](platform-walkthrough.html#team/studio) · [First light board](platform-walkthrough.html#work/studio) · [Connections](platform-walkthrough.html#sources/studio) · [Staffing agreement](platform-walkthrough.html#rules/studio)

These links select the existing studio example. The mockup uses fictional private repositories and local changes only. It never authenticates, invites a person, creates an agent, updates a real issue or spends money.

## Give the lead responsibility for capacity

Iris can see that the player is missing the pool in the cave. She wants a lighting artist for one pass before changing the route. The founder can discuss the idea, suggest someone or inspect her decision after the fact. The assignment has a reason, scope, cost, duration and a return path to Iris. This also applies when Mira, the CEO in Fund an Elsa Feature, wants an independent observer for a usability test.

**Recommendation.** Allow the lead to choose the smallest suitable intervention. First check existing capacity and whether another person already owns the work. If a specialist will help, apply the staffing agreement. A founder can start the same conversation from the chart. The checks apply regardless of who suggested the role.

| Decision | Studio example | What stays protected |
|---|---|---|
| Add a specialist | Agent assignments default to lead discretion. A human invitation defaults to founder approval. The founder can change both. | The agreed client conditions, staffing maximum, remaining budget, pause and separate access rules. |
| Make a financial commitment | One review at €90 against an illustrative €150 maximum and €950 available. The reservation leaves €860. | Existing work keeps its funding. Additional recurring cost or a renewal needs its own authority. |
| Assign work | An agent can accept a bounded assignment. A person sees a private invitation and must first accept it. | A pending invite has no work access. A conclusive decline releases the reservation. An uncertain reply keeps it held. |
| Grant access | Give the specialist the agreed draft needed for the task. | No automatic repository membership, publication rights, authority to spend or right to hire anyone else. |
| Finish or replace | Return findings directly to the lead. A replacement accepts the active responsibility and receives a fresh grant. | Keep previous contributions attributable. A handoff does not authorize resending an unconfirmed action. |

The distinction I would ultimately prioritize is **the consequences of the commitment**. A trusted human on an existing agreement may need less supervision than an expensive agent with broad access. Human and agent defaults are easy to understand in the first mockup. A mature policy also considers duration, cost, data access, employment terms and authority to act externally.

The chart shows accountability. Select a role to see work, authority and the handover path. An invitation is marked separately. The directory is available for scanning. Reviewers can work across reporting lines. Their independent judgment remains theirs. In larger teams the next design should support departments, multiple leads and a person holding several roles.

### Four choices for staffing

- **Lead decides.** The lead can add a specialist within delegated limits and record the reason. The founder need not be online.
- **Consult founder first.** Request input, then let the lead decide. In the example the lead waits for the response. A standing substitute or response window can be specified separately.
- **Founder approval required.** The founder accepts or declines the proposed assignment. Approval applies to those terms only.
- **Founder chooses.** The lead can recommend a shortlist. The founder selects who takes the role.

Organization defaults apply until an authorized project choice replaces one. The assignment still has to meet every binding term. For example, a studio limited to private work cannot send an external invitation simply because the founder approved its price. [Existing decision rights](autonomy.md) continue to apply.

## Use the board without becoming the project manager

Each card has a responsible role, task, status and acceptance check. The founder can move a card, reassign it, follow a pull request or inspect the evidence. Routine upkeep belongs to the team. The briefing remains the place to see what matters across projects. An overdue responsibility, a commercial agreement and a delivery commitment can span several cards.

| In the mockup | What it demonstrates |
|---|---|
| Board and list | Backlog, In progress, Review and Done. Filter by assignee or follow a chart role to its cards. Open a card to move it without dragging. |
| GitHub preview | See only linked work. Change a sample project status and return to the board. A GitHub completion without acceptance evidence stays in Review with an explicit reason. |
| New card | Development work can create a private GitHub issue by default. Share only the approved title and status. An internal card, founder note, buyer response, budget or personnel discussion stays private. |
| Connection controls | Disconnect, read progress or update status in both directions. A disconnected board retains the last known linked state. Unrelated internal work can continue. |
| New specialist | An accepted assignment creates a private backlog card owned by that specialist. Publishing the approved development work is a separate choice. |

## One authoritative record for each fact

For a software team that already lives in GitHub, use a private GitHub Project as the main development tracker. A second shared backlog that needs manual reconciliation would recreate the founder’s coordination problem. Other organizations can choose a local board.

[GitHub Projects](https://docs.github.com/en/issues/planning-and-tracking-with-projects/learning-about-projects/about-projects) supports issue and pull request views as boards, tables and roadmaps. [Project visibility and repository access](https://docs.github.com/en/issues/planning-and-tracking-with-projects/managing-your-project/managing-visibility-of-your-projects) are separate. A [linked pull request](https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/linking-a-pull-request-to-an-issue) can close an issue on merge. A founder may also require staging evidence or customer acceptance.

| Fact | Authority for the proposed GitHub setup | Direction |
|---|---|---|
| Issue number, shared title, tracker status and pull request state | GitHub | Read the authoritative value. In two-way mode propose the permitted change and display it as confirmed only after acknowledgment. |
| Internal assignment, reports-to relationship, mandate, budget, commercial obligations and approval | Organization | Keep these private. A remote assignment is no grant of authority. An agent need not have an individual GitHub identity. |
| Build, tests and deployment | The designated producing system | Attach evidence to the exact revision and target. Keep failure, stale results and skipped checks visible. |
| Accepted outcome | The agreed reviewer or acceptance process | A remote Done may still mean local Review. Identify the unmet condition without reopening the issue automatically. |

**Required for a live connector.** Bind the chosen organization, project, repository, permitted fields and permitted audience. Confirm the destination before first write. Link by stable identity. Reconcile an unknown result before retrying. Ignore repeats and old events. On a conflict, keep the last confirmed state and the pending intention visible, refresh the source and route the discrepancy to the responsible lead. If visibility changes or permissions are revoked, stop new transfers, protect the cached material and review prior disclosures. People without continuing access must not see the cache. Avoid exposing a private card through titles, counts or notifications.

**Extension point.** Choose code hosting and work tracking separately per project. Today’s proposal starts with GitHub for both. Later, GitLab could hold code and merge requests while Jira or Trello owns work status. A project can map its own states to board columns. Each provider declares the operations it supports. Missing capabilities stay unavailable. Adding a provider never creates a second writer for the same field by accident.

## Design limits

The walkthrough models an existing approved private repository per example. Repository selection, actual GitHub writes, identity mapping, concurrent updates, revocation, conflict recovery, termination and settlement remain design requirements. The scenarios simulate a lead’s judgment and a candidate’s response. They do not execute either. Historical PR numbers and statuses on the sample boards are fictional. The [public Elsa evidence](fund-an-elsa-feature.html) remains a separate read-only research source.
