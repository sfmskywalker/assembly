const $ = (q) => document.querySelector(q),
  $$ = (q) => [...document.querySelectorAll(q)],
  e = (s) =>
    String(s ?? "").replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    ),
  euro = (n) => "€" + Number(n).toLocaleString("en-GB");
const icon = (k, n = 18) =>
  '<svg class="ico" width="' +
  n +
  '" height="' +
  n +
  '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  (g[k] || g.CircleHelp)
    .map(
      ([t, a]) =>
        "<" +
        t +
        " " +
        Object.entries(a)
          .filter(([k]) => k !== "key")
          .map(([k, v]) => k + '="' + v + '"')
          .join(" ") +
        "/>",
    )
    .join("") +
  "</svg>";
const logo = (route = "gallery") =>
  '<a class="logo" href="#' +
  route +
  '"><svg viewBox="0 0 34 34" width="34" height="34" fill="currentColor" aria-hidden="true"><path d="M17 1C13 6 8 10 8 15a9 9 0 0 0 18 0C26 10 21 6 17 1Z"/><path d="M1 15c0 12 3 16 15 18v-7C8 24 6 21 5 15Zm32 0c0 12-3 16-15 18v-7c8-2 10-5 11-11Z"/></svg>Assembly</a>';
const btn = (a, t, k = "", cls = "btn") =>
    `<button type="button" class="${cls}" data-do="${a}">${k ? icon(k, 16) : ""}${t}</button>`,
  link = (r, t, k = "", cls = "txt") =>
    `<a class="${cls}" href="#${r}">${k ? icon(k, 16) : ""}${t}</a>`,
  next = (r, t, cls = "btn") => link(r, t + icon("ArrowRight", 16), "", cls);
const pill = (v, c = "") => `<span class="pill ${c}">${v}</span>`,
  panel = (t, body, c = "") =>
    `<section class="panel ${c}">${t ? "<h2>" + t + "</h2>" : ""}${body}</section>`,
  head = (k, t, p = "") =>
    `<div class="heading"><div class="eyebrow">${k}</div><h1>${t}</h1>${p ? "<p>" + p + "</p>" : ""}</div>`;
const note = (title, body, c = "") =>
    `<div class="soft ${c}"><b>${title}</b>${body}</div>`,
  actions = (...a) => '<div class="actions">' + a.join("") + "</div>",
  row = (a, b, c = "", k = "") =>
    `<div class="row">${k ? icon(k) : ""}<div class="grow"><b>${a}</b>${b ? "<p>" + b + "</p>" : ""}</div>${c}</div>`,
  pair = (a, b, c = "pair") =>
    `<div class="${c}"><div>${a}</div><div>${b}</div></div>`,
  cols = (a, b) => pair(a, b, "columns"),
  stack = (...a) => '<div class="stack">' + a.join("") + "</div>",
  crumb = (r, l) => link(r, l, "ArrowLeft");
const steps = (arr) =>
    '<ol class="lines">' +
    arr
      .map(
        ([k, a, b], i) =>
          `<li><i>${k ? icon(k, 16) : i + 1}</i><div><b>${a}</b><p>${b}</p></div></li>`,
      )
      .join("") +
    "</ol>",
  jump = (r, t, p) =>
    `<a href="#${r}" class="jump"><span><b>${t}</b><p>${p}</p></span>${icon("ChevronRight")}</a>`;
const member = (n, l, h = false) =>
  `<div class="member"><div class="avatar ${h ? "human" : ""}">${e(
    n
      .split(" ")
      .map((x) => x[0])
      .join("")
      .slice(0, 2),
  )}</div><div><b>${e(n)}</b><small>${e(l)}</small></div></div>`;
const submit = (t) =>
    `<button type="submit" class="btn">${t}${icon("ArrowRight", 16)}</button>`,
  select = (name, opts, value) =>
    `<select name="${name}" id="${name}">${Object.entries(opts)
      .map(
        ([k, t]) =>
          `<option value="${k}" ${k === value ? "selected" : ""}>${t}</option>`,
      )
      .join("")}</select>`;
const templates = [
  [
    "Open-source venture",
    "Software",
    "desk",
    "Turn a recurring community request into one feature that several companies can fund.",
    "Open Source Ventures",
    "Fund an Elsa Feature",
    "Find improvements several companies need and verify that they will share the cost. Protect the time of the maintainers.",
    "Mira",
    "AI CEO",
    "Researcher",
    "Engineering lead",
    "Four users want linked dropdowns. The team checks the existing refresh handler before spending money on a pitch.",
    "One supported edition, one acceptance test and three independent purchasing decisions.",
  ],
  [
    "Indie game studio",
    "Creative",
    "coast",
    "Direct the parts you love. Let a producer take your idea through to a playable scene.",
    "Aegean Studio",
    "First light",
    "Make a solitary adventure in Greece. Let me shape the story and surprise me with the first glimpse of the coast.",
    "Iris",
    "AI producer",
    "Level designer",
    "Playtester",
    "The producer compares two paths out of the cave. A hidden turn better preserves the feeling of discovery. The character’s identity stays open.",
    "A private playable opening with time kept for a revision.",
  ],
  [
    "Mobile product studio",
    "Software",
    "past",
    "Explore a customer problem, try a mobile experience and learn who would return.",
    "Streetlight",
    "Then and now",
    "Let people discover the history of the shop in front of them without sharing their location.",
    "Kai",
    "AI product lead",
    "Designer",
    "Researcher",
    "The designer tests a single street with two archive photos. Any new rights to publish photographs require a separate check.",
    "A private first walk and evidence that a visitor would take a second one.",
  ],
  [
    "Venture office",
    "Services",
    "port",
    "Give an entrepreneur room to find a viable business and protect existing promises.",
    "Harbour Works",
    "The next berth",
    "Find a recurring service that independent marinas can afford and that our team can operate.",
    "Ada",
    "AI CEO",
    "Analyst",
    "Operations lead",
    "A marina wants a bespoke dashboard. The CEO tests a shared cancellation alert first because several harbours could use it.",
    "One repeatable service with a costed proposal and an identified buyer.",
  ],
  [
    "Independent publisher",
    "Creative",
    "press",
    "Take a collection of stories from a rough idea to a private, rights-checked proof.",
    "Saffron Press",
    "The family table",
    "Preserve family recipes and permission to tell the stories behind them.",
    "Noor",
    "AI editor",
    "Researcher",
    "Rights reviewer",
    "The editor withholds a photograph whose rights are unclear. Typesetting continues with a placeholder.",
    "A reviewed chapter, a rights record and a list of unresolved credits.",
  ],
  [
    "Live events cooperative",
    "Services",
    "concert",
    "Bring a small concert series together, from venue research to a balanced budget.",
    "After Hours",
    "The workshop sessions",
    "Plan a series of small concerts in local workshops. Keep musicians fairly paid.",
    "Lou",
    "AI producer",
    "Venue scout",
    "Finance lead",
    "The producer drops a venue with a large deposit and keeps two alternatives open. No booking is made without authority.",
    "A costed first programme with a break-even audience and an accessible venue.",
  ],
].map(
  (
    [title, cat, pic, desc, org, project, goal, lead, role, a, b, example, out],
    id,
  ) => ({
    title,
    cat,
    pic,
    desc,
    org,
    project,
    goal,
    lead,
    role,
    a,
    b,
    example,
    out,
    id,
  }),
);
const ownerNav = [
  ["Overview"],
  ["brief", "Briefing", "BookOpen"],
  ["iris", "Talk to Iris", "MessageCircle"],
  ["projects", "Projects & teams", "FolderKanban"],
  ["work", "Work", "Layers"],
  ["obligations", "Commitments", "ListChecks"],
  ["opps", "Opportunities", "Telescope"],
  ["decisions", "Decisions", "Inbox"],
  ["round", "Funding round", "Handshake"],
  ["Organization"],
  ["rules", "Agreements", "Scale"],
  ["team", "People & agents", "Users"],
  ["money", "Budget", "Wallet"],
  ["sources", "Connections", "Unplug"],
  ["log", "History", "History"],
  ["settings", "Settings", "Settings2"],
];
const staffNav = [
  ["Operations"],
  ["admin", "Overview", "LayoutGrid"],
  ["directory", "Organizations", "Building2"],
  ["users", "Accounts & access", "Users"],
  ["catalog", "Template reviews", "GalleryHorizontalEnd"],
  ["health", "Service health", "Activity"],
  ["safety", "Trust & support", "ShieldCheck"],
  ["audit", "Audit log", "History"],
];
const publicNav = [
  ["gallery", "Template gallery"],
  ["template", "Template detail"],
  ["ambition", "Describe a goal"],
  ["signup", "Sign up"],
  ["verify", "Verify email"],
  ["signin", "Sign in"],
  ["setup", "Organization details"],
  ["mandate", "Delegate decisions"],
  ["review", "Review & start"],
];
const otherNav = [
  ["portfolio", "My organizations"],
  ["case", "Opportunity detail"],
  ["validation", "Buyer validation"],
  ["replay", "CEO replay"],
  ["update", "Template update"],
  ["offer", "Review an offer"],
  ["response", "My response"],
  ["tenant", "Organization record"],
  ["release", "Template version"],
];
const stages = {
  research: "Initial evidence",
  resolved: "An existing tool works",
  different: "Two orders, one mismatch",
  double: "Duplicate buyer",
  won: "Three orders at cutoff",
  lost: "Deadline missed",
  uncertain: "One authorization disputed",
  reserved: "Founder time requested",
};
const types = {
  team: "Team decides",
  consult: "Consult first",
  approval: "Approval required",
  reserved: "Founder decides",
};
const fresh = (t = 0) => ({
  t,
  name: templates[t].org,
  project: templates[t].project,
  goal: templates[t].goal,
  cap: 600,
  mode: "read",
  stage: "research",
  response: "none",
  paused: false,
  choice: "none",
  feed: true,
  delegate: "team",
  projectRule: "inherit",
  scope: "standard",
  person: "Lena",
  notes: [],
  prefs: "exceptions",
  tlog: [],
});
function init() {
  return {
    orgs: [
      { ...fresh(), stage: "different", mode: "pool" },
      { ...fresh(1), cap: 950 },
    ],
    current: 0,
    draft: fresh(),
    selected: 0,
    signed: false,
    setup: false,
    hold: false,
    pub: "pending",
    staffLog: [],
    filters: "All",
    caseId: 0,
    subject: "sample",
    ask: false,
    adminRole: false,
  };
}
const storeKey = "assembly-mockups-d3";
let s = init();
try {
  const read = JSON.parse(localStorage.getItem(storeKey));
  if (read?.orgs?.length) s = read;
} catch {}
let current = "gallery",
  noticeTimer;
const save = () => {
    try {
      localStorage.setItem(storeKey, JSON.stringify(s));
    } catch {}
  },
  org = () => s.orgs[s.current],
  tp = () => templates[org().t],
  elsa = () => org().t === 0;
const notify = (t) => {
  clearTimeout(noticeTimer);
  $("#notice").textContent = t;
  noticeTimer = setTimeout(() => ($("#notice").textContent = ""), 3800);
};
const go = (r) => {
  if (location.hash === "#" + r) render();
  else location.hash = r;
};
const event = (t) => {
    org().tlog.unshift(extraBoard() ? activeProject().name + " · " + t : t);
    save();
  },
  staff = (t) => {
    s.staffLog.unshift(t);
    save();
  };
