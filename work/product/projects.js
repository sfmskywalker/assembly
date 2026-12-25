// A project belongs to one organization. Programs group outcomes and teams contribute capacity.
function projectPlan(o = org()) {
  if (o.plan) return o.plan;
  const example = s.orgs.indexOf(o),
    studio = example === 1,
    venture = example === 0;
  const plan = {
    active: 0,
    tab: "projects",
    filter: "all",
    teams: [
      {
        name: studio
          ? "Studio production"
          : venture
            ? "Venture office"
            : "Core team",
        owner: "lead",
        days: 5,
      },
    ],
    groups: [],
    projects: [
      {
        name: venture ? "Child workflow tracing" : o.project,
        goal: o.goal,
        lead: 0,
        days: [3],
        group: -1,
        active: true,
      },
    ],
  };
  if (studio || venture) {
    plan.teams.push(
      { name: studio ? "Playtesting" : "Engineering", owner: "b", days: 5 },
      { name: studio ? "World design" : "Discovery", owner: "a", days: 5 },
    );
    plan.groups.push({
      name: studio ? "A Greek adventure" : "Fund an Elsa Feature",
      goal: studio
        ? "Make the first chapter feel like setting out alone."
        : "Find shared improvements that independent customers will fund.",
    });
    Object.assign(plan.projects[0], { group: 0, days: [3, 2, 1] });
    plan.projects.push(
      studio
        ? {
            name: "The harbour",
            goal: "Build a playable route from the cliff path to the harbour without a quest marker.",
            group: 0,
            lead: 2,
            days: [0, 1, 3],
            active: true,
            seed: [
              "Sketch the cliff path",
              "Find the harbour without a marker",
            ],
          }
        : {
            name: "Workflow impact report",
            goal: "Check how teams discover which workflows depend on a shared definition. Stop if current tooling suffices.",
            group: 0,
            lead: 2,
            days: [0, 1, 2],
            active: true,
            seed: [
              "Compare the existing viewers",
              "Check one version-sensitive example",
            ],
          },
    );
    plan.projects.push(
      studio
        ? {
            name: "Paper skies",
            goal: "Explore a separate paper plane game with a short rooftop playtest.",
            group: -1,
            lead: 0,
            days: [1, 3, 0],
            active: false,
            seed: [
              "Prepare the paper plane prototype",
              "Observe three first flights",
            ],
          }
        : {
            name: "Maintainer onboarding",
            goal: "Prepare a reusable guide for a new maintainer’s first release.",
            group: -1,
            lead: 0,
            days: [1, 3, 0],
            active: false,
            seed: [
              "Draft a first-release checklist",
              "Verify it on a second project",
            ],
          },
    );
  }
  for (const project of plan.projects.slice(1))
    project.board = makeBoard(project);
  return (o.plan = plan);
}
function teamOwner(i) {
  const team = projectPlan().teams[i],
    o = org();
  return (
    {
      lead: tp().lead,
      a: o.own ? "Open role" : o.person,
      b: o.own ? "Open role" : "Eli",
      founder: "Sipke",
    }[team.owner] || team.owner
  );
}
const activeProject = () => projectPlan().projects[projectPlan().active];
const extraBoard = () =>
  ["work", "sources"].includes(current) && projectPlan().active !== 0;
const taskPlanning = () => extraBoard() && !activeProject().active;
const remainingDays = (id, except = -1) =>
  projectPlan().teams[id].days -
  projectPlan().projects.reduce(
    (n, p, i) => n + (p.active && i !== except ? p.days[id] || 0 : 0),
    0,
  );
