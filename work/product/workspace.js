// The examples are per organization. Existing saved walkthroughs get these defaults lazily.
const lanes = ["Backlog", "In progress", "Review", "Done"];
const workspaces = [
  ["open-source-ventures/elsa-tracing", "Shared feature delivery", "Trace"],
  ["aegean-studio/first-light", "First light · Development", "Light"],
  ["streetlight/guide", "First walk", "Walk"],
  ["harbour-works/marina", "First service", "Port"],
  ["saffron-press/edition", "Chapter one", "Book"],
  ["after-hours/series", "First season", "Show"],
];
function exampleCards(o) {
  const game = o.t === 1,
    venture = o.t === 0;
  const examples = game
    ? [
        [
          "Tune the walk down to the sea",
          "Level design",
          "a",
          0,
          "Keep the first glimpse of the coast out of sight until the bend.",
        ],
        [
          "Plan the founder playthrough",
          "Production",
          "lead",
          0,
          "Prepare two questions about pacing. Keep the character’s origin open.",
          true,
        ],
        [
          "Build the hidden cave exit",
          "Level design",
          "a",
          1,
          "Both routes are playable. The first turn still feels like a discovery.",
        ],
        [
          "Check the camera at the bend",
          "Playtest",
          "b",
          1,
          "Capture the moment the sea first enters view on a narrow screen.",
        ],
        [
          "Review the opening light pass",
          "Art direction",
          "b",
          2,
          "Check that reflected light draws the player toward the pool without a marker.",
        ],
        [
          "Block out the cave entrance",
          "Level design",
          "a",
          3,
          "The player can walk from the cave entrance to the pool.",
        ],
        [
          "Agree on the opening mood",
          "Direction",
          "lead",
          3,
          "A solitary adventure. The reason for being here stays unanswered.",
          true,
        ],
      ]
    : venture
      ? [
          [
            "Specify the ambiguous-link state",
            "Design",
            "b",
            0,
            "A missing record must give an unknown result. Never infer a unique child.",
          ],
          [
            "Review the next candidate",
            "Discovery",
            "a",
            0,
            "Compare existing consumer tools with the request for version details.",
          ],
          [
            "Compare five repeated dispatches",
            "Research",
            "a",
            1,
            "Record the correct third child, elapsed time and any developer intervention.",
          ],
          [
            "Check purchasing independence",
            "Buyer review",
            "lead",
            1,
            "Count a shared purchasing authority once. Keep the replies private.",
            true,
          ],
          [
            "Review the acceptance examples",
            "Engineering",
            "b",
            2,
            "Check parent navigation, the exact child and the ambiguous control.",
          ],
          [
            "Check existing parent links",
            "Engineering",
            "b",
            3,
            "Record what the current viewer can establish from a parent ID.",
          ],
          [
            "Group duplicate requests",
            "Discovery",
            "a",
            3,
            "Two distinct opening posts describe the same task. Record both references.",
          ],
        ]
      : [
          [
            "Plan the second review",
            "Planning",
            "lead",
            0,
            "Identify the next reason to keep or change the direction.",
          ],
          ["Prepare the first example", "Draft", "a", 1, templates[o.t].out],
          [
            "Check the project constraints",
            "Review",
            "b",
            2,
            "Return any finding directly to the specialist.",
          ],
          [
            "Record the initial brief",
            "Direction",
            "lead",
            3,
            "Keep the agreement with the work.",
            true,
          ],
        ];
  return examples.map(
    ([title, tag, owner, lane, accept, internal = false], i) => ({
      id: i + 1,
      title,
      tag,
      owner,
      lane,
      accept,
      internal,
      issue: !internal && s.current < 2 ? 41 + i : null,
      pr: !internal && s.current < 2 && [2, 4, 5].includes(i) ? 61 + i : null,
      proof:
        lane === 3
          ? "Sample check accepted by " +
            (owner === "b" ? templates[o.t].lead : "Eli") +
            "."
          : "",
      reviewed: lane === 3,
    }),
  );
}
function room() {
  if (extraBoard()) return secondaryRoom();
  return primaryRoom();
}
function primaryRoom() {
  const o = org();
  return (o.workspace ??= {
    cards: exampleCards(o),
    view: "board",
    autoShare: s.current < 2,
    teamView: "chart",
    filter: "all",
    tracker: s.current < 2 ? "sync" : "off",
    linked: s.current < 2,
    nextIssue: 60,
    staff: {
      agent: "team",
      human: "approval",
      max: 150,
      local: "inherit",
      members: [],
      request: null,
      index: 0,
    },
    syncLog: [],
  });
}
function staffConfig() {
  return primaryRoom().staff;
}
function reserves() {
  return staffConfig().members.reduce((value, m) => value + m.cost, 0);
}
function available() {
  return Math.max(0, org().cap - (s.current === 0 ? 180 : 0) - reserves());
}
function personList() {
  if (extraBoard()) return projectLeads();
  const o = org(),
    t = tp(),
    studio = o.t === 1;
  return [
    {
      id: "founder",
      name: "Sipke",
      role: "Founder",
      human: true,
      desc: "Reserves personal commitments, organization policy and the right to intervene.",
    },
    {
      id: "lead",
      name: t.lead,
      role: t.role,
      desc:
        "Accountable for " +
        o.project +
        ". Allocates work, resolves handoffs and protects existing promises.",
    },
    {
      id: "a",
      name: o.own ? "Open role" : o.person,
      role: t.a,
      vacant: o.own,
      desc: studio
        ? "Builds playable routes and sends changes to the playtester."
        : "Prepares the work and sends it directly for an independent check.",
    },
    {
      id: "b",
      name: o.own ? "Open role" : "Eli",
      role: t.b,
      vacant: o.own,
      desc: studio
        ? "Checks the route and reports findings directly to the level designer."
        : "Checks the evidence independently. Routes findings back to the specialist.",
    },
    ...staffConfig().members,
  ];
}
const personBy = (id) => personList().find((p) => p.id === id);
const cardBy = (id) => room().cards.find((c) => c.id === Number(id));
const initials = (p) =>
  p.vacant
    ? icon("UserPlus", 16)
    : e(
        p.name
          .split(" ")
          .map((x) => x[0])
          .join("")
          .slice(0, 2),
      );