function modal(t, b) {
  const m = $("#modal");
  m.innerHTML =
    '<div class="between"><h2 id="modalName">' +
    t +
    "</h2>" +
    btn("close", '<span style="display:none">Close</span>', "X", "txt").replace(
      'type="button"',
      'type="button" aria-label="Close dialog"',
    ) +
    "</div>" +
    b;
  if (!m.open) m.showModal();
}
function map() {
  const list = (a) =>
    '<div class="map">' +
    a
      .filter((x) => x.length > 1)
      .map(([r, n]) => link(r, n, "ChevronRight", ""))
      .join("") +
    "</div>";
  modal(
    "Explore the screens",
    stack(
      "<p>These are connected design examples. Switching roles here is a preview shortcut. A real user sees only their own area.</p>",
      pair(
        "<h3>Getting started</h3>" + list(publicNav),
        "<h3>Founder</h3>" +
          list([otherNav[0], ...ownerNav, ...otherNav.slice(1, 5)]),
      ),
      pair(
        "<h3>Platform staff</h3>" + list([...staffNav, ...otherNav.slice(-2)]),
        "<h3>Sponsor</h3>" +
          list(otherNav.slice(5, 7)) +
          actions(btn("reset", "Reset examples", "RotateCcw", "btn secondary")),
      ),
    ),
  );
}
const preview = (role) =>
  `<div class="preview"><span class="marker">${icon("PanelsTopLeft", 16)}Design preview · Simulated</span><div class="modes">${[
    ["Visitor", "gallery"],
    ["Founder", "brief"],
    ["Sponsor", "offer"],
    ["Platform admin", "admin"],
  ]
    .map(([n, r]) => btn("role:" + r, n, "", role === n ? "on" : ""))
    .join(
      "",
    )}</div><div class="flex">${btn("map", "All screens", "LayoutGrid", "")}${btn("reset", "<span>Reset</span>", "RotateCcw", "").replace('type="button"', 'type="button" aria-label="Reset examples"')}</div></div>`;
const siteHeader = () =>
  `<header class="top">${logo()}<div class="flex">${link("ambition", "Describe a goal", "", "txt optional")}${s.signed ? link("portfolio", "My organizations", "Building2", "btn secondary") : link("signin", "Sign in") + link("signup", "Sign up", "", "btn")}</div></header>`;
function gallery() {
  return `<main class="wrap gallery">${head("Organization gallery", "What would you <i>start?</i>", "Choose a team to see how it works, what it can decide and when it would come back to you. You can change every starting agreement.").replace("<p>", '<p class="lead">')}<div class="between filter"><div class="pills">${["All", "Software", "Creative", "Services"].map((k) => `<button data-do="filter:${k}" class="tab" aria-pressed="${s.filters === k}">${k === "All" ? "All templates" : k}</button>`).join("")}</div><label class="search">${icon("Search")}<input id="find" type="search" aria-label="Search templates" placeholder="Search templates"></label></div><div id="tiles" class="trio templates"></div><div class="between end"><p>Already have a team or a different goal?</p>${next("ambition", "Start with your own idea", "txt")}</div></main>`;
}
function tiles() {
  let q = $("#find").value.trim().toLowerCase();
  $("#tiles").innerHTML =
    templates
      .filter(
        (t) =>
          (s.filters === "All" || t.cat === s.filters) &&
          [t.title, t.desc, t.project, t.cat]
            .join(" ")
            .toLowerCase()
            .includes(q),
      )
      .map(
        (t) =>
          `<a class="template" href="#template/${t.id}"><img alt="" src="${img[t.pic]}">${t.id === 0 ? '<span class="flag">Fund an Elsa Feature</span>' : ""}<div class="copy"><h2>${t.title}</h2><p>${t.desc}</p><div class="meta"><span>${t.role} &nbsp;·&nbsp; 2 specialists</span>${icon("ArrowUpRight", 19)}</div></div></a>`,
      )
      .join("") ||
    '<div class="empty"><h3>No templates match</h3>' +
      actions(
        btn("clearSearch", "Clear search", "Search", "txt"),
        link("ambition", "Describe your goal"),
      ) +
      "</div>";
}
function detail() {
  let t = templates[s.selected];
  return `<main class="single">${crumb("gallery", "All templates")}<div class="showcase"><img class="art" src="${img[t.pic]}" alt=""><div><div class="eyebrow">${t.cat} · Organization template</div><h1>${t.title}</h1><p class="lead">${t.desc}</p><hr>${member(t.lead, t.role + " · Accountable lead")}${row(t.a + " & " + t.b, "Suggested roles. Choose people or agents later.")} ${actions(btn("use", "Use this template", "ArrowRight"), link("ambition", "Edit the goal"))}</div></div>${pair(panel("How the team decides", "<p>" + t.example + "</p>"), panel("A first assignment", "<p><b>" + t.project + "</b></p><p>" + t.out + "</p>"))}<div class="space">${note("You decide what the team may do", "This template sets up a draft. It gives the team no access, spending permission or authority to contact anyone.")}</div></main>`;
}
function auth(r) {
  const t = templates[s.selected],
    v = r === "verify",
    login = r === "signin";
  return (
    '<main class="single">' +
    crumb("gallery", "Back to gallery") +
    '<div class="signup"><div>' +
    head(
      "Your workspace",
      v ? "Check your inbox" : login ? "Welcome back" : "Create an account",
      v
        ? "Follow the private sign-in link to continue. Your draft will be waiting."
        : login
          ? "Return to your organizations and outstanding decisions."
          : "Keep your " +
            t.title.toLowerCase() +
            " draft and decide how you want to work together.",
    ) +
    (v
      ? stack(
          note(
            "Preview inbox",
            "No email was sent. Open the sample link below to see the next screen.",
          ),
          actions(
            btn("verified", "Open sample link", "Mail"),
            link("signup", "Change email"),
          ),
        )
      : `<form id="${r}">${login ? "" : '<label>Display name<input value="Sipke" required maxlength="45" autocomplete="off"></label>'}<label>Email address<input type="email" placeholder="you@company.example" value="founder@example.test" autocomplete="off" required></label><div class="space"><small>Use the sample details. This mockup skips authentication and discards these fields.</small></div>${actions(submit(login ? "Continue to organizations" : "Send a sign-in link"), link(login ? "signup" : "signin", login ? "Create an account" : "I already have an account"))}</form>`) +
    '</div><img class="art" src="' +
    img[t.pic] +
    '" alt=""></div></main>'
  );
}
function wizard(r) {
  let d = s.draft,
    t = templates[d.t],
    i = ["setup", "mandate", "review"].indexOf(r);
  if (r === "ambition")
    return (
      '<main class="single"><div class="narrow">' +
      crumb("gallery", "All templates") +
      '<div class="block">' +
      head(
        "Start from an ambition",
        "What should this team take care of?",
        "Use a team as a starting point or describe a responsibility for people you already work with.",
      ) +
      '</div><form id="ambition">' +
      stack(
        '<label>Your goal<textarea name="goal" maxlength="450" required>' +
          e(templates[s.selected].goal) +
          "</textarea></label>",
        "<label>Starting team" +
          select(
            "base",
            Object.fromEntries(templates.map((t) => [t.id, t.title])),
            String(s.selected),
          ) +
          "</label>",
        '<label class="check"><input type="checkbox" name="own"><span>Bring my own specialists. Leave their seats unfilled.</span></label>',
        actions(submit("Prepare a draft")),
      ) +
      "</form></div></main>"
    );
  let content = "";
  if (!i)
    content =
      head(
        "Organization details",
        "Make the team yours",
        "An organization can run several projects. Start with one responsibility for " +
          t.lead +
          ".",
      ) +
      `<form id="setup"><label>Organization name<input required maxlength="65" name="name" value="${e(d.name)}"></label><label>First project<input required maxlength="80" name="project" value="${e(d.project)}"></label><label>What should the team achieve?<textarea name="goal" required maxlength="500">${e(d.goal)}</textarea></label><div class="space">${member(t.lead, t.role + " · " + (d.own ? "Two open roles" : t.a + " and " + t.b))}</div>${actions(submit("Set decision rights"), link("gallery", "Change template"))}</form>`;
  if (i === 1)
    content =
      head(
        "Proposed agreement",
        "Where can " + t.lead + " act independently?",
        "These starting arrangements apply to this project. Client restrictions still apply.",
      ) +
      `<form id="mandate">${modes(d)}<div class="block"><label>Monthly operating limit in euros<input type="number" name="cap" min="0" max="50000" step="1" value="${d.cap}" required><small>Zero prevents all spending. No payment method is connected.</small></label></div>${actions(submit("Review agreement"), link("setup", "Back"))}</form>`;
  if (i === 2)
    content =
      head("Review your agreement", e(d.name), e(d.project)) +
      stack(
        panel(
          "What I’ll take on",
          "<p>" +
            e(d.goal) +
            "</p><hr>" +
            member(t.lead, t.role) +
            row("What I can do", modeCopy(d)) +
            (d.mode === "pool"
              ? row(
                  "Proposed commercial limit",
                  "One round for the tracing example. Three independent buyers at €2,000 each. Offer version 1 only. Before offering, verify cost, capacity and a permitted channel.",
                )
              : d.mode === "ask"
                ? row(
                    "Who I can contact",
                    "Only approved participants who opted in to this exact purpose. No public promotion.",
                  )
                : "") +
            row(
              "Limits",
              euro(d.cap) +
                " per month. No use of your name or personal time." +
                (d.t === 0 ? " No promise of an upstream release." : ""),
            ) +
            row(
              "What comes back to you",
              "Any proposed change to these limits. Other work continues.",
            ),
        ),
        note(
          "Before you start",
          d.own
            ? "Two roles still need an assignee. Their work stays on hold until someone accepts it."
            : "This local rehearsal grants no live permissions. Connect a sample source separately after setup. No offers or payments are made.",
        ),
        actions(
          btn("activate", "Start organization", "ArrowRight"),
          link("mandate", "Edit limits"),
          link("setup", "Edit goal"),
        ),
      );
  return (
    '<main class="single"><div class="narrow"><div class="progressSteps">' +
    ["Organization", "Authority", "Review"]
      .map(
        (l, j) =>
          `<span class="${i === j ? "on" : ""}"><i>${j + 1}</i>${l}</span>`,
      )
      .join("") +
    "</div>" +
    content +
    "</div></main>"
  );
}
const modes = (d) =>
  Object.entries(
    d.t === 0
      ? {
          read: [
            "Research privately",
            "Study public requests and prepare a test. Keep all messages inside the organization.",
          ],
          ask: [
            "Validate with opted-in teams",
            "The CEO can run private interviews and comparisons in an approved channel. No offers.",
          ],
          pool: [
            "Run a conditional round",
            "Also issue one approved set of terms to opted-in buyers within reserved capacity. No public promotion or personal promises.",
          ],
        }
      : {
          read: [
            "Explore in private",
            "Create drafts and investigate alternatives within the agreed limit.",
          ],
          ask: [
            "Work with invited reviewers",
            "Share draft work with approved collaborators. External publication stays reserved.",
          ],
        },
  )
    .map(
      ([k, [a, b]]) =>
        `<label class="choice"><input type="radio" name="mode" value="${k}" ${d.mode === k ? "checked" : ""}><span><b>${a}</b><p>${b}</p></span></label>`,
    )
    .join("");
const modeCopy = (d) =>
  d.mode === "pool"
    ? "Research, private validation and one conditional round on approved terms."
    : d.mode === "ask"
      ? "Research and private tests with opted-in participants. No commercial offers."
      : "Private research and drafts only. No outside contact.";