const daysText = (d) => d + " day" + (d === 1 ? "" : "s");
function planConflict(p, except = -1) {
  for (const [i, t] of projectPlan().teams.entries()) {
    const days = p.days[i] || 0,
      free = remainingDays(i, except);
    if (days > 0 && teamOwner(i) === "Open role")
      return {
        i,
        free,
        days,
        missing: true,
        text: t.name + " needs a lead before work starts.",
      };
    if (days > free)
      return {
        i,
        free,
        days,
        text:
          t.name +
          " needs " +
          daysText(days) +
          " but has " +
          daysText(free) +
          " free this week.",
      };
  }
  return null;
}
function orgSummary(o, i) {
  const z = projectPlan(o);
  return `<article class="orgBox"><img alt="" src="${img[templates[o.t].pic]}"><div><div class="between"><div class="eyebrow">${templates[o.t].title}</div>${pill(o.paused ? "Paused" : templates[o.t].lead + " leads", o.paused ? "wait" : "")}</div><h2>${e(o.name)}</h2><p>${z.projects.length} project${z.projects.length === 1 ? "" : "s"} · ${z.teams.length} team${z.teams.length === 1 ? "" : "s"}${z.groups.length === 1 ? " · " + e(z.groups[0].name) : z.groups.length ? " · " + z.groups.length + " programs" : ""}</p><div class="orgProjectList">${z.projects
    .slice(0, 3)
    .map(
      (p, id) =>
        '<button data-do="openOrgBoard:' +
        i +
        "-" +
        id +
        '">' +
        icon(p.active ? "Layers" : "Clock3", 15) +
        "<span>" +
        e(p.name) +
        "</span>" +
        icon("ChevronRight", 15) +
        "</button>",
    )
    .join("")}</div>
 ${actions(btn("openPlan:" + i, "Projects & teams", "FolderKanban"), btn("org:" + i, "Briefing", "BookOpen", "txt"), i === 1 ? link("iris", "Talk to Iris", "MessageCircle") : "")}</div></article>`;
}
function portfolioBrief() {
  const z = projectPlan(),
    running = z.projects.filter((p) => p.active).length,
    waiting = z.projects.length - running;
  if (z.projects.length === 1) return "";
  return (
    '<div class="portfolioBrief">' +
    icon("Layers", 16) +
    "<span>" +
    running +
    (org().paused ? " paused" : " active") +
    " · " +
    waiting +
    " planned</span><span>In focus · " +
    e(z.projects[0].name) +
    "</span></div>"
  );
}
function myOrganizations() {
  return (
    '<main class="single">' +
    head(
      "Founder workspace",
      "My organizations",
      "Start a new project with a team you already have, or give a new organization its own mandate.",
    ) +
    '<div class="orgBoxes">' +
    s.orgs.map(orgSummary).join("") +
    "</div>" +
    actions(
      next("gallery", "Add an organization", "btn secondary"),
      link("settings", "Account preferences", "Settings2"),
    ) +
    "</main>"
  );
}
function projectTile(p) {
  const z = projectPlan(),
    id = z.projects.indexOf(p),
    clash = planConflict(p, id);
  const teams = z.teams
    .map((t, i) =>
      p.days[i]
        ? '<span class="planChip color' +
          (i % 4) +
          '">' +
          e(t.name) +
          " · " +
          p.days[i] +
          "d</span>"
        : "",
    )
    .join("");
  return `<article class="projectTile"><div class="between"><h3>${e(p.name)}</h3>${pill(org().paused && p.active ? "Paused" : p.delegated ? "Scoping" : p.active ? "Active" : clash ? "Needs capacity" : "Planned", p.active && !org().paused ? "" : clash ? "wait" : "neutral")}</div><p>${e(p.goal)}</p><div class="teamChips">${teams}</div>
 <div class="tileFoot"><span>${icon("UserRound", 15)}${e(teamOwner(p.lead))} leads</span><div>${btn("planEdit:" + id, p.delegated ? "Plan delivery" : p.active ? "Edit plan" : "Schedule", "", "txt")}${btn("openBoard:" + id, "Board", "ArrowUpRight", "txt")}</div></div></article>`;
}
function capacityList() {
  const z = projectPlan();
  return (
    '<div class="capacityList">' +
    z.teams
      .map((t, i) => {
        const free = remainingDays(i);
        return `<button data-do="teamUse:${i}" class="capacityRow"><span class="between"><b>${e(t.name)}</b>${icon("ChevronRight", 15)}</span><span class="dayGauge" aria-hidden="true">${Array.from({ length: t.days }, (_, d) => '<i class="' + (d < t.days - free ? "taken" : "") + '"></i>').join("")}</span><span class="between"><small>${e(teamOwner(i))}</small><small>${free} of ${t.days} days free</small></span></button>`;
      })
      .join("") +
    "</div>"
  );
}
function teamDetails(id) {
  const z = projectPlan(),
    t = z.teams[id];
  const used = z.projects
    .map((p, j) =>
      p.days[id]
        ? row(
            e(p.name),
            daysText(p.days[id]) +
              (p.active ? " reserved" : " requested · planned"),
            btn("openBoard:" + j, "Board", "ArrowUpRight", "txt"),
          )
        : "",
    )
    .join("");
  modal(
    e(t.name),
    stack(
      member(teamOwner(id), "Accountable lead"),
      note(
        "This week",
        daysText(remainingDays(id)) +
          " available out of " +
          t.days +
          ". Planned work consumes no capacity.",
      ),
      "<div>" + (used || "<p>No projects assigned.</p>") + "</div>",
      actions(
        btn("planNew:" + id, "New project", "Plus"),
        link("team", "Org chart", "Network"),
      ),
    ),
  );
}
function newGroup(type) {
  const team = type === "team",
    z = projectPlan(),
    leads = [
      ["founder", "Sipke"],
      ["lead", tp().lead],
      ["a", org().person],
      ["b", "Eli"],
    ].filter(([key]) => !(org().own && ["a", "b"].includes(key)));
  modal(
    team ? "Create a team" : "Create a program",
    `<form id="groupMaker"><input name="kind" type="hidden" value="${type}"><p>${team ? "Give an existing lead a group of contributors. Only count time that is genuinely free." : "Group related projects around one outcome. A project can also stand on its own."}</p><label class="space">Name<input required name="title" maxlength="56" placeholder="${team ? "Example · Release engineering" : "Example · Summer release"}"></label>
 ${team ? "<label>Responsible lead" + select("teamLead", Object.fromEntries(leads.map(([k, n]) => [k, e(n)])), "lead") + '</label><label>Available delivery days this week<input name="days" type="number" step="1" min="1" max="10" value="3" required><small>Count the team’s combined availability. Naming a lead grants no additional budget or access.</small></label><label class="check"><input type="checkbox" required name="distinct"><span>These days are separate from existing team allocations in this example.</span></label>' : '<label>Shared outcome<textarea name="goal" maxlength="180" required></textarea></label>'}
 <div role="alert" class="planError"></div>${actions(submit(team ? "Create team" : "Create program"), btn("close", "Cancel", "", "txt"))}</form>`,
  );
}
function planFields(id = -1, lead = 0) {
  const z = projectPlan(),
    p = z.projects[id],
    skip = p?.active ? id : -1;
  const groups = Object.fromEntries(z.groups.map((g, i) => [i, e(g.name)])),
    teams = Object.fromEntries(
      z.teams.map((t, i) => [i, e(t.name) + " · " + e(teamOwner(i))]),
    );
  modal(
    p ? "Plan " + e(p.name) : "New project",
    `<form id="projectMaker">
 <input type="hidden" name="planId" value="${id}">
 <label>Project name<input required maxlength="80" name="title" value="${e(p?.name || "")}" placeholder="A short, recognizable name"></label>
 <label>What will this project deliver?<textarea required maxlength="500" name="goal" placeholder="Describe the outcome the team will own.">${e(p?.goal || "")}</textarea></label>
 <div class="flt space"><label>Program · Optional${select("program", { none: "Standalone project", ...groups }, p && p.group !== -1 ? String(p.group) : z.filter !== "all" && z.filter !== "none" && !p ? z.filter : "none")}</label>
 <label>Accountable team${id === 0 ? '<input type="hidden" name="leadTeam" value="0"><input readonly value="' + teams[0] + '"><small>The original lead owns the current commitment.</small>' : select("leadTeam", teams, String(p?.lead ?? lead))}</label></div>
 ${!p ? `<div id="planningAdvice" class="space"></div><details id="manualPlan"><summary>Set team allocations myself</summary>` : ""}
 <div class="allocation"><h3>This week’s plan</h3><p class="small">Give each contributing team delivery days. Zero keeps a team out of this project.</p>${z.teams.map((t, i) => `<label class="allocationLine"><span>${e(t.name)}<small>${remainingDays(i, skip)} days available</small></span><input aria-label="${e(t.name)} days" name="days${i}" type="number" step="1" required min="0" max="30" value="${p ? p.days[i] || 0 : i === lead ? 1 : 0}"></label>`).join("")}</div>
 <div id="capacityResult" aria-live="polite"></div>${p ? "" : "</details>"}<div role="alert" class="planError"></div>
 <div class="actions"><button type="submit" class="btn" id="startPlan" name="action" value="start">${!p ? "Delegate planning" : p.active ? "Save changes" : "Start project"}</button>${!p?.active ? '<button type="submit" name="action" value="plan" class="btn secondary">Keep as planned</button>' : ""}${btn("close", "Cancel", "", "txt")}</div>
 </form>`,
  );
  if (!p)
    $("#manualPlan").addEventListener("toggle", () => {
      const form = $("#projectMaker");
      if (!form || !$("#manualPlan")) return;
      const ix = +form.elements.leadTeam.value;
      for (const [i, t] of z.teams.entries()) {
        const field = form.elements["days" + i];
        field.disabled = !$("#manualPlan").open;
        if (!$("#manualPlan").open) field.value = Number(i === ix);
      }
      refreshPlan();
    });
  refreshPlan();
}
function projectInput() {
  const f = Object.fromEntries(new FormData($("#projectMaker"))),
    delegated = !!$("#projectMaker #manualPlan:not([open])");
  return {
    name: f.title.trim(),
    goal: f.goal.trim(),
    lead: +f.leadTeam,
    group: f.program === "none" ? -1 : +f.program,
    days: projectPlan().teams.map((t, i) =>
      delegated ? Number(i === +f.leadTeam) : Number(f["days" + i]),
    ),
    delegated,
  };
}
function refreshPlan() {
  const p = projectInput(),
    id = +$("#projectMaker [name=planId]").value,
    clash = planConflict(p, id);
  const status = org().paused
    ? "New work is paused."
    : !p.days[p.lead]
      ? "Reserve at least one day for the accountable team."
      : clash?.text;
  $("#startPlan").disabled = !!status;
  if (id < 0) {
    const who = e(teamOwner(p.lead)),
      team = e(projectPlan().teams[p.lead].name);
    $("#startPlan").textContent = p.delegated
      ? "Delegate planning"
      : "Start project";
    $("#planningAdvice").innerHTML = p.delegated
      ? note(
          "Let " + who + " plan the work",
          status
            ? e(status) + " Save the idea for later or choose another team."
            : "Reserve one day with " +
                team +
                " to scope the work and propose who else to involve. Delivery time and spending stay uncommitted.",
          status ? "amber" : "",
        )
      : "";
  }

  $("#capacityResult").innerHTML = status
    ? note(
        "Protect existing work",
        e(status) +
          " " +
          (clash && clash.free > 0 && !clash.missing
            ? btn(
                "fitDays:" + clash.i,
                "Use " + daysText(clash.free) + " instead",
                "",
                "txt",
              )
            : "Adjust the plan or leave it for a later week."),
        "amber",
      )
    : note(
        "Fits this week",
        e(teamOwner(p.lead)) +
          " is accountable. " +
          daysText(p.days.reduce((a, b) => a + b, 0)) +
          " across the selected teams. The organization’s spending limits still apply.",
      );
}
function projectCommit(f, button) {
  const z = projectPlan(),
    id = +f.planId,
    old = z.projects[id],
    p = projectInput(),
    start = button?.value === "start";
  if (!p.name || !p.goal) return;
  if (
    z.projects.some(
      (q, i) => i !== id && q.name.toLowerCase() === p.name.toLowerCase(),
    )
  )
    return ($(".planError").textContent =
      "Use a different project name in this organization.");
  if (!p.days[p.lead])
    return ($(".planError").textContent =
      "Give the accountable team at least one day in the plan.");
  if ((start || old?.active) && (org().paused || planConflict(p, id)))
    return refreshPlan();
  if (old?.delegated && !old.board) old.board = makeBoard(old);
  const primaryConflict =
    id === 0 &&
    s.current < 2 &&
    primaryRoom().cards.some((c) => {
      const i = { a: 2, b: 1 }[c.owner];
      return i !== undefined && old.days[i] && !p.days[i] && c.lane !== 3;
    });
  if (
    primaryConflict ||
    old?.board?.cards.some(
      (c) => !p.days[+c.owner.slice(1)] && c.owner.startsWith("t"),
    )
  )
    return ($(".planError").textContent =
      "Reassign cards owned by a departing team before changing the team list.");
  Object.assign(p, {
    active: start || !!old?.active,
    delegated: start && p.delegated,
  });
  if (old) {
    if (
      old.board?.filter?.startsWith("t") &&
      !p.days[+old.board.filter.slice(1)]
    )
      old.board.filter = "all";
    Object.assign(old, p);
  } else {
    p.board = makeBoard(p);
    z.projects.push(p);
  }
  if (id === 0) {
    org().goal = p.goal;
    if (s.current !== 0) org().project = p.name;
  }
  z.tab = "projects";
  z.filter = "all";
  event(
    (p.delegated
      ? "Delegated a first day of planning for "
      : p.active
        ? "Scheduled "
        : "Planned ") +
      p.name +
      " · " +
      teamOwner(p.lead) +
      " accountable.",
  );
  save();
  if (current === "projects")
    return redraw(
      p.delegated
        ? "One day reserved for planning"
        : p.active
          ? "Capacity reserved"
          : "Saved without reserving capacity",
    );
  if (old) return redraw("Project plan saved");
  showBoard(z.projects.length - 1);
}
function projectOverview() {
  const z = projectPlan(),
    o = org(),
    tabs = [
      ["projects", "Projects", "Layers"],
      ["teams", "Teams", "Users"],
      ["programs", "Programs", "FolderKanban"],
    ];
  const choice =
    z.tab === "teams" ? "team" : z.tab === "programs" ? "program" : "project";
  let main = "";
  if (z.tab === "projects") {
    const selected =
      z.filter === "all" ? null : z.filter === "none" ? -1 : +z.filter;
    main = [
      ...z.groups.map((g, i) => [i, g]),
      [-1, { name: "Standalone projects" }],
    ]
      .filter(([i]) => selected === null || i === selected)
      .map(([i, g]) => {
        const cards = z.projects.filter((p) => p.group === i);
        if (!cards.length && selected === null) return "";
        return `<section class="projectSection"><div class="groupTitle">${icon(i === -1 ? "Layers" : "FolderKanban", 17)}<b>${e(g.name)}</b><span>${cards.length}</span></div>${cards.map(projectTile).join("") || "<p>No projects in this group yet.</p>"}</section>`;
      })
      .join("");
  } else if (z.tab === "teams") {
    main = z.teams
      .map((team, i) =>
        panel(
          e(team.name),
          "<p>" +
            e(teamOwner(i)) +
            " leads · " +
            daysText(remainingDays(i)) +
            " free this week</p>" +
            z.projects
              .map((p, j) =>
                p.days[i]
                  ? row(
                      e(p.name),
                      (p.lead === i ? "Accountable" : "Contributing") +
                        " · " +
                        daysText(p.days[i]) +
                        (p.active ? " reserved" : " requested"),
                      btn("openBoard:" + j, "Board", "ArrowUpRight", "txt"),
                    )
                  : "",
              )
              .join("") +
            actions(
              btn(
                "planNew:" + i,
                "Start a project with this team",
                "Plus",
                "txt",
              ),
            ),
        ),
      )
      .join("");
  } else {
    main =
      z.groups
        .map((group, i) =>
          panel(
            e(group.name),
            "<p>" +
              e(group.goal) +
              "</p>" +
              z.projects
                .map((p, j) =>
                  p.group === i
                    ? row(
                        e(p.name),
                        e(teamOwner(p.lead)) +
                          " · " +
                          (p.delegated
                            ? "Scoping"
                            : p.active
                              ? "Active"
                              : "Planned"),
                        btn("openBoard:" + j, "Board", "ArrowUpRight", "txt"),
                      )
                    : "",
                )
                .join("") +
              actions(
                btn("showGroup:" + i, "View program", "ArrowRight", "txt"),
              ),
          ),
        )
        .join("") ||
      panel(
        "No programs yet",
        "<p>Group related projects only when they share an outcome.</p>",
      );
  }
  const delayed = z.projects.find((p) => !p.active && planConflict(p)),
    clash = delayed && planConflict(delayed);
  const caption =
    z.tab === "teams"
      ? "Teams can lead one project and contribute to another."
      : z.tab === "programs"
        ? "Use programs when several projects share an outcome."
        : "One accountable team per project. Invite other teams where they help.";
  return `<div class="teamHeader workHeader">${head(e(o.name), "Projects & teams")}<div class="flex">${s.current === 1 && choice === "project" ? link("iris", "Talk to Iris", "MessageCircle", "btn") : ""}${btn(choice === "project" ? "planNew:0" : "groupNew:" + choice, "New " + choice, "Plus", s.current === 1 && choice === "project" ? "btn secondary" : "btn")}</div></div><p>${caption}</p>
 <div class="workBar"><div class="toggleStrip">${tabs.map(([k, n, ic]) => tabChoice("planTab:" + k, n, ic, z.tab === k)).join("")}</div>${z.tab === "projects" && z.groups.length ? '<label class="programFilter"><span class="sr">Filter by program</span>' + select("groupFilter", { all: "All projects", none: "Standalone projects", ...Object.fromEntries(z.groups.map((g, i) => [i, e(g.name)])) }, z.filter) + "</label>" : ""}</div>
 <div class="planGrid"><div class="planPrimary">${main}</div><aside class="planSide">${panel("Team capacity", "<p>This week · Reserved and free days</p>" + capacityList() + actions(btn("groupNew:team", "New team", "Plus", "txt")))}
 ${delayed ? '<section class="planCallout"><div class="eyebrow">' + icon("Clock3", 15) + "Scheduling</div><h3>" + e(delayed.name) + "</h3><p>" + e(clash.text) + " Existing work is protected.</p>" + actions(btn("planEdit:" + z.projects.indexOf(delayed), "Review the plan", "ArrowRight", "txt")) + "</section>" : note("Within capacity", "All scheduled work fits this week. Planned projects do not reserve days.")}
 ${link("team", "People & agents", "Network")}${link("money", "Organization budget", "Wallet")}</aside></div>`;
}
function secondaryRoom() {
  const p = activeProject();
  return (p.board ??= makeBoard(p));
}
function makeBoard(p) {
  const contributors = p.days.flatMap((d, i) => (d && i !== p.lead ? [i] : []));
  return {
    view: "board",
    tracker: "off",
    linked: false,
    autoShare: false,
    nextIssue: 1,
    syncLog: [],
    filter: "all",
    cards: (
      p.seed || (p.delegated ? ["Scope " + p.name + " and propose a team"] : [])
    ).map((title, i) => ({
      title,
      owner: "t" + (i ? (contributors[0] ?? p.lead) : p.lead),
      id: i + 1,
      tag: p.delegated ? "Planning" : i ? "Review" : "Design",
      lane: p.active && i === 0 ? 1 : 0,
      accept: p.delegated
        ? "Identify the smallest useful result, the teams needed and a schedule that protects current promises."
        : p.goal,
      internal: !!p.delegated,
      proof: "",
    })),
  };
}
function projectLeads() {
  const z = projectPlan(),
    p = activeProject();
  return p.days.flatMap((days, i) =>
    days
      ? [
          {
            id: "t" + i,
            name: teamOwner(i),
            role: z.teams[i].name,
            human: z.teams[i].owner === "founder",
            vacant: teamOwner(i) === "Open role",
            desc:
              (i === p.lead ? "Accountable team" : "Supporting team") +
              " · " +
              daysText(days) +
              " this week",
          },
        ]
      : [],
  );
}
function projectControls() {
  const z = projectPlan(),
    a = activeProject();
  return (
    '<div class="projectControls">' +
    link("projects", "Projects & teams", "FolderKanban") +
    '<label><span class="sr">Switch project</span>' +
    select(
      "activeProject",
      Object.fromEntries(z.projects.map((p, i) => [i, e(p.name)])),
      String(z.active),
    ) +
    "</label>" +
    btn(
      "planEdit:" + z.active,
      a.delegated ? "Plan delivery" : a.active ? "Edit plan" : "Schedule",
      "PenLine",
      "txt",
    ) +
    "</div>"
  );
}
function projectDetails() {
  const p = activeProject();
  return (
    '<div class="pair">' +
    panel(
      "Project teams",
      projectLeads()
        .map((m) =>
          row(
            e(m.role),
            e(m.name) + " · " + m.desc,
            btn("teamUse:" + m.id.slice(1), "Capacity", "Users", "txt"),
          ),
        )
        .join(""),
    ) +
    panel(
      "Project agreement",
      "<p>New projects start privately with a separate board and no connected repository. Organization limits still apply. The plan reserves time only.</p>" +
        actions(link("projects", "Compare team schedules", "Clock3")),
    ) +
    "</div>"
  );
}
function showBoard(id) {
  const z = projectPlan();
  if (!z.projects[id]) return;
  z.active = id;
  save();
  go("work");
}
function planNavigation(k, v) {
  const z = projectPlan();
  switch (k) {
    case "openPlan":
      s.current = Number(v);
      projectPlan().tab = "projects";
      projectPlan().filter = "all";
      save();
      return go("projects");
    case "openOrgBoard": {
      const [orgIndex, i] = v.split("-").map(Number);
      s.current = orgIndex;
      return showBoard(i);
    }
    case "openBoard":
      return showBoard(Number(v));
    case "planTab":
      z.tab = v;
      z.filter = "all";
      save();
      return go("projects");
    case "showGroup":
      z.tab = "projects";
      z.filter = v;
      save();
      return go("projects");
    case "planEdit":
      return planFields(+v);
    case "planNew":
      return planFields(-1, +v);
    case "teamUse":
      return teamDetails(+v);
    case "groupNew":
      return newGroup(v);
    case "fitDays": {
      const field = $('#projectMaker [name="days' + v + '"]');
      field.value = remainingDays(
        +v,
        Number($("#projectMaker [name=planId]").value),
      );
      return refreshPlan();
    }
    default:
      return false;
  }
}
function createPlanningGroup(v) {
  const z = projectPlan(),
    isTeam = v.kind === "team",
    items = isTeam ? z.teams : z.groups;
  if (items.some((t) => t.name.toLowerCase() === v.title.trim().toLowerCase()))
    return ($(".planError").textContent = "That name is already in use.");
  items.push(
    isTeam
      ? { name: v.title.trim(), owner: v.teamLead, days: +v.days }
      : { name: v.title.trim(), goal: v.goal.trim() },
  );
  z.tab = isTeam ? "teams" : "programs";
  z.filter = "all";
  event("Created " + v.kind + " · " + v.title.trim() + ".");
  redraw(isTeam ? "Team added" : "Program created");
}
document.addEventListener("change", (ev) => {
  const el = ev.target;
  if (el.id === "groupFilter") {
    projectPlan().filter = el.value;
    redraw();
  }
  if (el.id === "activeProject") {
    projectPlan().active = +el.value;
    save();
    if (location.hash.slice(1) !== current) go(current);
    else redraw();
  }
});
document.addEventListener("input", (ev) => {
  if (!ev.target.closest("#projectMaker")) return;
  if (ev.target.id === "leadTeam" && $("#manualPlan:not([open])"))
    projectPlan().teams.forEach(
      (t, i) =>
        ($("#projectMaker").elements["days" + i].value = Number(
          i === +ev.target.value,
        )),
    );
  refreshPlan();
});