const portrait = (p) =>
  `<span aria-hidden="true" class="face ${p.human ? "isHuman" : p.id === "b" ? "isReview" : p.vacant ? "isEmpty" : ""}">${initials(p)}</span>`;
const tabChoice = (a, caption, k, on) =>
  btn(a, caption, k, "switchItem").replace(
    'type="button"',
    'type="button" aria-pressed="' + on + '"',
  );
function teamNode(p, layout) {
  let n = room().cards.filter((c) => c.owner === p.id && c.lane !== 3).length;
  return `<button class="teamNode ${p.id} ${layout} ${p.vacant ? "emptySeat" : ""}" data-do="profile:${p.id}"><span class="personLine">${portrait(p)}<span class="personNames"><b>${e(p.name)}</b><span>${e(p.role)}</span></span>${icon("ChevronRight", 15)}</span><span class="nodeMeta"><span>${p.vacant ? "Vacant" : p.human ? "Human" : "AI agent"}</span><span>${p.id === "founder" ? "Owner" : p.id === "lead" ? "Team lead" : p.pending ? "Invited" : n + " open"}</span></span></button>`;
}
function orgTree() {
  const members = personList(),
    children = members.slice(2);
  return `<div class="tree ${children.length > 3 ? "largeTree" : ""}"><div class="trunk">${teamNode(members[0], "chartNode")}<span class="wire"></span>${teamNode(members[1], "chartNode")}</div><div class="branches" style="--count:${children.length}">${children.map((p) => '<div class="branch">' + teamNode(p, "chartNode") + "</div>").join("")}</div></div>`;
}
function profile(id) {
  if (extraBoard() && id.startsWith("t")) return teamDetails(+id.slice(1));
  const p = personBy(id);
  if (!p) return;
  const cards = room().cards.filter((c) => c.owner === id && c.lane < 3);
  modal(
    e(p.name),
    stack(
      member(
        p.name,
        p.role + " · " + (p.vacant ? "Vacant" : p.human ? "Human" : "AI agent"),
        p.human,
      ),
      "<p>" + e(p.desc) + "</p>",
      p.id === "founder"
        ? note(
            "Founder authority",
            "You set the mandate. A reporting line does not confer access to a client’s records.",
          )
        : row("Reports to", p.id === "lead" ? "Sipke" : tp().lead) +
            row(
              "Access",
              p.pending || p.vacant
                ? "None until the assignment is accepted."
                : p.cost != null
                  ? "Selected private draft only. No repository write access or spending authority."
                  : "Assigned work only. Access to an external service is granted separately.",
            ),
      p.guidance ? row("Founder guidance", e(p.guidance)) : "",
      p.cost != null
        ? row("Reserved for this assignment", euro(p.cost) + " · " + p.term)
        : "",
      cards.length
        ? "<h3>Open work</h3>" +
            cards
              .map((c) =>
                row(
                  e(c.title),
                  lanes[c.lane],
                  btn("item:" + c.id, "View", "ChevronRight", "txt"),
                ),
              )
              .join("")
        : "<p>No open cards assigned.</p>",
      actions(
        p.pending
          ? btn("join:" + p.id, "Simulate acceptance", "Check")
          : cards.length
            ? btn("assigned:" + id, "View on board", "Layers")
            : "",
        id === "a" || p.vacant
          ? btn(
              "handover",
              p.vacant ? "Fill open roles" : "Reassign specialist",
              "Users",
              "btn secondary",
            )
          : "",
        p.id === "lead"
          ? btn("staffing", "Staffing rules", "Scale", "btn secondary")
          : "",
        p.pending
          ? btn("declineSeat:" + p.id, "Simulate decline", "", "txt")
          : "",
      ),
    ),
  );
}
const kindName = (k) => (k === "agent" ? "AI specialist" : "Human contractor");
function hirePolicy(kind) {
  const c = staffConfig();
  return c.local === "inherit" ? c[kind] : c.local;
}
function hireBlock(r) {
  const o = org(),
    c = staffConfig();
  if (o.paused)
    return "New work is paused. Existing commitments stay protected.";
  if (r.cost > available())
    return (
      "Only " +
      euro(available()) +
      " is uncommitted. Reduce the scope or change the budget separately."
    );
  if (r.cost > c.max)
    return (
      "The assignment exceeds the " +
      euro(c.max) +
      " limit. Change the agreement separately or reduce the cost."
    );
  if (r.kind === "human" && o.scope === "private")
    return "The client prohibits external sharing. No invitation may be sent.";
  if (r.kind === "human" && o.mode === "read")
    return "This project is private. The founder can change the mandate in Agreements before inviting a contractor.";
  if (r.kind === "human" && s.current === 0 && s.hold)
    return "External invitations are paused by a delivery hold.";
  return "";
}
const staffTerms = {
  team: "Lead decides",
  consult: "Consult founder first",
  approval: "Founder approval required",
  reserved: "Founder chooses",
};
function policyDialog() {
  const c = staffConfig();
  modal(
    "Who can grow the team?",
    `<form id="staffPolicy"><p>Choose who can commit to a specialist for one assignment. ${tp().lead} can always propose a change.</p>
 <div class="flt space"><label>AI specialist${select("agent", staffTerms, c.agent)}</label><label>Human contractor${select("human", staffTerms, c.human)}</label></div>
 <label class="space">This project · Staffing override${select("local", { inherit: "Use organization defaults", ...staffTerms }, c.local)}</label>
 <label>Maximum per assignment (€)<input type="number" min="0" max="50000" required name="max" value="${c.max}"><small>One-off cost. The uncommitted balance is ${euro(available())}. No recurring hires.</small></label>
 <div class="space">${note("Binding limits still apply", "A private client agreement, a spending limit or a pause can block an addition. Hiring never grants permission to publish, sign other agreements or access a repository.")}</div>
 ${actions(submit("Save staffing rules"), btn("close", "Cancel", "", "txt"))}</form>`,
  );
}
function staffingSummary() {
  const c = staffConfig();
  return panel(
    "Who grows the team?",
    row("AI specialists", staffTerms[hirePolicy("agent")], "", "Boxes") +
      row("Human contractors", staffTerms[hirePolicy("human")], "", "Users") +
      row(
        "One assignment",
        euro(c.max) + " maximum · " + euro(available()) + " available",
        "",
        "Wallet",
      ) +
      actions(
        btn("staffing", "Edit staffing rules", "SlidersHorizontal", "txt"),
      ),
  );
}
function leadIdea() {
  return org().t === 1
    ? [
        "Lighting artist",
        "Check how reflected light guides the player to the pool.",
        "The bend works, but the pool is easy to miss. I’d ask a lighting artist for one pass before changing the route.",
      ]
    : elsa()
      ? [
          "Usability researcher",
          "Check whether operators identify the right child unaided.",
          "I want a second observer to check the lookup test before we treat the timing as evidence.",
        ]
      : [
          "Research specialist",
          "Review the first draft against the project goal.",
          "A fresh pair of eyes could catch a gap in our first draft.",
        ];
}
function openHire(from = "founder", kind = "agent") {
  let c = staffConfig(),
    proposal = c.request,
    [role, job, why] = leadIdea(),
    draft = proposal || {
      from,
      kind,
      role,
      job,
      cost: kind === "agent" ? 90 : 140,
      term: "One review",
    };
  const isLead = draft.from === "lead";
  if (!isLead && !proposal && c.members.length) {
    draft.role = "";
    draft.job = "Review the next private draft with the project lead.";
  }
  modal(
    isLead ? tp().lead + "’s proposal" : "Add a specialist",
    `<form id="specialist">
 ${isLead ? note("From " + tp().lead, e(why)) : "<p>Suggest a role to " + tp().lead + " or choose a specialist yourself under the staffing agreement.</p>"}
 <input type="hidden" name="from" value="${draft.from}">
 <div class="flt space"><label>Specialist${select("kind", { agent: "AI agent", human: "Human contractor" }, draft.kind)}</label>
 <label>Role<input name="role" required maxlength="45" value="${e(draft.role)}"></label></div>
 <label class="space">Assignment<input name="job" required maxlength="140" value="${e(draft.job)}"></label>
 <div class="flt space"><label>Duration${select("term", { "One review": "One review", "One week": "One week", "This milestone": "This milestone" }, draft.term)}</label>
 <label>Total cost (€)<input name="cost" type="number" min="0" max="50000" required value="${draft.cost}"></label></div>
 <label class="space">Your note to ${tp().lead} (optional)<input name="guidance" maxlength="160" placeholder="What should the lead consider?" value="${e(draft.guidance || "")}"></label>
 <div class="space" id="hirePreview" aria-live="polite"></div><small>Local simulation only. No person will be contacted or agent started.</small>
 <div class="actions"><button type="submit" class="btn" id="hireNext"></button>${btn("close", "Cancel", "", "txt")}</div></form>`,
  );
  refreshHire();
}
function readHire() {
  const x = Object.fromEntries(new FormData($("#specialist")));
  x.cost = Number(x.cost);
  return x;
}
function refreshHire() {
  const r = readHire(),
    why = hireBlock(r),
    policy = hirePolicy(r.kind),
    lead = tp().lead;
  const help = {
    team:
      lead +
      " can reserve this amount and arrange the assignment without another decision.",
    consult:
      lead + " must hear your input before deciding. Silence does not count.",
    approval: "You must approve these terms before " + lead + " can proceed.",
    reserved:
      "You choose the person or agent. " + lead + " can suggest a role.",
  };
  $("#hirePreview").innerHTML = note(
    why
      ? "Outside the agreement"
      : staffTerms[policy] +
          " · " +
          euro(Math.max(0, available() - r.cost)) +
          " left",
    why ||
      help[policy] +
        (r.kind === "human"
          ? " An invitation requires separate acceptance."
          : " Access stays limited to this draft."),
    why ? "amber" : "",
  );
  $("#hireNext").disabled = !!why;
  $("#hireNext").textContent = why
    ? "Outside current limits"
    : policy === "team"
      ? "Simulate " + lead + "’s decision"
      : policy === "consult"
        ? "Open consultation"
        : policy === "approval"
          ? "Request a decision"
          : "Choose specialist";
}
function requestSeat(r) {
  const c = staffConfig(),
    m = personList().map((p) => p.name);
  const name =
    (r.kind === "agent"
      ? ["Nika", "Kai", "Milo", "Zoe"]
      : ["Sam", "Jo", "Tess", "Ada"]
    ).find((n) => !m.includes(n)) || "Specialist " + (c.index + 1);
  if (hireBlock(r)) return refreshHire();
  if (
    c.members.some(
      (m) =>
        m.role.toLowerCase() === r.role.trim().toLowerCase() &&
        m.job.trim().toLowerCase() === r.job.trim().toLowerCase(),
    )
  ) {
    $("#hirePreview").innerHTML = note(
      "Already covered",
      "An existing specialist owns the same assignment. Choose a different responsibility or review their current work.",
      "amber",
    );
    return;
  }
  c.request = { ...r, name };
  const v = hirePolicy(r.kind);
  if (v === "team") return finishSeat("team");
  event(
    tp().lead +
      " prepared a staffing request for " +
      r.role +
      ". No cost reserved.",
  );
  redraw();
  return reviewSeat();
}
function reviewSeat() {
  let c = staffConfig(),
    r = c.request;
  if (!r) return;
  const p = hirePolicy(r.kind),
    why = hireBlock(r),
    t = tp();
  const candidates = [
    ...new Set([
      r.name,
      ...(r.kind === "agent"
        ? ["Nika", "Kai", "Milo", "Zoe"]
        : ["Sam", "Jo", "Tess", "Ada"]
      ).filter((n) => !personList().some((member) => member.name === n)),
    ]),
  ];
  modal(
    "Staffing decision",
    stack(
      p === "reserved"
        ? "<label>Choose a specialist for " +
            e(r.role) +
            select(
              "candidate",
              Object.fromEntries(candidates.map((name) => [name, name])),
              r.name,
            ) +
            "</label>"
        : member(r.name, r.role + " · " + kindName(r.kind), r.kind === "human"),
      row("Assignment", e(r.job)) +
        (r.guidance ? row("Your guidance", e(r.guidance)) : "") +
        row(
          "Commitment",
          euro(r.cost) + " · " + e(r.term) + " · Selected draft only.",
        ),
      note(
        why ? "On hold" : staffTerms[p],
        why ||
          {
            team: t.lead + " can now decide within the updated limit.",
            approval:
              "Approval applies only to this assignment. No standing policy changes.",
            consult:
              t.lead +
              " will decide after hearing your advice. You can also ask for a different scope.",
            reserved:
              "Select the proposed specialist or request a new proposal.",
          }[p],
        why ? "amber" : "",
      ),
      actions(
        !why
          ? btn(
              "agreeSeat:" + p,
              {
                team: "Let " + t.lead + " decide",
                approval: "Approve this assignment",
                consult: "Recommend proceeding",
                reserved: "Confirm selection",
              }[p],
              "Check",
            )
          : btn("staffing", "Review staffing rules", "Scale"),
        btn("hire:edit", "Revise", "", "btn secondary"),
        btn("dismissSeat", "Decline", "", "txt"),
      ),
    ),
  );
}
function finishSeat(expected) {
  const c = staffConfig(),
    r = c.request;
  if (!r) return;
  if (hireBlock(r) || hirePolicy(r.kind) !== expected) return reviewSeat();
  if (expected === "reserved" && $("#candidate"))
    r.name = $("#candidate").value;
  const p = {
    ...r,
    id: "specialist" + ++c.index,
    human: r.kind === "human",
    pending: r.kind === "human",
    desc: r.job,
  };
  c.members.push(p);
  c.request = null;
  if (!p.pending) seatTask(p);
  event(
    (expected === "team"
      ? tp().lead + " decided"
      : expected === "consult"
        ? tp().lead + " decided after consultation"
        : "Founder confirmed") +
      " · " +
      p.name +
      ", " +
      p.role +
      " · " +
      euro(p.cost) +
      " reserved. " +
      (p.pending
        ? "Invitation pending. No access."
        : "Assignment accepted. Draft access only."),
  );
  redraw(
    p.pending
      ? "Invitation pending · No access yet"
      : p.name + " joined the project · " + euro(p.cost) + " reserved",
  );
}
function seatTask(p) {
  const a = room().cards;
  a.push({
    id: a.length + 1,
    owner: p.id,
    title: p.job,
    tag: p.role,
    lane: 0,
    internal: true,
    accept:
      "Return the result to " +
      tp().lead +
      " for review within the agreed assignment.",
    proof: "",
    reviewed: false,
  });
}
function staffingNotice() {
  const r = staffConfig().request;
  if (!r) return "";
  return (
    '<div class="staffNotice">' +
    icon("Users") +
    '<div class="grow"><b>' +
    e(r.role) +
    " · " +
    euro(r.cost) +
    "</b><p>" +
    e(hireBlock(r) || staffTerms[hirePolicy(r.kind)]) +
    ". No funds committed.</p></div>" +
    btn("reviewSeat", "Review request", "ArrowRight", "txt") +
    "</div>"
  );
}
function teamPrompt(t, c) {
  const idea = leadIdea(),
    covered = c.members.find((p) => p.job === idea[1]);
  if (covered)
    return panel(
      "How " + t.lead + " staffed this project",
      "<p>" +
        e(covered.job) +
        "</p>" +
        row(
          e(covered.name) + " · " + e(covered.role),
          euro(covered.cost) +
            " reserved. " +
            (covered.pending
              ? "Awaiting acceptance."
              : "The assignment is on the board."),
        ) +
        actions(
          btn("profile:" + covered.id, "View assignment", "ArrowRight", "txt"),
        ),
    );
  return panel(
    "A decision for " + t.lead,
    "<p>" +
      idea[2] +
      '</p><div class="space">' +
      member(t.lead, t.role) +
      "</div>" +
      actions(
        btn(
          c.request ? "reviewSeat" : "hire:lead",
          c.request ? "See pending request" : "Explore the proposal",
          "ArrowRight",
          "txt",
        ),
      ),
  );
}
function team() {
  const o = org(),
    t = tp(),
    d = room(),
    c = d.staff,
    chart = d.teamView === "chart",
    members = personList();
  return `<div class="teamHeader">${head("Organization", "People & agents")}<div class="flex">${btn("staffing", "Staffing rules", "SlidersHorizontal", "btn secondary")}${btn(c.request ? "reviewSeat" : "hire:founder", c.request ? "Review request" : "Add specialist", "UserPlus")}</div></div>
 ${staffingNotice()}
 <div class="workBar"><div class="toggleStrip">${tabChoice("people:chart", "Org chart", "Network", chart)}${tabChoice("people:list", "Directory", "ListTree", !chart)}${btn("planTab:teams", "Teams", "Users", "switchItem")}</div><span class="count">${members.filter((p) => !p.vacant && !p.pending).length} active &nbsp;·&nbsp; ${members.filter((p) => p.vacant).length} open roles &nbsp;·&nbsp; ${members.filter((p) => p.pending).length} invited</span></div>
 ${chart ? orgTree() : '<div class="peopleList">' + members.map((p) => teamNode(p, "lineNode")).join("") + "</div>"}
 <div class="teamFooter">${btn("handover", o.own ? "Fill open roles" : "Reassign a specialist", "RefreshCw", "txt")}${btn("invite", "Invite a reviewer", "Mail", "txt")}${link("work/primary", "First project", "Layers")}</div>
 <div class="pair teamBottom">${teamPrompt(t, c)}${staffingSummary()}</div>`;
}
function trackerMode() {
  const w = room(),
    o = org();
  if (w.tracker === "off") return "off";
  if (taskPlanning()) return "hold";
  if (o.scope === "private" || o.paused || (s.current === 0 && s.hold))
    return "hold";
  return w.tracker;
}
const trackerText = () =>
  ({
    off: "Local board",
    read: "GitHub · Read only",
    sync: "GitHub · Two-way",
    hold: "GitHub · Paused",
  })[trackerMode()];