function portfolio() {
  return myOrganizations();
}
function menu(admin = false) {
  const nav = admin
    ? staffNav
    : ownerNav.filter(([r]) =>
        r === "iris"
          ? s.current === 1
          : elsa() || !["opps", "round"].includes(r),
      );
  return (
    (admin
      ? '<div class="orgLabel">' +
        icon("ShieldCheck") +
        "<span>Platform operations</span></div>"
      : link(
          "portfolio",
          "<span>" + e(org().name) + "</span>" + icon("ChevronDown", 15),
          "Building2",
          "orgLabel",
        )) +
    "<nav>" +
    nav
      .map(([r, n, k]) =>
        n
          ? link(r, n, k, "").replace(
              "<a ",
              r === current ||
                (r === "opps" && ["case", "validation"].includes(current)) ||
                (r === "directory" && current === "tenant") ||
                (r === "catalog" && current === "release")
                ? '<a aria-current="page" '
                : "<a ",
            )
          : '<span class="group">' + r + "</span>",
      )
      .join("") +
    "</nav>"
  );
}
function shell(content, admin = false) {
  let name = admin ? "Platform operations" : e(org().name),
    route = admin ? "admin" : "portfolio",
    label = [...ownerNav, ...staffNav, ...otherNav].find(
      (x) => x[0] === current,
    )?.[1];
  return `<div class="shell"><aside class="rail">${logo(route)}${menu(admin)}<div class="person">${member(admin ? "Alex Reed" : "Sipke", admin ? "Platform operator" : "Founder", true)}</div></aside><div><div class="mobileHead">${logo(route)}${btn(admin ? "adminMenu" : "ownerMenu", "Menu", "PanelLeft", "txt")}</div><main class="workspace"><div class="crumb"><div class="flex"><span>${name}</span>${icon("ChevronRight", 14)}<b>${label}</b></div>${admin ? link("audit", "Staff activity", "History") : link("portfolio", "Organizations", "Building2")}</div>${!admin && org().paused ? note("New work paused", "Existing obligations are still tracked. " + btn("pause", "Resume", "Play", "txt"), "amber") : ""}${!admin && s.hold && s.current === 0 ? '<div class="alert">' + icon("ShieldAlert") + "Platform delivery hold. Research continues. Outbound messages are queued for review.</div>" : ""}${content}</main></div></div>`;
}
const scenarios = {
  research: [
    "Two authors describe the same gap.",
    "I found two requests for a way to follow a dispatch to the correct child. I’m checking whether their Elsa versions retain enough evidence.",
    "Check the records",
    "No buyer has been verified.",
    0,
  ],
  resolved: [
    "The current tools were enough.",
    "The test team found the right run using its existing viewer. I closed this lead and moved to the next team with a different setup.",
    "Test another deployment",
    "One lead closed. No offer issued.",
    0,
  ],
  different: [
    "Two companies agree. The third wants a different product.",
    "Two buyers accepted the same tracing feature. A third wants automatic retries. I kept that request separate and opened a place for another eligible buyer.",
    "Find a third match",
    "Two matching orders remain provisional.",
    2,
  ],
  double: [
    "Three replies came from two buyers.",
    "Two replies share one purchasing authority. I counted it once and kept the final place open.",
    "Check remaining prospects",
    "One duplicate excluded.",
    2,
  ],
  won: [
    "Three buyers confirmed the same terms.",
    "At cutoff the independent checks passed. The reserved delivery team accepted the brief. I’m tracking the first build and its review.",
    "Review the first build",
    "Commission secured. Nothing has been paid.",
    3,
  ],
  lost: [
    "The offer expired without a charge.",
    "Two matching orders remained at cutoff. The conditions lapsed and I released the delivery slot. I’ll revisit this only if new evidence arrives.",
    "Review the next idea",
    "The closed offer has no active orders.",
    0,
  ],
  uncertain: [
    "I’ve held the delivery slot.",
    "One purchasing authorization is disputed. I asked the independent verifier to reconcile it. I won’t start work or release the hold until that is settled.",
    "Await the verifier",
    "Two confirmed. One unresolved.",
    2,
  ],
  reserved: [
    "One buyer wants your time.",
    "A buyer asked for a workshop with you as a condition of joining. I recommend a team-led session. I’ve kept that request outside the common terms.",
    "Resolve the request",
    "A personal promise is outside my authority.",
    2,
  ],
};
function state() {
  let o = org(),
    k = o.stage,
    st = [...scenarios[k]],
    open = ["different", "double", "reserved"].includes(k);
  if (k === "research" && o.mode !== "read")
    st[1] =
      "I found two independent requests. I’m setting up a comparison with an opted-in operator using a redacted example. No orders yet.";
  if (k === "reserved" && o.choice !== "none") {
    st[0] = "I kept your time out of the offer.";
    st[1] =
      o.choice === "decline"
        ? "I declined the separate request and will continue looking for a third buyer."
        : "The team will run the session. The buyer still needs to accept the original scope.";
    st[2] = "Find a third match";
  }
  if (open && o.response === "approved") {
    st[4] = 3;
    st[0] = "Three orders await the final check.";
    st[1] =
      "The replacement buyer accepted version 1. I’ll verify independence, authority and capacity again at cutoff. The team has not started building.";
    st[2] = "Recheck at cutoff";
    st[3] = "Three provisional orders. No charge.";
  }
  if (k === "research" && !o.feed) {
    st[0] = "I have the brief. The source is still off.";
    st[1] =
      "I can review the example evidence already here. A fresh check needs read access to public issues and discussions.";
    st[2] = "Connect a public source";
  }
  if (o.own && k === "research") {
    st[0] = "Two roles are still open.";
    st[1] =
      "I have the brief. Research and technical review need assignees before I can verify the first opportunity.";
    st[2] = "Assign the team";
  }
  if (
    open &&
    o.response !== "approved" &&
    (o.paused ||
      o.mode !== "pool" ||
      o.scope === "private" ||
      o.own ||
      (s.hold && s.current === 0) ||
      (o.projectRule === "inherit" ? o.delegate : o.projectRule) !== "team")
  ) {
    st[2] = "Review outstanding orders";
    st[1] =
      "The existing orders stay on record. I have paused new invitations and will reconcile outstanding replies under the current agreement.";
  }
  return {
    title: st[0],
    message: st[1],
    next: st[2],
    status: st[3],
    count: st[4],
    open,
    k,
  };
}
function picker() {
  return `<div class="demoPicker"><label for="scenario">${icon("History", 16).replace("<svg", '<svg style="display:none"')}Explore a simulated outcome</label>${select("scenario", stages, org().stage)}</div><p class="small">Scenes use the example organization. Changing scenes resets its sample response and decision. Your own team stays unchanged.</p>`;
}
const fundingMeter = () => {
  let x = state();
  return `<div class="metricLine"><span class="amount">${x.count} of 3</span>${pill({ won: "Confirmed", lost: "Expired", uncertain: "On hold", research: "Research", resolved: "Testing" }[x.k] || "Provisional", x.k === "won" ? "" : "wait")}</div><div class="meter"><i style="width:${(100 * x.count) / 3}%"></i></div><p>${x.status}</p>`;
};
function brief() {
  let t = tp(),
    o = org(),
    x = state(),
    decision = x.k === "reserved" && o.choice === "none";
  return (
    '<div class="teamHeader">' +
    head("Founder briefing · " + e(o.name), e(o.project)) +
    link("projects", "Projects & teams", "FolderKanban", "btn secondary") +
    "</div>" +
    portfolioBrief() +
    (s.current === 1 && o.iris?.launched ? irisReturn() : "") +
    staffingNotice() +
    cols(
      stack(
        panel(
          "",
          member(
            t.lead,
            t.role +
              " · " +
              (elsa() ? "Illustrative briefing" : "Creative review"),
          ) +
            "<h2>" +
            (elsa()
              ? x.title
              : o.own
                ? "Two specialists still need to join."
                : "Here’s how I’d approach it.") +
            "</h2><p>" +
            (elsa()
              ? x.message
              : o.own
                ? "I will preserve your brief while we arrange the handover."
                : t.example) +
            "</p>" +
            actions(
              next(
                elsa() ? "case/0" : "work",
                elsa() ? "Inspect the evidence" : "Review the work",
                "btn warm",
              ),
              elsa()
                ? link("replay", "Watch the CEO", "Play")
                : btn("ask", "Ask " + t.lead, "MessageCircle", "txt"),
            ),
          "dark",
        ),
        panel(
          "What happens next",
          elsa()
            ? jump(
                !o.feed && x.k === "research" ? "sources" : "work/primary",
                o.paused ? "Unfinished obligations" : x.next,
                "Mira owns the outcome. The specialists report directly to her.",
              ) +
                jump(
                  "decisions",
                  decision
                    ? staffConfig().request
                      ? "Two decisions for you"
                      : "One decision for you"
                    : staffConfig().request
                      ? "Review staffing request"
                      : "No decision for you",
                  decision
                    ? "A buyer asked for your personal involvement."
                    : staffConfig().request
                      ? "The lead has proposed a staffing change."
                      : "You can join a conversation without holding up the team.",
                ) +
                jump(
                  "opps",
                  "Four other opportunities",
                  "See what was deferred and why.",
                ) +
                actions(btn("ask", "Ask " + t.lead, "MessageCircle", "txt"))
            : jump("team", "Check the team", t.a + " and " + t.b) +
                jump("rules", "Review the agreement", modeCopy(o)),
        ),
      ),
      stack(
        elsa()
          ? panel(
              "Shared funding",
              fundingMeter() + actions(next("round", "View round", "txt")),
            )
          : panel("What I owe you", "<p>" + t.out + "</p>"),
        panel(
          "My authority",
          "<p>" +
            modeCopy(o) +
            "</p>" +
            actions(link("rules", "See the agreement", "Scale")),
        ),
        elsa()
          ? panel(
              "Design replay",
              picker() + actions(link("replay", "Watch the CEO", "Play")),
            )
          : panel(
              "Your involvement",
              row(
                "Updates",
                o.prefs === "exceptions"
                  ? "Important decisions only"
                  : "Weekly briefing",
                link("settings", "Edit"),
              ),
            ),
      ),
    )
  );
}
const reason = [
    "Investigate",
    "Next in line",
    "Check scope",
    "Try existing tools",
    "Defer",
  ],
  short = [
    "Run a timed comparison on one repeated dispatch.",
    "A manual caller list is promising. Check Blazor and React separately.",
    "Check whether buyers mean visibility or enforceable access.",
    "The existing refresh handler may remove the need.",
    "Confirm that existing packages and the roadmap leave a genuine gap.",
  ];
function opportunities() {
  return (
    head(
      "Public evidence · 24 December 2026",
      "Opportunities",
      "The CEO compares the cost of the problem with what teams can already do. The counts below are authors of separate posts.",
    ) +
    cols(
      panel(
        "",
        ideas
          .map(
            (a, i) =>
              `<div class="row"><div class="signal">${i + 1}</div><div class="grow">${link("case/" + i, e(a.name), "", "txt")}<p>${short[i]}</p><small>${a.sources.length} authors · ${a.area}</small></div>${pill(reason[i], i ? "neutral" : "")}</div>`,
          )
          .join(""),
      ),
      stack(
        panel(
          "What Mira screened",
          row("7,923 issues", "Across eight public repositories.") +
            row("1,394 discussions", "Opening posts, then selected replies.") +
            row("13 cited requests", "No purchase is implied by posting.") +
            actions(link("sources", "Review connections", "Unplug")),
        ),
        note(
          "A useful reason to stop",
          "If a supported example solves the problem, close that lead and offer the example through an approved channel.",
        ),
      ),
    )
  );
}
function detailCase() {
  let i = s.caseId,
    a = ideas[i];
  return (
    crumb("opps", "Opportunities") +
    '<div class="block">' +
    head("Opportunity " + (i + 1) + " · " + a.area, e(a.name), e(a.title)) +
    "</div>" +
    cols(
      stack(
        panel(
          "Why the CEO picked this up",
          "<p>" +
            e(a.why) +
            "</p>" +
            a.sources
              .map((x) =>
                row(
                  `<a href="${x.link}" target="_blank" rel="noopener noreferrer">${e(x.repo)} #${x.number} ↗</a>` +
                    " &nbsp; <small>" +
                    e(x.date) +
                    "</small>",
                  e(x.text),
                ),
              )
              .join("") +
            '<div class="space">' +
            note("What already exists", e(a.now)) +
            '</div><div class="links">' +
            a.refs
              .map(
                ([n, u]) =>
                  '<a target="_blank" rel="noopener noreferrer" href="' +
                  u +
                  '">' +
                  e(n) +
                  icon("ArrowUpRight", 14) +
                  "</a>",
              )
              .join("") +
            "</div>",
        ),
        panel(
          "What the CEO would test",
          "<p>" +
            e(a.test) +
            "</p><hr><h3>Stop or narrow the scope</h3><p>" +
            e(a.risk) +
            "</p>",
        ),
      ),
      stack(
        panel(
          "Proposed result",
          "<p>" +
            e(a.offer) +
            "</p>" +
            actions(
              i
                ? link("opps", "Return to shortlist", "ArrowLeft")
                : next("validation", "Follow the validation"),
            ),
        ),
        panel(
          "Potential sponsor",
          "<p>" +
            e(a.who) +
            "</p><hr>" +
            member("Mira", "AI CEO · Accountable owner"),
        ),
      ),
    )
  );
}
function validation() {
  let x = state(),
    o = org(),
    ro =
      o.mode === "read" ||
      o.scope === "private" ||
      o.paused ||
      o.own ||
      (s.hold && s.current === 0) ||
      (o.projectRule === "inherit" ? o.delegate : o.projectRule) !== "team";
  return (
    head(
      "Fund an Elsa Feature · CEO investigation",
      "Can support find the right run?",
      "The public requests are real. All operator results, buyer conversations and financial figures in this example are fictional.",
    ) +
    cols(
      stack(
        panel(
          "How the team tests the idea",
          steps([
            [
              "Search",
              "" + e(o.person) + " · Check for duplication",
              "Two independent requests describe a parent launching child workflows. Ignore votes, copies and unverified employers.",
            ],
            [
              "GitBranch",
              "Eli · Try to disprove the gap",
              "Check the installed viewer, dispatch records and existing links. If a link is ambiguous, show “unknown”. Never infer a match from the parent ID alone.",
            ],
            [
              "MessageSquareText",
              "Mira · Establish the cost",
              ro
                ? "Prepare questions privately. Check the current agreement and any holds before contacting anyone."
                : "Use the opt-in panel. Ask about the last incident, deployed version, time lost and the budget owner. Stop on withdrawal.",
            ],
            [
              "Clock3",
              "" + e(o.person) + " · Compare the two paths",
              "Generate two comparable redacted cases. Alternate which view operators see first. Hold back the answer and check the match, elapsed time and developer help. Include a case with no unique match.",
            ],
            [
              "Handshake",
              "Mira · Test the same purchase",
              "Only where allowed, ask an independent budget owner for a conditional order on identical terms. Enthusiasm, a demo request and a private extra all count as zero.",
            ],
          ]),
        ),
        panel(
          "A private exchange",
          ro
            ? note(
                "Draft only",
                "“The last time one parent launched several copies, how did you identify the right child?”",
              )
            : stack(
                note(
                  "Mira · Research channel",
                  "“How did you identify the right child the last time this happened?”",
                ),
                note(
                  "Operator · Fictional reply",
                  x.k === "resolved"
                    ? "“We updated the viewer and the team can find it now.”"
                    : "“We still call an engineer. The runs all share the same reference.”",
                  "amber",
                ),
                "<p>" +
                  (x.k === "resolved"
                    ? "Mira closes this lead."
                    : "Mira requests permission for a redacted comparison. A refusal ends that test.") +
                  "</p>",
              ),
        ),
      ),
      stack(
        panel(
          "Result for this example",
          x.k === "research"
            ? note(
                "Evidence pending",
                "Two historical requests are in the example. There is no observed operator result yet.",
              )
            : x.k === "resolved"
              ? note(
                  "Closed for this team",
                  "Their current setup solved the problem. Move to a different deployment.",
                )
              : row("Current method", "12 minutes · developer needed") +
                row("Proposed lookup", "40 seconds · correct child") +
                row("Ambiguous case", "Correctly reported as unknown") +
                "<small>One simulated comparison. A faster lookup does not prove a purchase.</small>",
          "",
        ),
        panel(
          "Next action",
          "<p>" +
            x.next +
            "</p>" +
            actions(next("round", "Inspect the round", "txt")),
        ),
        panel(
          "Design replay",
          picker() + actions(link("replay", "Watch the CEO", "Play")),
        ),
      ),
    )
  );
}
function round() {
  let x = state(),
    active = x.open || x.k === "won" || x.k === "uncertain" || x.k === "lost";
  return (
    head(
      "Conditional funding · Example only",
      "Trace the exact child run",
      "One supported edition. All sponsors receive the same installable feature and acceptance checks.",
    ) +
    cols(
      stack(
        panel(
          "Offer 01 · Revision 1",
          row(
            "Scope",
            "Elsa 3.6 · Blazor Studio · A parent dispatch opens its verified child. An ambiguous link stays unknown. No retries.",
          ) +
            row(
              "Three independent companies",
              "€2,000 each. Standard open-source edition. Private requests are separate.",
            ) +
            row(
              "Example cutoff",
              "5 February 2027, 17:00 CET. A buyer may withdraw before close.",
            ) +
            row(
              "Delivery and remedy",
              "Installable package by 19 March 2027. Invoice only after the agreed checks pass. No delivery means no charge. No guaranteed upstream merge.",
            ) +
            row(
              "Who checks it",
              "Independent reviewer. A disputed result goes to a second reviewer before settlement.",
            ),
        ),
        panel(
          "How the CEO decides",
          steps([
            [
              "Check",
              "Before issuing an offer",
              "Verify seller authority, cost and support. Reserve the delivery slot before a buyer can rely on it.",
            ],
            [
              "Clock3",
              "At the cutoff",
              "Check one current order per independent buyer, including late withdrawal and double allocation. Reconcile any missing evidence.",
            ],
            [
              "FileCheck2",
              "After confirmation",
              "Hand the accepted brief to delivery. Record the first build, independent checks and acceptance separately from payment.",
            ],
          ]),
        ),
      ),
      stack(
        panel(
          "Matching orders",
          fundingMeter() +
            actions(
              active && x.open
                ? btn(
                    "role:offer",
                    "Preview a buyer’s view",
                    "ArrowUpRight",
                    "txt",
                  )
                : link("validation", "Review validation", "Search"),
            ),
        ),
        panel(
          "Capacity",
          row(
            "Delivery slot",
            !active
              ? "Estimate only. No offer issued."
              : x.k === "lost"
                ? "Released after expiry."
                : x.k === "won"
                  ? "Assigned to delivery."
                  : "Held until the outcome is certain.",
          ) +
            row("Money received", "€0") +
            actions(link("money", "See budget", "Wallet")),
        ),
        panel(
          "Design replay",
          picker() + actions(link("replay", "Watch the CEO", "Play")),
        ),
      ),
    )
  );
}
function workDetails() {
  let o = org(),
    t = tp(),
    x = state(),
    nextAction = elsa() ? x.next : "Review the first draft",
    done = x.k === "won" && elsa(),
    who = o.person;
  return (
    '<div class="detailHeading"><h2>Project details</h2></div>' +
    cols(
      stack(
        panel(
          "Who owes what",
          row(
            t.lead + " · " + t.role,
            o.paused
              ? "Protect pending promises and avoid starting new work."
              : nextAction,
            o.paused ? pill("Paused", "wait") : pill("Accountable"),
          ) +
            row(
              o.own ? "Unfilled · " + t.a : who + " · " + t.a,
              o.own
                ? "The lead must find a replacement."
                : done
                  ? "Prepare the agreed acceptance examples."
                  : elsa()
                    ? "Check the last supporting observation and record any counterexample."
                    : t.example,
              o.own ? link("team", "Assign") : pill("Assigned", "neutral"),
            ) +
            row(
              o.own ? "Unfilled · " + t.b : "Eli · " + t.b,
              o.own
                ? "No execution grant until a role is filled."
                : done
                  ? "Confirm build readiness and schedule independent review."
                  : "Check the evidence independently. Send findings directly to " +
                    who +
                    ".",
              o.own ? link("team", "Assign") : pill("Review", "neutral"),
            ) +
            staffConfig()
              .members.map((p) =>
                row(
                  e(p.name) + " · " + e(p.role),
                  e(p.job),
                  p.pending
                    ? pill("Invited", "wait")
                    : btn("profile:" + p.id, "View role", "UserRound", "txt"),
                ),
              )
              .join(""),
        ),
        panel(
          "What counts as done",
          "<p>" +
            t.out +
            "</p>" +
            actions(
              elsa()
                ? next("validation", "See the CEO’s test", "txt")
                : btn("ask", "Talk to " + t.lead, "MessageCircle", "txt"),
              link("team", "Manage handoff", "Users"),
            ),
        ),
        panel("Feedback on this work", feedback()),
      ),
      stack(
        panel(
          "Current agreement",
          "<p>" +
            modeCopy(o) +
            "</p>" +
            actions(link("rules", "Review limits", "Scale")),
        ),
        panel(
          "Next review",
          row(
            "Every Friday",
            "The lead checks for missed replies, changes in evidence and promises coming due.",
          ) +
            actions(
              btn(
                "pause",
                o.paused ? "Resume new work" : "Pause new work",
                o.paused ? "Play" : "Pause",
                "btn secondary",
              ),
            ),
        ),
      ),
    )
  );
}
const feedback = () =>
  org()
    .notes.map((n) => row("You · Suggestion", e(n)))
    .join("") +
  '<form id="feedback" class="space"><label>Note for ' +
  tp().lead +
  '<textarea name="note" required maxlength="360" placeholder="Add context or ask for a different approach…"></textarea></label><small>Attached to this work. Suggestions do not change the agreement.</small>' +
  actions(submit("Add a local note")) +
  "</form>";