const repoLabel = () =>
  extraBoard()
    ? workspaces[org().t][0].split("/")[0] +
      "/project-" +
      (projectPlan().active + 1)
    : workspaces[org().t][0];
const issueRef = (c) =>
  c.issue ? "#" + c.issue : workspaces[org().t][2].toUpperCase() + "-" + c.id;
function workBar() {
  const w = room(),
    people = Object.fromEntries(
      personList()
        .filter((p) => !p.pending)
        .map((p) => [p.id, e(p.name) + (p.vacant ? " · " + p.role : "")]),
    );
  return (
    '<div class="workBar"><div class="toggleStrip">' +
    tabChoice("view:board", "Board", "LayoutGrid", w.view === "board") +
    tabChoice("view:list", "List", "ListTree", w.view === "list") +
    '</div><div class="boardTools"><label><span class="sr">Filter by assignee</span>' +
    select("assignee", { all: "All assignees", ...people }, w.filter) +
    "</label>" +
    btn("tracker", trackerText(), "GitBranch", "txt") +
    "</div></div>"
  );
}
function canMove(c) {
  return (
    !org().paused &&
    !taskPlanning() &&
    (!c.issue || trackerMode() === "sync") &&
    !personBy(c.owner)?.vacant
  );
}
function workCard(c) {
  const p = personBy(c.owner),
    w = room();
  return `<button class="task ${w.view === "list" ? "taskLine" : ""}" data-do="item:${c.id}" data-task="${c.id}" draggable="${canMove(c)}" aria-label="${e(c.title) + ", " + lanes[c.lane] + ", " + e(p.name)}">
 <span class="taskTop"><span class="workTag ${c.owner === "b" ? "reviewTag" : c.owner === "lead" ? "leadTag" : ""}">${e(c.tag)}</span>${c.internal ? '<span class="withIco">' + icon("LockKeyhole", 13) + '<span class="sr">Internal</span></span>' : ""}</span>
 <b>${e(c.title)}</b>
 ${c.needsCheck ? '<span class="checkFlag">Acceptance pending</span>' : c.pr && c.lane !== 3 ? '<span class="prLine">' + icon("GitPullRequest", 13) + "PR #" + c.pr + (c.pr === 65 ? " · Review" : c.pr === 66 ? " · Merged" : " · Open") + "</span>" : ""}
 <span class="taskBottom"><span class="withIco">${portrait(p)}${e(p.name)}</span><span class="withIco ref">${c.issue ? icon("GitBranch", 13) : ""}${issueRef(c)}</span></span>
 </button>`;
}
function work() {
  const o = org(),
    w = room(),
    cards = w.cards.filter((c) => w.filter === "all" || w.filter === c.owner),
    count = w.cards.filter((c) => c.issue).length;
  return `<div class="teamHeader workHeader">${head("Project board", e(activeProject().name))}<div class="flex">${w.linked ? btn("github", "GitHub preview", "GitBranch", "btn secondary") : btn("tracker", "Connect GitHub", "GitBranch", "btn secondary")}${btn("newTask", "New card", "Plus")}</div></div>
 <p class="limit">${e(activeProject().goal)}</p>${projectControls()}${s.current === 1 && org().iris?.launched && projectPlan().active === org().iris.id ? irisReturn() : ""}${taskPlanning() ? note("Planned · No days reserved", "You can prepare a backlog. Schedule this project before starting work.", "amber") : ""}${workBar()}
 ${trackerMode() === "hold" || (w.linked && trackerMode() === "off") ? note("Showing the last known status", "Linked items are frozen. Internal work stays here. " + link("sources", "Review connection"), "amber") : ""}
 <div class="board ${w.view === "list" ? "boardList" : ""}">${lanes
   .map((l, i) => {
     const items = cards.filter((c) => c.lane === i);
     return `<section class="lane status${i}" data-lane="${i}"><h2><i></i>${l}<span>${items.length}</span></h2><div class="laneItems">${items.map(workCard).join("") || '<span class="noItems">No cards</span>'}</div></section>`;
   })
   .join("")}</div>
 <div class="boardFoot"><span class="withIco">${icon("GitBranch", 15)}${count} linked · ${w.cards.length - count} internal or local</span>${link("team", "View team", "Users")}${link("sources", "Connections", "Unplug")}</div>
 ${extraBoard() ? projectDetails() : staffingNotice() + workDetails()}`;
}
function taskDialog(id) {
  const c = cardBy(id);
  if (!c) return;
  const p = personBy(c.owner);
  const editable = canMove(c);
  const acceptOnly = c.needsCheck && trackerMode() === "read" && !org().paused;
  const message = taskPlanning()
    ? "Schedule this project before moving work out of the backlog."
    : org().paused
      ? "New work is paused."
      : p.vacant
        ? "Fill the role before advancing this task."
        : c.issue && !editable && !acceptOnly
          ? "Linked status is read-only. Check Connections."
          : "";
  const nameOptions = Object.fromEntries(
    personList()
      .filter((p) => !p.pending && !p.vacant)
      .map((p) => [p.id, e(p.name) + " · " + e(p.role)]),
  );
  modal(
    e(c.title),
    stack(
      '<div class="flex">' +
        pill(lanes[c.lane]) +
        pill(
          c.internal
            ? "Assembly only"
            : c.issue
              ? "GitHub " + issueRef(c)
              : "Local",
          "neutral",
        ) +
        "</div>",
      member(p.name, p.role, p.human),
      note("What counts as done", e(c.accept)),
      c.proof
        ? note("Acceptance evidence", e(c.proof))
        : c.needsCheck
          ? note(
              "GitHub marked this done",
              "The work still needs acceptance evidence here.",
              "amber",
            )
          : "",
      c.issue
        ? row(
            e(repoLabel()) + " · #" + c.issue,
            "GitHub Projects · " +
              lanes[c.remote ?? c.lane] +
              (c.pr ? " · Pull request #" + c.pr : ""),
            btn("github", "Preview", "ArrowUpRight", "txt"),
          )
        : row(
            c.internal ? "Internal work" : "Local draft",
            c.internal
              ? "This card stays out of GitHub."
              : "Connect a project and explicitly select this card for GitHub.",
            !c.internal && trackerMode() === "sync"
              ? btn("linkItem:" + c.id, "Link issue", "GitBranch", "txt")
              : "",
          ),
      message ? note("Changes on hold", message, "amber") : "",
      !p.vacant && !org().paused
        ? `<form id="cardForm">
 <input type="hidden" name="cardId" value="${id}">
 <div class="flt"><label>Responsible role${select("owner", nameOptions, c.owner)}</label><label>Move to${select("lane", acceptOnly ? { 2: "Review", 3: "Done" } : Object.fromEntries(lanes.entries()), String(c.lane)).replace("<select", !editable && !acceptOnly ? "<select disabled" : "<select")}</label></div>
 <label id="evidenceLine" class="space" ${c.lane === 3 ? "" : "hidden"}>Acceptance evidence<input name="proof" maxlength="160" placeholder="What confirmed the result?" value="${e(c.proof || "")}"></label>
 <div id="taskWarning" role="alert"></div>
 ${actions(submit("Save card"), btn("profile:" + p.id, "View role", "UserRound", "txt"))}</form>`
        : link("team", "Manage the team", "Users"),
    ),
  );
}
function changeCard(c, lane, owner, proof) {
  const p = personBy(owner);
  if (
    !p ||
    p.pending ||
    p.vacant ||
    org().paused ||
    (taskPlanning() && lane !== 0)
  )
    return false;
  if (
    c.lane !== lane &&
    !canMove(c) &&
    !(c.needsCheck && lane === 3 && trackerMode() === "read")
  )
    return false;
  if (lane === 3 && (!proof || !proof.trim())) return false;
  const m = c.lane !== lane;
  if (m && c.issue && trackerMode() === "sync") {
    room().syncLog.unshift(
      "#" + c.issue + " · " + lanes[lane] + " from Assembly",
    );
    c.remote = lane;
  }
  if (m || c.owner !== owner || c.proof !== proof)
    event(
      "Card " +
        issueRef(c) +
        " · " +
        lanes[lane] +
        " · " +
        p.name +
        (lane === 3 ? " · Evidence recorded" : ""),
    );
  c.lane = lane;
  c.owner = owner;
  c.proof = lane === 3 ? proof.trim() : "";
  c.reviewed = lane === 3;
  if (m) c.needsCheck = false;
  save();
  return true;
}
function newTask() {
  const options = Object.fromEntries(
    personList()
      .filter((p) => !p.pending && !p.vacant)
      .map((p) => [p.id, e(p.name) + " · " + e(p.role)]),
  );
  if (org().paused)
    return modal(
      "New work paused",
      note("Resume work first", "Existing commitments still have an owner."),
    );
  modal(
    "Add to backlog",
    `<form id="newCard"><label>Title<input required maxlength="85" name="title" placeholder="What needs to happen?"></label>
 <label>What will confirm it’s done?<textarea name="accept" required maxlength="180"></textarea></label>
 <label>Responsible role${select("owner", options, room().filter === "all" ? (extraBoard() ? "t" + activeProject().lead : "lead") : room().filter)}</label>
 ${trackerMode() === "sync" ? '<label class="check"><input type="checkbox" name="share" ' + (room().autoShare ? "checked" : "") + "><span>Development work · Share this title and status in the private GitHub project. Uncheck for internal work. The acceptance note stays here.</span></label>" : note("Assembly only", "This card will stay in the organization.")}
 ${actions(submit("Add card"))}</form>`,
  );
}
function trackerPanel() {
  const w = room(),
    count = w.cards.filter((c) => c.issue).length;
  return panel(
    "Project tracking",
    row(
      "GitHub Projects",
      w.linked
        ? e(repoLabel()) + " · " + count + " linked issues"
        : "Optional private project · No tracker connected.",
      pill(trackerText(), trackerMode() === "sync" ? "" : "neutral"),
      "GitBranch",
    ) +
      '<p class="small">Keep development visible in GitHub. Private decisions, budget and buyer discussions stay in Assembly.</p>' +
      actions(
        btn(
          "tracker",
          "Configure GitHub",
          "SlidersHorizontal",
          "btn secondary",
        ),
        w.linked ? btn("github", "Preview project", "ArrowUpRight", "txt") : "",
      ) +
      "<hr><small>Future options · GitLab for code and issues, Jira or Trello for tracking. Only GitHub is modeled here.</small>",
  );
}
function trackerDialog() {
  const w = room(),
    o = org(),
    eligible = w.cards.filter((c) => !c.internal && !c.issue);
  modal(
    "GitHub Projects",
    `<form id="trackerForm"><p>Use a private project for ${e(activeProject().name)}. This connection is separate from public GitHub research.</p>
 ${row("Sample repository", repoLabel(), pill("Private", "neutral"), "LockKeyhole")}${row("Project", e(extraBoard() ? activeProject().name : workspaces[o.t][1]) + " · Status maps to the four board columns.")}
 <label class="space">Tracking mode${select("tracking", { off: "Disconnected", read: "Read GitHub progress", sync: "Update status in both directions" }, w.tracker)}</label>
 <label class="check" id="syncDefault"><input type="checkbox" name="autoShare" ${w.autoShare ? "checked" : ""}><span>Include new development cards by default. Keep confidential work and staffing decisions in Assembly.</span></label>
 <div class="space">${note("One owner for each fact", "GitHub owns linked issue status and pull request progress. Assembly owns assignments to internal roles and evidence of acceptance. No repository write access passes to workers.")}</div>
 ${eligible.length ? '<div id="toLink" class="space"><h3>Include selected work</h3><p class="small">Create sample issues using only these titles and statuses.</p>' + eligible.map((c) => '<label class="check space"><input name="share' + c.id + '" type="checkbox"><span>' + e(c.title) + "</span></label>").join("") + "</div>" : ""}
 <p class="small space">A disconnected board keeps a read-only snapshot. Private items stay here. No live GitHub access or changes.</p>
 ${actions(submit("Save connection"), btn("close", "Cancel", "", "txt"))}</form>`,
  );
  previewEligible();
}
function previewEligible() {
  $("#syncDefault").hidden = $("#tracking").value !== "sync";
  if ($("#toLink"))
    $("#toLink").hidden =
      $("#tracking").value !== "sync" ||
      org().scope === "private" ||
      org().paused ||
      (s.current === 0 && s.hold);
}
function externalPreview() {
  const w = room(),
    items = w.cards.filter((c) => c.issue),
    live = ["sync", "read"].includes(trackerMode());
  modal(
    "GitHub project preview",
    stack(
      '<div class="withIco">' +
        icon("GitBranch", 17) +
        "<b>" +
        repoLabel() +
        "</b></div>",
      '<p class="small">Private example · ' +
        (live
          ? "Simulate a change in GitHub to see it reflected in Work."
          : "Last known snapshot. Reconnect to refresh.") +
        " Only shared fields appear here.</p>",
      '<div class="remoteList">' +
        items
          .map(
            (c) =>
              `<div class="remoteRow"><div><small>#${c.issue}${c.pr ? " &nbsp;·&nbsp; PR #" + c.pr : ""}</small><b>${e(c.title)}</b></div><label><span class="sr">GitHub status for #${c.issue}</span>${select("remote" + c.id, Object.fromEntries(lanes.entries()), String(c.remote ?? c.lane)).replace("<select", '<select data-remote="' + c.id + '" ' + (live ? "" : "disabled"))}</label></div>`,
          )
          .join("") +
        "</div>",
      items.length
        ? ""
        : "<p>No linked issues. Select eligible work under Configure GitHub.</p>",
      '<div id="syncReceipt" aria-live="polite">' +
        (w.syncLog.length
          ? note("Latest example update", e(w.syncLog[0]))
          : "") +
        "</div>",
      actions(
        btn("backBoard", "View board", "Layers"),
        btn("tracker", "Configure GitHub", "SlidersHorizontal", "txt"),
      ),
    ),
  );
}
function changeRemote(c, lane) {
  if (!c || !c.issue || !["sync", "read"].includes(trackerMode())) return;
  c.remote = lane;
  c.needsCheck = lane === 3 && !c.proof;
  c.lane = c.needsCheck ? 2 : lane;
  if (lane !== 3) {
    c.proof = "";
    c.reviewed = false;
  }
  const msg =
    "#" +
    c.issue +
    " · " +
    lanes[lane] +
    " in GitHub. " +
    (c.needsCheck
      ? "Kept in Review until acceptance is recorded."
      : "Board updated.");
  room().syncLog.unshift(msg);
  event(msg);
  if (current === "work")
    $("#app").innerHTML = preview("Founder") + shell(work());
  $("#syncReceipt").innerHTML = note("Latest example update", e(msg));
}
function linkTask(c) {
  if (c.internal || c.issue || trackerMode() !== "sync") return;
  c.issue = room().nextIssue++;
  c.remote = c.lane;
  room().linked = true;
  event(
    "Linked a sample GitHub issue #" +
      c.issue +
      ". Only title and status shared.",
  );
}
function workspaceAction(k, v) {
  const w = room(),
    c = w.staff,
    o = org();
  switch (k) {
    case "people":
      w.teamView = v;
      return redraw();
    case "profile":
      return profile(v);
    case "staffing":
      return policyDialog();
    case "hire":
      return openHire(v);
    case "reviewSeat":
      return reviewSeat();
    case "dismissSeat":
      c.request = null;
      event("Staffing request declined. No funds reserved.");
      return redraw("Request declined");
    case "agreeSeat":
      return finishSeat(v);
    case "join": {
      const p = personBy(v);
      if (!p?.pending) return;
      if (
        o.scope === "private" ||
        o.mode === "read" ||
        o.paused ||
        (s.current === 0 && s.hold)
      )
        return modal(
          "Access held",
          note(
            "Recheck the agreement",
            "The invitation is still on record. Pending access is blocked under the current terms.",
            "amber",
          ),
        );
      p.pending = false;
      seatTask(p);
      event(
        p.name +
          " accepted the assignment. Access is limited to the agreed draft.",
      );
      return redraw("Assignment accepted");
    }
    case "declineSeat": {
      const p = personBy(v);
      if (!p?.pending) return;
      c.members = c.members.filter((a) => a.id !== v);
      event(p.name + " declined. Released " + euro(p.cost) + ".");
      return redraw("Reservation released");
    }
    case "assigned":
      if (current === "team") projectPlan().active = 0;
      w.filter = v;
      w.view = "board";
      save();
      return go("work");
    case "view":
      w.view = v;
      return redraw();
    case "newTask":
      return newTask();
    case "item":
      return taskDialog(v);
    case "tracker":
      return trackerDialog();
    case "github":
      return externalPreview();
    case "backBoard":
      w.filter = "all";
      w.view = "board";
      save();
      return go("work");
    case "linkItem":
      linkTask(cardBy(v));
      return redraw("Sample issue linked");
    default:
      return false;
  }
}
function workspaceSubmit(id, v) {
  const w = room(),
    o = org();
  switch (id) {
    case "staffPolicy":
      Object.assign(w.staff, {
        agent: v.agent,
        human: v.human,
        max: +v.max,
        local: v.local,
      });
      event(
        "Staffing agreement changed. Pending additions must be checked again. Existing commitments remain protected.",
      );
      return redraw("Staffing rules updated");
    case "specialist":
      return requestSeat(readHire());
    case "newCard": {
      const c = {
        id: w.cards.length + 1,
        title: v.title.trim(),
        accept: v.accept.trim(),
        tag: "Task",
        lane: 0,
        owner: v.owner,
        internal: !v.share,
        proof: "",
      };
      if (o.paused || !personBy(c.owner) || personBy(c.owner).pending) return;
      w.cards.push(c);
      w.filter = "all";
      if (v.share) linkTask(c);
      event("Added a backlog card for " + personBy(c.owner).name + ".");
      return redraw("Added to backlog");
    }
    case "cardForm": {
      const c = cardBy(v.cardId),
        lane = Number(v.lane ?? c.lane);
      if (!changeCard(c, lane, v.owner, v.proof)) {
        $("#taskWarning").textContent =
          lane === 3
            ? "Record evidence before marking this card done."
            : "This move is outside the current agreement.";
        return;
      }
      if (w.filter !== "all" && w.filter !== c.owner) w.filter = "all";
      return redraw("Card saved");
    }
    case "trackerForm":
      w.tracker = v.tracking;
      if (w.tracker === "sync") w.autoShare = !!v.autoShare;
      if (v.tracking !== "off") w.linked = true;
      w.cards.filter((c) => v["share" + c.id]).forEach(linkTask);
      event(
        "Private project tracker · " +
          trackerText() +
          ". Public research access unchanged.",
      );
      return redraw("Sample connection saved");
    default:
      return false;
  }
}
document.addEventListener("input", (ev) => {
  if (ev.target.closest("#specialist")) refreshHire();
});
document.addEventListener("change", (ev) => {
  const el = ev.target;
  if (el.id === "assignee") {
    room().filter = el.value;
    redraw();
  }
  if (el.id === "lane") $("#evidenceLine").hidden = el.value !== "3";
  if (el.id === "tracking") previewEligible();
  if (el.dataset.remote) changeRemote(cardBy(el.dataset.remote), +el.value);
});
let draggingCard = null;
document.addEventListener("dragstart", (ev) => {
  const task = ev.target.closest("[data-task]");
  if (!task || !task.draggable) return;
  draggingCard = +task.dataset.task;
  ev.dataTransfer.setData("text/plain", String(draggingCard));
  ev.dataTransfer.effectAllowed = "move";
  task.classList.add("dragging");
});
document.addEventListener("dragover", (ev) => {
  const area = ev.target.closest("[data-lane]");
  if (!draggingCard || !area) return;
  ev.preventDefault();
  $$(".overLane").forEach((e) => e.classList.remove("overLane"));
  area.classList.add("overLane");
});
function endDrag() {
  draggingCard = null;
  $$(".overLane,.dragging").forEach((e) =>
    e.classList.remove("overLane", "dragging"),
  );
}
document.addEventListener("dragend", endDrag);
document.addEventListener("drop", (ev) => {
  const area = ev.target.closest("[data-lane]");
  if (!draggingCard || !area) return;
  ev.preventDefault();
  const c = cardBy(draggingCard),
    lane = +area.dataset.lane;
  endDrag();
  if (c.lane === lane) return;
  if (lane === 3) {
    taskDialog(c.id);
    $("#lane").value = "3";
    $("#evidenceLine").hidden = false;
    $("#evidenceLine input").focus();
    return;
  }
  if (changeCard(c, lane, c.owner, "")) redraw("Moved to " + lanes[lane]);
});