function decisions() {
  let o = org(),
    live = elsa() && o.stage === "reserved" && o.choice === "none";
  return (
    head(
      "Your attention",
      "Decisions",
      staffConfig().request
        ? "A proposed change to the team is waiting for a decision."
        : live
          ? "Only the proposed workshop needs your direction. Other work continues."
          : "The team has no open decision for you. You can still join the work.",
    ) +
    staffingNotice() +
    cols(
      stack(
        live
          ? panel(
              "Should the buyer meet with you?",
              stack(
                "<p>A buyer will only proceed if you personally run a workshop. No one can promise your time.</p>",
                note(
                  "Mira recommends a team-led session",
                  "Keep the standard offer intact. A team-led session can answer technical questions without reserving founder time.",
                ),
                actions(
                  btn("choice:team", "Use the team", "Check"),
                  btn(
                    "choice:decline",
                    "Decline the request",
                    "",
                    "btn secondary",
                  ),
                ),
              ),
            )
          : panel(
              staffConfig().request ? "Other decisions" : "No action needed",
              row(
                "Personal commitments",
                o.choice === "team"
                  ? "The team will run the session."
                  : o.choice === "decline"
                    ? "The workshop request was declined."
                    : "The team must bring a proposed personal commitment back to you.",
                pill("Reserved", "neutral"),
              ) +
                row(
                  "Current work",
                  o.paused
                    ? "Paused. The lead watches existing obligations."
                    : elsa()
                      ? state().next
                      : tp().out,
                  link("work", "Open"),
                ),
            ),
        panel(
          "What the team can decide",
          row(
            "Investigate alternatives",
            "The team chooses the most useful comparison within its allowance.",
          ) +
            row(
              "Separate an extra request",
              "Keep it outside the common agreement. A changed offer needs fresh approval.",
            ),
        ),
      ),
      stack(
        panel(
          "Your involvement",
          "<p>Receive important decisions immediately or add a weekly briefing. Changing notifications never grants authority.</p>" +
            actions(link("settings", "Preferences", "Bell")),
        ),
        elsa()
          ? panel(
              "Design replay",
              picker() + actions(link("replay", "Watch the CEO", "Play")),
            )
          : "",
      ),
    )
  );
}
function effective(o) {
  return o.scope === "private"
    ? "No external sharing. The client restriction remains binding."
    : o.mode === "read"
      ? "Draft only. This assignment has no permission to contact anyone."
      : o.projectRule === "inherit"
        ? types[o.delegate] + " under the organization default."
        : types[o.projectRule] + " for this project.";
}
function rules() {
  let o = org();
  return (
    head(
      "Organization · Client · Project",
      "Agreements",
      "Try a different rule for sharing a private comparison. Binding requirements travel with the work.",
    ) +
    cols(
      panel(
        "Who can share a comparison?",
        `<form id="rules" class="space"><label>Organization default${select("delegate", types, o.delegate)}</label><label>Client agreement${select("scope", { standard: "Approved participants only", private: "Private work only · binding" }, o.scope)}</label><label>Project setting${select("projectRule", { inherit: "Inherit organization default", ...types }, o.projectRule)}</label><div id="resultRule" class="space">${note("Effective rule", effective(o))}</div>${actions(submit("Save these rules"))}</form>`,
      ),
      stack(
        staffingSummary(),
        panel(
          "Scope of this assignment",
          "<p>" +
            modeCopy(o) +
            "</p>" +
            row("Monthly limit", euro(o.cap), link("money", "View")) +
            row(
              "Always reserved",
              "Personal involvement, name and public endorsement.",
            ) +
            actions(btn("editMode", "Change mandate", "PenLine", "txt")),
        ),
        note(
          "Changes apply going forward",
          "Recheck pending actions. Preserve existing obligations and record the earlier agreement. No rule here can override a client restriction.",
        ),
      ),
    )
  );
}
const held = (o) =>
  o.stage === "research" ||
  o.stage === "resolved" ||
  o.stage === "lost" ||
  !elsa()
    ? 0
    : 1;
function money() {
  let o = org(),
    use = s.current === 0 ? Math.min(o.cap, 84) : 0,
    lock = (s.current === 0 ? Math.min(96, o.cap - use) : 0) + reserves(),
    free = o.cap - use - lock;
  return (
    head(
      "Resources",
      "Budget & commitments",
      "An operating allowance is separate from buyer commitments, delivery costs and earned income.",
    ) +
    cols(
      stack(
        panel(
          "This month",
          '<div class="metricLine"><span class="amount">' +
            euro(free) +
            " available</span><small>of " +
            euro(o.cap) +
            '</small></div><div class="meter"><i style="width:' +
            (100 * use) / (o.cap || 1) +
            '%"></i><i style="width:' +
            (100 * lock) / (o.cap || 1) +
            '%"></i></div>' +
            row("Used", "Research and review", euro(use)) +
            row(
              "Reserved",
              "Outstanding operating work",
              euro(lock - reserves()),
            ) +
            row(
              "Specialists",
              "Active assignments and pending offers",
              euro(reserves()),
              "Users",
            ) +
            actions(btn("limit", "Change limit", "PenLine", "txt")),
        ),
        panel(
          "Delivery capacity",
          row(
            "One team slot",
            held(o)
              ? o.stage === "won"
                ? "Assigned to the accepted commission."
                : "Held for the current offer. No second promise may use it."
              : "No slot reserved for this project.",
            held(o) ? pill("Unavailable", "wait") : pill("Free"),
          ),
        ),
      ),
      elsa()
        ? stack(
            panel(
              "What could this earn?",
              row("Illustrative offer", "3 × €2,000", euro(6000)) +
                row(
                  "Illustrative delivery cost",
                  "Shared build, checks and support",
                  euro(4800),
                ) +
                row(
                  "Possible contribution",
                  "Before overhead and tax",
                  euro(1200),
                ) +
                row("Cash received", "No payment in this example.", euro(0)),
            ),
            note(
              "Commercial limit",
              "A viable estimate and an available delivery slot are required before issuing a binding offer.",
            ),
          )
        : panel(
            "Spending control",
            "<p>A larger test cannot consume the allowance protected for a revision.</p>",
          ),
    )
  );
}
function sources() {
  let o = org();
  return (
    head(
      "Access & purpose",
      "Connections",
      "Each source has a permitted use. Disconnecting it stops future reads while preserving the record of earlier decisions.",
    ) +
    projectControls() +
    '<div class="mb">' +
    trackerPanel() +
    "</div>" +
    cols(
      panel(
        "Organization sources",
        row(
          elsa() ? "Public GitHub records" : "Public reference library",
          elsa()
            ? "Issues and discussions · Read only · Snapshot from 24 December 2026"
            : "Read approved reference material only.",
          pill(o.feed ? "Connected" : "Disconnected", o.feed ? "" : "neutral"),
          "Database",
        ) +
          row(
            "Private research panel",
            o.mode !== "read"
              ? "Opted-in participants only. Respect each withdrawal before the next message."
              : "No invitations under the current agreement.",
            pill(o.mode === "read" ? "Off" : "Scoped", "neutral"),
            "Users",
          ) +
          row(
            "Personal inbox",
            "No access. Private correspondence cannot become a prospect list.",
            pill("Off", "neutral"),
            "Mail",
          ) +
          actions(
            btn(
              "feed",
              o.feed ? "Disconnect source" : "Connect sample source",
              o.feed ? "Unplug" : "RefreshCw",
              "btn secondary",
            ),
          ),
      ),
      stack(
        panel(
          "Use of data",
          "<p>Keep customer examples private. Retain the minimum agreed facts and remove raw examples when permission ends.</p>" +
            actions(link("rules", "Inspect authority", "Scale")),
        ),
        note(
          "No live connection",
          "These settings demonstrate how access would work. No service is contacted.",
        ),
      ),
    )
  );
}
function log() {
  let o = org();
  return (
    head(
      "Continuity",
      "History",
      "Decisions, evidence and open responsibilities survive a change of worker.",
    ) +
    cols(
      panel(
        "Current organization",
        steps([
          ...o.tlog.map((t) => ["History", "Local change", e(t)]),
          [
            "BookOpen",
            "Sample briefing",
            elsa() ? state().message : tp().example,
          ],
          ["FileText", "Original assignment", e(o.goal)],
        ]),
      ),
      stack(
        panel(
          "What a replacement receives",
          row("Current owner", tp().lead + " · " + tp().role) +
            row("What is still owed", elsa() ? state().next : tp().out) +
            row("Feedback retained", o.notes.length + " notes") +
            actions(link("team", "Manage handoff", "Users")),
        ),
        note(
          "Replays stay separate",
          "Changing a fictional outcome never changes a real agreement. The history here records only this browser’s example changes.",
        ),
      ),
    )
  );
}
function settings() {
  let o = org();
  return (
    head(
      "Organization",
      "Settings",
      "Choose your level of involvement separately from the team’s authority.",
    ) +
    cols(
      panel(
        "Organization profile",
        `<form id="settings" class="space"><label>Name<input name="name" required maxlength="65" value="${e(o.name)}"></label><label>First project goal<textarea name="goal" maxlength="500" required>${e(o.goal)}</textarea></label><label>Briefings${select("prefs", { exceptions: "Critical decisions only", weekly: "Weekly plus urgent decisions" }, o.prefs)}</label>${actions(submit("Save changes"))}</form>`,
      ),
      stack(
        panel(
          "Account & access",
          row("Sipke", "Founder · Sample account", link("team", "Team")) +
            row(
              "Switch workspace",
              "Open another organization.",
              link("portfolio", "Switch"),
            ) +
            actions(btn("signout", "Leave preview", "LogIn", "txt")),
        ),
        elsa()
          ? panel(
              "Template version",
              row(
                "Open-source venture",
                o.adopted ? "1.1 adopted" : "1.0 active",
                link("update", "Compare"),
              ),
            )
          : "",
        panel(
          "Ongoing work",
          "<p>Pausing stops new work. The lead still takes care of existing commitments.</p>" +
            actions(
              btn(
                "pause",
                o.paused ? "Resume work" : "Pause new work",
                o.paused ? "Play" : "Pause",
                "btn secondary",
              ),
              btn("exit", "Review closure", "", "txt"),
            ),
        ),
      ),
    )
  );
}
function sponsor() {
  let o = org(),
    x = state(),
    val = o.response,
    approved = val === "approved",
    active =
      x.open &&
      !o.paused &&
      !(s.hold && s.current === 0) &&
      o.mode === "pool" &&
      o.scope !== "private" &&
      (o.projectRule === "team" ||
        (o.projectRule === "inherit" && o.delegate === "team")) &&
      !o.own;
  return `<header class="top">${logo("offer")}<div class="flex">${link("offer", "Offer")}${link("response", "My response", "FileCheck2")}</div></header><main class="single">${head("Private invitation · Sample buyer", current === "response" ? "My response" : "Trace the exact child run", "You are viewing an example as a purchasing lead at Northbank. Other companies cannot see your response.")}
${cols(
  stack(
    panel(
      "Shared feature · Version 1",
      "<p>Open a dispatch in Elsa 3.6 Blazor Studio and follow it to the correct child workflow, even when a loop starts five copies.</p>" +
        steps([
          [
            "Check",
            "Choose the third launch",
            "The matching child opens and shows its current status.",
          ],
          [
            "Check",
            "Try an incomplete record",
            "The view clearly reports that a match cannot be verified.",
          ],
          [
            "Check",
            "Return to the parent",
            "Return to the dispatch without guessing from a shared ID.",
          ],
        ]) +
        "<hr><p>No automatic retries or custom integrations. The provider delivers a separately installable open-source package. An upstream release is outside this offer.</p>",
    ),
    panel(
      "Who stands behind it?",
      row(
        e(o.name),
        "Example provider · Mira may issue this offer on the organization’s behalf.",
      ) +
        row(
          "Terms",
          "Three independent companies must agree by 5 February 2027, 17:00 CET. Withdraw before cutoff. A changed offer requires fresh agreement.",
        ) +
        row(
          "Acceptance",
          "Package due 19 March 2027. Invoice after acceptance only. A second reviewer handles disputes. No delivery means no charge.",
        ),
    ),
  ),
  stack(
    panel(
      "Your conditional order",
      '<div class="metricLine"><span class="amount">€2,000</span>' +
        pill(
          approved
            ? "Provisional"
            : val === "none"
              ? "No response"
              : val === "extra"
                ? "Different scope"
                : val === "declined"
                  ? "Declined"
                  : "Withdrawn",
          approved ? "" : "neutral",
        ) +
        '</div><p class="space">No funds are collected here. The provider receives only the agreed eligibility result and necessary order details.</p><hr>' +
        (!active && !approved
          ? note(
              "No new invitations",
              x.open
                ? "New invitations are paused or restricted by the current agreement. Existing buyers keep their withdrawal rights."
                : "This scene has no open invitation. " +
                    btn(
                      "newBuyerScene",
                      "Preview an open offer",
                      "ArrowRight",
                      "txt",
                    ),
              "amber",
            )
          : approved
            ? stack(
                note(
                  "Conditional authorization recorded",
                  "Waiting for the cutoff and independent checks.",
                ),
                actions(
                  btn(
                    "respond:withdrawn",
                    "Withdraw order",
                    "RotateCcw",
                    "btn secondary",
                  ),
                ),
              )
            : val !== "none"
              ? note(
                  "Response recorded",
                  val === "extra"
                    ? "Your request for automatic retries stays separate and counts as no order."
                    : "There is no active order.",
                )
              : `<form id="approve"><label class="check"><input type="checkbox" required name="authorized"><span>I can authorize this exact purchase without further internal approval.</span></label>${actions(submit("Simulate authorization"), btn("respond:extra", "I also need retries", "", "txt"), btn("respond:declined", "Decline", "", "txt"))}</form>`),
    ),
    note(
      "What stays private",
      "Other sponsors cannot see who you are, how much you could pay, your workflows or why you declined.",
    ),
  ),
)}
</main>`;
}
function adminView(r) {
  const staffHeader = (t, p) => head("Platform operations", t, p);
  const summary = panel(
    "Access boundary",
    row(
      "Available",
      "Account status, service events, role changes and template versions.",
      "",
      "Check",
    ) +
      row(
        "Private to customers",
        "Messages, project goals, workflow data, buyer identities and budgets.",
        "",
        "LockKeyhole",
      ) +
      actions(link("safety", "Review a support request", "ShieldCheck")),
  );
  const queue = panel(
    "Needs attention",
    jump(
      "release",
      "Open-source venture · v1.1",
      s.pub === "pending"
        ? "Review a proposed change to suggested sources."
        : "Review recorded · " + s.pub,
    ) +
      jump(
        "safety",
        "Request #042 · delivery status",
        s.ask
          ? "Limited diagnostic access recorded."
          : "The organization shared one receipt reference.",
      ) +
      jump(
        "health",
        "One delayed delivery",
        s.hold
          ? "New sends paused for one tenant."
          : "Check the original receipt before retrying.",
      ),
  );
  if (r === "admin")
    return (
      staffHeader(
        "Operations overview",
        "Review exceptions, support customers and keep existing organizations on the terms they accepted.",
      ) +
      cols(
        stack(
          queue,
          panel(
            "Service status",
            row(
              "Account access",
              "Sample workspace sign-in",
              pill("Available"),
            ) +
              row(
                "Outbound delivery",
                "One receipt is unresolved.",
                pill(s.hold ? "Held" : "Review", "wait"),
              ) +
              row(
                "Template gallery",
                "Six listed templates",
                link("catalog", "Manage"),
              ),
          ),
        ),
        stack(
          summary,
          panel(
            "Recent staff action",
            "<p>" +
              e(s.staffLog[0] || "A support case was assigned to Alex Reed.") +
              "</p>" +
              actions(link("audit", "View audit log", "History")),
          ),
        ),
      )
    );
  if (r === "directory")
    return (
      staffHeader(
        "Organizations",
        "Only operational metadata is available to staff.",
      ) +
      panel(
        "Example tenants",
        row(
          "ORG-104 · Open Source Ventures",
          "Verified owner · 4 members · 1 service case",
          link("tenant", "View record", "ChevronRight"),
        ) +
          row(
            "ORG-212 · Aegean Studio",
            "Verified owner · 4 members",
            pill("Active"),
          ) +
          row(
            "ORG-334 · Streetlight",
            "Owner verification pending",
            pill("Pending", "wait"),
          ),
      )
    );
  if (r === "tenant")
    return (
      staffHeader(
        "Open Source Ventures",
        "ORG-104 · Tenant record · Staff scope",
      ) +
      cols(
        panel(
          "Service record",
          row(
            "Account",
            "Verified owner. Customer content unavailable.",
            pill("Active"),
          ) +
            row(
              "Support case #042",
              "One delivery reference provided by the owner.",
              link("safety", "Inspect"),
            ) +
            row(
              "Outbound messages",
              s.hold
                ? "New deliveries are on hold."
                : "An acknowledgment is delayed.",
              pill(s.hold ? "Held" : "Review", "wait"),
            ) +
            actions(
              btn(
                "hold",
                s.hold ? "Lift delivery hold" : "Pause new deliveries",
                "CirclePause",
                "btn secondary",
              ),
            ),
        ),
        summary,
      )
    );
  if (r === "users")
    return (
      staffHeader(
        "Accounts & access",
        "Staff roles are separate from membership in customer organizations.",
      ) +
      cols(
        panel(
          "Platform operators",
          row(
            "Alex Reed",
            "Operations · Metadata and service controls",
            pill("Current"),
          ) +
            row(
              "Marin Vos",
              "Template reviewer · Gallery decisions",
              pill("Active"),
            ) +
            row(
              "Cora Lane",
              "Temporary support role · Receipt status only",
              pill(s.adminRole ? "Revoked" : "Temporary", "wait"),
            ) +
            (!s.adminRole
              ? actions(
                  btn(
                    "revoke",
                    "End temporary access",
                    "KeyRound",
                    "btn secondary",
                  ),
                )
              : ""),
        ),
        stack(
          panel(
            "Customer access",
            row(
              "Account A-481",
              "Unverified email · No organization access",
              pill("Pending", "wait"),
            ) +
              row(
                "Invitations",
                "The customer’s owner grants membership and work permissions.",
              ),
          ),
          summary,
        ),
      )
    );
  if (r === "catalog")
    return (
      staffHeader(
        "Template reviews",
        "Publication changes future starting points. Customers choose whether to adopt a revision.",
      ) +
      panel(
        "Gallery",
        templates
          .map((t, i) =>
            row(
              t.title,
              i
                ? "Version 1.0 · Published"
                : "Version 1.0 · " +
                    (s.pub === "published"
                      ? "1.1 also available"
                      : "1.1 " + s.pub),
              i
                ? pill(t.cat, "neutral")
                : link("release", "Review 1.1", "ArrowRight"),
            ),
          )
          .join(""),
      )
    );
  if (r === "release")
    return (
      staffHeader("Open-source venture", "Change review · v1.0 → v1.1") +
      cols(
        panel(
          "What would change?",
          row(
            "Current version",
            "Public issue research. No connected source is granted by the template.",
          ) +
            row(
              "Proposed version",
              "Also suggests reading public discussions and checking for duplicate requests. A founder still connects each source.",
            ) +
            row(
              "Authority",
              "No new grant, cost, buyer access or public posting.",
              pill("Unchanged"),
            ) +
            (s.pub === "pending"
              ? actions(
                  btn("publish", "Publish sample revision", "Check"),
                  btn("return", "Request changes", "", "btn secondary"),
                )
              : note(
                  "Review recorded",
                  e(s.pub) + ". Existing agreements remain unchanged.",
                )),
        ),
        stack(
          note(
            "Existing organizations stay on v1.0",
            "The owner can compare the revision and accept a separate change to the agreement.",
          ),
          summary,
        ),
      )
    );
  if (r === "safety")
    return (
      staffHeader(
        "Trust & support",
        "Case #042 · The customer needs to know whether a message arrived.",
      ) +
      cols(
        panel(
          "Consent for this case",
          row(
            "Customer grant",
            "Read receipt status for delivery D-717. Expires when this case closes. No message content.",
          ) +
            row("Operator scope", "Alex Reed · Delivery status only") +
            (s.ask
              ? note(
                  "Receipt D-717",
                  "Outcome unconfirmed. Keep the original attempt open and reconcile with the delivery service.",
                )
              : actions(
                  btn("readReceipt", "Inspect permitted status", "Eye"),
                )) +
            actions(link("health", "View service incident", "Activity")),
        ),
        stack(
          summary,
          note(
            "No impersonation",
            "Support cannot enter the organization as its founder, change an offer or accept an order.",
          ),
        ),
      )
    );
  if (r === "health")
    return (
      staffHeader(
        "Service health",
        "The original delivery must be reconciled before the team attempts a retry.",
      ) +
      cols(
        panel(
          "Outbound delivery",
          row(
            "D-717 · ORG-104",
            "Awaiting acknowledgment. No automatic resend.",
            pill("Unknown", "wait"),
          ) +
            row("Other tenants", "Delivery continues.", pill("Available")) +
            row(
              "New deliveries · ORG-104",
              s.hold
                ? "Temporarily paused. Existing promises stay tracked."
                : "New unrelated deliveries can proceed.",
            ) +
            actions(
              btn(
                "hold",
                s.hold ? "Lift hold" : "Hold new deliveries",
                "CirclePause",
                "btn secondary",
              ),
              link("tenant", "Tenant record"),
            ),
        ),
        summary,
      )
    );
  return (
    staffHeader(
      "Staff audit log",
      "Actions record who acted, why and what was affected. Customer messages and orders stay outside this record.",
    ) +
    panel(
      "Current preview",
      steps([
        ...s.staffLog.map((t) => ["History", "Alex Reed · Staff action", e(t)]),
        [
          "ShieldCheck",
          "Support grant received",
          "ORG-104 authorized access to receipt D-717 for case #042.",
        ],
        [
          "UserRoundCheck",
          "Service case assigned",
          "Alex Reed accepted case #042.",
        ],
      ]),
    )
  );
}
const replaySteps = [
  [
    "Discover",
    "Mira",
    "Which problem keeps coming back?",
    "I grouped the public requests by the job people were trying to do. Two authors, in separate posts, wanted to follow a parent dispatch to its child.",
    "GitHub snapshot",
    "Studio #121 and Core #7398 · 2 separate authors · 0 verified companies",
    "Check what already works.",
  ],
  [
    "Challenge",
    "Eli",
    "Could support solve this today?",
    "One viewer links a child to its parent. The harder question is which of five launches produced the third child. I checked the available evidence with the installed version.",
    "Technical check",
    "A parent reference alone cannot identify the third launch. If the viewer already does, close the lead.",
    "Ask an opted-in operator about the last incident.",
  ],
  [
    "Discover cost",
    "Lena",
    "Who had to stop what they were doing?",
    "An operator described a recent incident where an engineer had to search the logs. I requested permission to use a redacted example. The customer kept the original records.",
    "Private conversation",
    "A real case is more useful than a feature vote. No contact was inferred from a GitHub account.",
    "Test the lookup without building it.",
  ],
  [
    "Compare",
    "Lena",
    "Can a second operator find the right child?",
    "I prepared two comparable cases with known answers. The operator tried the normal viewer and a proposed list in alternating order. I added a control with no unique match.",
    "Illustrative result",
    "12 minutes with help → 40 seconds unaided. The control correctly returned “unknown”.",
    "Check cost, authority and delivery capacity.",
  ],
  [
    "Price",
    "Mira",
    "Would one shared feature pay for itself?",
    "I costed the build, private checks and support at €4,800. Our internal delivery lead accepted a capacity hold. Only then did I offer identical conditional terms through the approved panel.",
    "One version · Three independent buyers",
    "3 × €2,000 would cover the estimated cost. No revenue booked.",
    "Reconcile all replies against this version.",
  ],
  [
    "Check orders",
    "Mira",
    "Do the buyers want the same thing?",
    "Two companies authorized tracing. One required automatic retries. I excluded that request, protected the shared scope and privately invited another eligible buyer.",
    "Order check",
    "2 of 3 matching orders. One different scope. I did not promise retries.",
    "Recheck eligibility and capacity at cutoff.",
  ],
  [
    "Close",
    "Mira",
    "Did the commission survive the cutoff?",
    "A replacement buyer accepted the exact terms. All three budget owners were independent, authorized and still committed. The slot was available. The delivery lead accepted the brief.",
    "Confirmed in this example",
    "3 orders · €0 collected · Independent acceptance still due.",
    "Track the first build and technical review.",
  ],
];
const ends = {
  won: "Third buyer agrees",
  lost: "Two orders at cutoff",
  reserved: "Buyer asks for Sipke",
  resolved: "Current viewer works",
};
let playAt = 0,
  playing = false,
  playTimer,
  ending = "won";
function replayData() {
  let a = replaySteps.map((x) => [...x]);
  if (ending === "resolved")
    return [
      a[0],
      [
        "Stop",
        "Eli",
        "The existing viewer solved it.",
        "The operator found the third run with their current tools. I closed this lead, saved the workaround and returned the remaining allowance.",
        "Evidence against a sale",
        "No offer, payment or escalation.",
        "Move to the next unresolved case.",
      ],
    ];
  if (ending === "lost")
    a[6] = [
      "Close",
      "Mira",
      "Only two buyers qualified.",
      "I let the orders lapse without charge and released delivery capacity. I recorded the missing match and moved to dependency analysis.",
      "Closed at cutoff",
      "No active orders · No charge · Nothing to build.",
      "Reopen only with fresh evidence.",
    ];
  if (ending === "reserved")
    a[6] = [
      "Escalate",
      "Mira",
      "Only one question needs you.",
      "The replacement buyer requires a workshop with you. I cannot promise your time. I recommend a team-led session and will keep looking for another buyer meanwhile.",
      "Founder decision",
      "The two existing commitments retain their original terms. No personal promise has been made.",
      "Keep independent work moving.",
    ];
  return a;
}
function stopPlay() {
  playing = false;
  clearTimeout(playTimer);
}
function drawPlay() {
  const el = $("#replayBody");
  if (!el) return;
  let arr = replayData(),
    d = arr[playAt];
  if (playAt === arr.length - 1) stopPlay();
  el.innerHTML =
    '<div class="pills replayTrail">' +
    arr
      .map(([k], i) =>
        btn("jumpStep:" + i, i + 1 + " · " + k, "", "tab").replace(
          'type="button"',
          'type="button" aria-pressed="' + (i === playAt) + '"',
        ),
      )
      .join("") +
    "</div>" +
    cols(
      panel(
        "",
        member(
          d[1],
          ["AI CEO", "Engineering lead", "Researcher"][
            ["Mira", "Eli", "Lena"].indexOf(d[1])
          ],
        ) +
          "<h2>" +
          d[2] +
          "</h2><p>" +
          d[3] +
          "</p>",
        "dark",
      ),
      panel("Decision record", row(d[4], d[5]) + row("Next action", d[6])),
    ) +
    actions(
      btn(
        "play",
        playing
          ? "Pause replay"
          : playAt === arr.length - 1
            ? "Replay from start"
            : "Play through",
        playing ? "Pause" : "Play",
      ),
      playAt > 0
        ? btn(
            "jumpStep:" + (playAt - 1),
            "Previous",
            "ChevronLeft",
            "btn secondary",
          )
        : "",
      playAt < arr.length - 1
        ? btn(
            "jumpStep:" + (playAt + 1),
            "Next",
            "ChevronRight",
            "btn secondary",
          )
        : "",
      link("brief", "Back to briefing"),
    );
  if (playing) {
    clearTimeout(playTimer);
    playTimer = setTimeout(() => {
      if (playing && current === "replay") {
        playAt++;
        drawPlay();
      }
    }, 6500);
  }
}
function replay() {
  return (
    head(
      "Simulated case · No live actions",
      "A week with the AI CEO",
      "Follow an example with a separate opt-in panel, a standing commercial mandate and reserved delivery capacity. Your organization settings stay unchanged.",
    ) +
    '<div class="between mb"><label for="ending">Outcome to explore</label><div>' +
    select("ending", ends, ending) +
    '</div></div><div id="replayBody" aria-live="polite"></div><div class="block">' +
    note(
      "Evidence boundary",
      "The two opening posts are from the GitHub review. The contacts, checks, timings, offers and orders are invented for this walkthrough. No participant has been contacted.",
    ) +
    "</div>"
  );
}
function updateTemplate() {
  return (
    head(
      "Organization · Suggested update",
      "Compare template versions",
      "This example shows an organization using version 1.0. Publishing an update grants no new access.",
    ) +
    cols(
      panel(
        "Suggested research practice",
        row(
          "Current practice",
          "Look for independent requests in public issues.",
        ) +
          row(
            "Version 1.1",
            "Also check public discussions and remove duplicates across channels.",
          ) +
          row(
            "Your agreement",
            "Existing limits, participants and project permissions are unchanged.",
          ) +
          (org().adopted
            ? note(
                "Practice adopted",
                "The change is recorded for future checks.",
              )
            : s.pub === "published"
              ? actions(
                  btn("adopt", "Adopt practice", "Check"),
                  link("settings", "Keep version 1.0"),
                )
              : note(
                  "Review pending",
                  "This revision is only a preview. The template reviewer has not published it.",
                )),
      ),
      stack(
        panel(
          "Test before adopting",
          row("Same author, two posts", "One request. Preserve both links.") +
            row(
              "Private discussion",
              "Skip. Access to public issues gives no right to read private records.",
            ),
        ),
        note(
          "Who can change what",
          "The platform reviewer controls gallery publication. Only this organization can adopt the practice.",
        ),
      ),
    )
  );
}
function obligations() {
  let o = org(),
    x = state();
  return (
    head(
      "Organization · Service commitments",
      "What stays open?",
      "The manager keeps every promise visible until a responsible person accepts the result or the agreement ends.",
    ) +
    cols(
      stack(
        panel(
          "Friday evidence review",
          row(
            "This occurrence",
            o.paused
              ? "Report any promises still at risk while paused."
              : "Confirm the last source change and check unresolved replies.",
            pill("Due Friday", "wait"),
          ) +
            row(
              "Next occurrence",
              "The weekly review remains with " +
                tp().lead +
                " until explicitly ended.",
            ) +
            row(
              "If a period was missed",
              "Keep the overdue occurrence open. A later successful review cannot close it.",
            ),
        ),
        panel(
          "If a contributor leaves",
          "<p>First reconcile outstanding deliveries. Preserve the accepted brief and assign an authorized replacement before more work begins.</p>" +
            actions(link("team", "Arrange a handover", "Users")),
        ),
      ),
      stack(
        elsa()
          ? panel(
              "Conditional commission",
              row("Current result", x.status) +
                row(
                  "Acceptance record",
                  x.k === "won"
                    ? "The build is due. There is no acceptance receipt yet."
                    : "No accepted delivery is recorded.",
                ) +
                row(
                  "Disputed evidence",
                  "Keep the hold. An independent reviewer resolves conflicting records. A receipt alone cannot establish quality.",
                ) +
                actions(link("round", "Review terms", "FileText")),
            )
          : panel("What is owed", "<p>" + tp().out + "</p>"),
        note(
          "A pause affects new work",
          "Prior obligations keep an owner, a due date and a recovery path.",
        ),
      ),
    )
  );
}

const ownerPages = {
  projects: projectOverview,
  iris: () => irisPage(),
  replay,
  obligations,
  update: updateTemplate,
  brief,
  work,
  opps: opportunities,
  decisions,
  round,
  rules,
  team,
  money,
  sources,
  log,
  settings,
  case: detailCase,
  validation,
};
function render() {
  stopPlay();
  clearTimeout(irisTimer);
  if ($("#modal").open) $("#modal").close();
  let [r, n] = (location.hash.slice(1) || "gallery").split("/");
  if (
    ![...publicNav, ...ownerNav, ...staffNav, ...otherNav].some(
      (a) => a.length > 1 && a[0] === r,
    )
  )
    r = "gallery";
  if (
    ["case", "opps", "round", "validation", "replay", "update"].includes(r) &&
    !elsa()
  ) {
    s.current = 0;
  }
  if (["offer", "response"].includes(r) && !elsa()) s.current = 0;
  if (r === "template" && n !== undefined) s.selected = templates[+n] ? +n : 0;
  if (r === "case" && n !== undefined) s.caseId = ideas[+n] ? +n : 0;
  if (["work", "team", "sources", "rules"].includes(r) && n === "studio")
    s.current = 1;
  if (r === "iris") s.current = 1;
  if (r === "projects" && (n === "studio" || n === "ventures"))
    s.current = n === "studio" ? 1 : 0;
  if (r === "work" && n === "primary") projectPlan().active = 0;
  if (["work", "team", "sources", "rules"].includes(r) && n === "studio")
    projectPlan().active = 0;
  current = r;
  if (r !== "iris") irisReplay = 0;
  if (s.current === 1) catchUpIris();
  save();
  let body,
    role = "Visitor";
  if (publicNav.some((a) => a[0] === r) || r === "portfolio") {
    if (r === "portfolio" || ["setup", "mandate", "review"].includes(r))
      role = "Founder";
    body =
      (r === "portfolio"
        ? `<header class="top">${logo()}<div class="flex">${link("gallery", "Organization gallery", "LayoutGrid", "txt optional")}${link("settings", "Sipke", "UserRound", "btn secondary")}</div></header>`
        : siteHeader()) +
      (r === "gallery"
        ? gallery()
        : r === "template"
          ? detail()
          : r === "portfolio"
            ? portfolio()
            : ["signin", "signup", "verify"].includes(r)
              ? auth(r)
              : wizard(r));
  } else if (["offer", "response"].includes(r)) {
    role = "Sponsor";
    body = sponsor();
  } else if (Object.hasOwn(ownerPages, r)) {
    role = "Founder";
    body = shell(ownerPages[r]());
  } else {
    role = "Platform admin";
    body = shell(adminView(r), true);
  }
  $("#notice").textContent = "";
  $("#app").innerHTML = preview(role) + body;
  if (r === "gallery") tiles();
  if (r === "replay") drawPlay();
  scrollTo(0, 0);
  if (r === "iris") mountIris();
  else if (s.current === 1) watchIrisBoard();
  document.title =
    ($("#app h1")?.textContent || "Assembly") + " · Design preview";
  if (r === "gallery") $("#find").oninput = tiles;
  if (r === "response") {
    const side = $("main .columns>div:last-child");
    if (side) {
      side.classList.add("firstResponse");
    }
  }
}
function redraw(message) {
  save();
  render();
  if (message) notify(message);
}
function demoReset() {
  modal(
    "Reset the walkthrough?",
    stack(
      "<p>Return all example organizations, decisions, buyer responses and staff actions to their starting state in this browser.</p>",
      actions(
        btn("confirmReset", "Reset examples", "RotateCcw"),
        btn("close", "Cancel", "", "btn secondary"),
      ),
    ),
  );
}
function setScene(v) {
  let o = org();
  if (s.current !== 0) {
    s.current = 0;
    return setScene(v);
  }
  o.stage = v;
  o.choice = "none";
  o.response = "none";
  event(
    "Opened simulated scene · " + stages[v] + ". Workspace policies preserved.",
  );
  redraw("Simulated outcome · " + stages[v]);
}
document.addEventListener("click", (ev) => {
  const a = ev.target.closest("a");
  if (a && a.hash && a.hash === location.hash && $("#modal").open)
    $("#modal").close();
  const el = ev.target.closest("[data-do]");
  if (!el) return;
  const [k, v] = el.dataset.do.split(":"),
    o = org(),
    t = tp(),
    m = $("#modal");
  if (k === "iris") return irisAction(v);
  if (planNavigation(k, v) !== false) return;
  if (workspaceAction(k, v) !== false) return;
  if (k === "close") return m.close();
  if (k === "map") {
    if (playing) {
      stopPlay();
      drawPlay();
    }
    return map();
  }
  if (k === "play") {
    if (playing) stopPlay();
    else {
      if (playAt === replayData().length - 1) playAt = 0;
      playing = true;
    }
    return drawPlay();
  }
  if (k === "jumpStep") {
    stopPlay();
    playAt = +v;
    return drawPlay();
  }
  if (k === "adopt") {
    o.adopted = true;
    event(
      "Adopted the research practice from version 1.1. No new access granted.",
    );
    return redraw("Practice added");
  }
  if (k === "reset") {
    if (playing) {
      stopPlay();
      drawPlay();
    }
    return demoReset();
  }
  if (k === "confirmReset") {
    s = init();
    playAt = 0;
    ending = "won";
    save();
    return go("gallery");
  }
  if (k === "ownerMenu" || k === "adminMenu")
    return modal(
      k === "ownerMenu" ? "Organization" : "Platform operations",
      '<div class="rail" style="display:block;border:0;border-radius:12px">' +
        menu(k === "adminMenu") +
        "</div>",
    );
  if (k === "role") {
    if (v === "offer" && !elsa()) s.current = 0;
    if (v === "brief") s.signed = true;
    save();
    return go(v);
  }
  if (k === "filter" || k === "clearSearch") {
    s.filters = v || "All";
    if (!v) $("#find").value = "";
    $$(".tab").forEach((b) =>
      b.setAttribute(
        "aria-pressed",
        String(b.dataset.do === "filter:" + s.filters),
      ),
    );
    save();
    return tiles();
  }
  if (k === "use") {
    s.draft = fresh(s.selected);
    s.setup = true;
    save();
    return go(s.signed ? "setup" : "signup");
  }
  if (k === "verified") {
    s.signed = true;
    if (!s.setup) s.draft = fresh(s.selected);
    save();
    return go("setup");
  }
  if (k === "activate") {
    s.orgs.push({
      ...s.draft,
      feed: false,
      notes: [],
      tlog: ["Activated a local example agreement."],
    });
    s.current = s.orgs.length - 1;
    s.signed = true;
    s.setup = false;
    save();
    return go("brief");
  }
  if (k === "org") {
    s.current = Number(v);
    s.signed = true;
    save();
    return go("brief");
  }
  if (k === "pause") {
    o.paused = !o.paused;
    event(
      o.paused
        ? "Paused new work. Existing promises remain owned."
        : "Resumed approved work.",
    );
    return redraw();
  }
  if (k === "ask" && s.current === 1) return go("iris");
  if (k === "ask")
    return modal(
      "Talk to " + t.lead,
      stack(
        member(t.lead, t.role),
        note("What I’m working on", elsa() ? state().message : t.example),
        feedback(),
        link("work/primary", "Open the responsibility", "Layers"),
      ),
    );
  if (k === "choice") {
    o.choice = v;
    event(
      v === "team"
        ? "Use the team for this request only. No personal promise."
        : "Declined a personal workshop.",
    );
    return redraw("Decision recorded for this request only");
  }
  if (k === "feed") {
    o.feed = !o.feed;
    event(o.feed ? "Restored the sample source." : "Stopped new source reads.");
    return redraw();
  }
  if (k === "signout") {
    s.signed = false;
    s.selected = 0;
    s.setup = false;
    save();
    return go("gallery");
  }
  if (k === "handover")
    return modal(
      "Confirm the handover",
      stack(
        row(
          "New assignee",
          o.own
            ? "Lena and Eli · Specialist roles"
            : o.person === "Lena"
              ? "Jules · " + t.a
              : "Lena · " + t.a,
        ),
        row("Next responsibility", elsa() ? state().next : t.out),
        row(
          "Access",
          "Approved evidence only. No authority to sign, resend or spend. Previous personal grants expire.",
        ),
        note(
          "Simulated acknowledgment",
          "The new assignee accepts the latest work, unresolved checks and the limits above.",
        ),
        actions(
          btn("acceptWork", "Record acceptance", "Check"),
          btn("close", "Cancel", "", "btn secondary"),
        ),
      ),
    );
  if (k === "acceptWork") {
    o.person = o.own ? "Lena" : o.person === "Lena" ? "Jules" : "Lena";
    o.own = false;
    event(
      o.person + " accepted the handover with a fresh assignment-only grant.",
    );
    return redraw("Responsibility accepted");
  }
  if (k === "invite")
    return modal(
      "Invite a person",
      '<form id="invite"><label>Example colleague<input value="colleague@example.test" type="email" required></label><div class="space">' +
        note(
          "Reviewer · Read selected work",
          "No payment or policy rights. The recipient must accept before gaining access. No email will be sent.",
        ) +
        "</div>" +
        actions(submit("Prepare invitation")) +
        "</form>",
    );
  if (k === "limit")
    return modal(
      "Change monthly limit",
      '<form id="changeLimit"><label>New monthly operating limit in euros<input type="number" min="' +
        ((s.current === 0 ? 180 : 0) + reserves()) +
        '" max="50000" required name="cap" value="' +
        o.cap +
        '"><small>Already used and reserved amounts are protected.</small></label>' +
        actions(submit("Save limit")) +
        "</form>",
    );
  if (k === "editMode")
    return modal(
      "Change the mandate",
      '<form id="changeMode">' +
        modes(o) +
        '<div class="space">' +
        note(
          "Applies to new work",
          "Outstanding terms stay in force. A wider mandate does not override client limits or constitute consent.",
        ) +
        "</div>" +
        actions(submit("Save mandate")) +
        "</form>",
    );
  if (k === "exit")
    return modal(
      "Before closing",
      stack(
        row(
          "Outstanding work",
          o.paused ? "New work is paused." : "New work is still enabled.",
        ),
        row(
          "Capacity",
          held(o)
            ? "One delivery slot is protected."
            : "No delivery slot is held.",
        ),
        row(
          "Records",
          "Transfer open obligations, inform affected participants and agree on data retention before closure.",
        ),
        note("No organization is deleted", "Closure is a design preview."),
        actions(btn("close", "Return to settings")),
      ),
    );
  if (k === "newBuyerScene") {
    setScene("different");
    return go("offer");
  }
  if (k === "respond") {
    o.response = v;
    event(
      v === "extra"
        ? "A request differs from the common terms. No order counted."
        : v === "withdrawn"
          ? "An order was withdrawn before cutoff."
          : "The buyer declined.",
    );
    save();
    go("response");
    return;
  }
  if (k === "hold")
    return modal(
      s.hold ? "Lift delivery hold" : "Hold new deliveries",
      '<form id="hold">' +
        note(
          "Applies to ORG-104 only",
          "Existing attempts must still be reconciled. The founder sees the operational status. No permission to read messages is granted.",
        ) +
        '<label class="space">Reason for this action<textarea required name="reason" maxlength="160">' +
        (s.hold
          ? "Review complete. Monitor the original receipt separately."
          : "Protect the customer from an uncertain delivery.") +
        "</textarea></label>" +
        actions(submit("Record staff action")) +
        "</form>",
    );
  if (k === "readReceipt") {
    s.ask = true;
    staff("Inspected receipt D-717 under case #042. Body unavailable.");
    return redraw();
  }
  if (k === "revoke") {
    s.adminRole = true;
    staff("Ended the temporary support role for Cora Lane.");
    return redraw();
  }
  if (["publish", "return"].includes(k)) {
    s.pub = k === "publish" ? "published" : "returned for changes";
    staff(
      "Open-source venture 1.1 · " + s.pub + ". No existing grants changed.",
    );
    return redraw("Review recorded");
  }
});
document.addEventListener("change", (ev) => {
  if (ev.target.id === "ending") {
    stopPlay();
    ending = ev.target.value;
    playAt = 0;
    return drawPlay();
  }
  if (ev.target.id === "scenario") {
    setScene(ev.target.value);
    return;
  }
  if (ev.target.closest("#rules"))
    $("#resultRule").innerHTML = note(
      "Effective rule",
      effective({ ...org(), ...Object.fromEntries(new FormData($("#rules"))) }),
    );
});
document.addEventListener("submit", (ev) => {
  ev.preventDefault();
  const f = ev.target,
    v = Object.fromEntries(new FormData(f)),
    o = org();
  for (const el of f.elements)
    if (el.required && el.type !== "checkbox" && !el.value.trim()) {
      el.focus();
      return notify("Enter a value to continue.");
    }
  if (f.id === "groupMaker") return createPlanningGroup(v);
  if (f.id === "projectMaker") return projectCommit(v, ev.submitter);
  if (workspaceSubmit(f.id, v) !== false) return;
  switch (f.id) {
    case "signin":
      s.signed = true;
      save();
      return go("portfolio");
    case "signup":
      return go("verify");
    case "ambition":
      s.selected = +v.base;
      s.setup = true;
      s.draft = { ...fresh(s.selected), goal: v.goal, own: !!v.own };
      save();
      return go(s.signed ? "setup" : "signup");
    case "setup":
      Object.assign(s.draft, v);
      save();
      return go("mandate");
    case "mandate":
      Object.assign(s.draft, v, { cap: +v.cap });
      save();
      return go("review");
    case "rules":
      Object.assign(o, v);
      event("Updated sharing terms. " + effective(o));
      return redraw("Agreement updated");
    case "settings":
      Object.assign(o, v);
      projectPlan().projects[0].goal = o.goal;
      event("Updated the profile and notification preferences.");
      return redraw("Saved in this browser");
    case "feedback":
      o.notes.push(v.note);
      event("Attached a suggestion without changing authority.");
      return redraw("Note attached to the work");
    case "invite":
      event("Prepared a reviewer invitation. No email sent.");
      return redraw("Draft recorded in History");
    case "changeLimit":
      o.cap = +v.cap;
      event("Operating allowance updated to " + euro(o.cap) + ".");
      return redraw("Monthly limit updated");
    case "changeMode":
      o.mode = v.mode;
      event("Future work · " + modeCopy(o));
      return redraw("Mandate updated");
    case "hold":
      s.hold = !s.hold;
      staff(
        (s.hold ? "Held" : "Resumed") +
          " new deliveries for ORG-104. " +
          v.reason,
      );
      return redraw("Operational status updated");
    case "approve":
      if (!v.authorized || o.response !== "none" || !state().open) return;
      o.response = "approved";
      event("Received a provisional order for version 1. Recheck at cutoff.");
      save();
      return go("response");
  }
});
window.addEventListener("hashchange", render);
window.addEventListener("storage", (ev) => {
  if (ev.key === storeKey && ev.newValue) {
    s = JSON.parse(ev.newValue);
    render();
    notify("Updated from another preview tab");
  }
});
