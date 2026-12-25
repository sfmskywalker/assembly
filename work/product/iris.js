// The studio scene is an authored offline example. Its decisions affect the same
// project, capacity and board displayed elsewhere in the walkthrough.
const openingLine =
  "Iris, I keep picturing a little paper plane drifting over the rooftops of an old European city. I’d love to get lost there for a while. See what you can come up with.";
const irisTime = [0, 2700, 6100, 10000];
let irisTimer,
  irisReplay = 0;
const irisThread = () =>
  (org().iris ??= { draft: openingLine, turns: [], replies: [] });
const irisProject = () => projectPlan().projects[org().iris?.id];
const irisStep = (stamp) =>
  Math.max(
    0,
    irisTime.findLastIndex((ms) => Date.now() - stamp >= ms),
  );
const irisStage = (t) =>
  irisReplay
    ? irisStep(irisReplay)
    : t.finished
      ? 3
      : Math.min(2, irisStep(t.launched));
const irisCard = (p, key) => p.board?.cards.find((c) => c.studioStep === key);
function irisTask(p, key, owner, title, accept, lane = 0, proof = "") {
  const cards = p.board.cards;
  if (irisCard(p, key)) return;
  cards.push({
    id: Math.max(0, ...cards.map((c) => c.id)) + 1,
    studioStep: key,
    owner: "t" + owner,
    title,
    accept,
    lane,
    proof,
    tag:
      key === "look"
        ? "Art direction"
        : key === "wind"
          ? "Review"
          : key === "pitch"
            ? "Brief"
            : "Design",
    internal: true,
  });
}
function startIris(text) {
  const o = org(),
    t = irisThread(),
    z = projectPlan();
  if (t.launched) return;
  if (o.paused)
    return "Work is paused. I’ll hold your idea here. I haven’t booked anyone.";
  const id = z.projects.findIndex(
    (p) => p.name.toLowerCase() === "paper skies",
  );
  const prior = z.projects[id];
  if (prior && (id === 0 || prior.lead !== 0))
    return "Paper skies already has a different brief or lead. I’ve kept your idea here so we can resolve ownership before I change anything.";
  const design = teamOwner(2),
    test = teamOwner(1);
  const days = z.teams.map((team, i) => prior?.days[i] || 0);
  const free = remainingDays(1, id);
  days[0] = Math.max(1, days[0]);
  days[1] = Math.max(
    prior?.active ? days[1] : 0,
    Math.max(1, Math.min(2, free)),
  );
  days[2] = Math.max(1, days[2]);
  const clash = planConflict({ days }, id);
  if (clash)
    return (
      "I can’t fit a private study into this week yet. " +
      clash.text +
      " I’ve kept the idea here and left everyone’s commitments alone."
    );
  const p = prior || {
    name: "Paper skies",
    group: -1,
    lead: 0,
    days,
    goal: "Try one unhurried flight above the rooftops of an old European city.",
  };
  const existed = !!p.active,
    requested = prior?.days[1] || 0;
  p.days = days;
  p.active = true;
  p.delegated = false;
  p.board ??= makeBoard(p);
  if (!prior) z.projects.push(p);
  p.board.filter = "all";
  if (
    p.goal ===
    "Explore a separate paper plane game with a short rooftop playtest."
  )
    p.goal =
      "Glide over an old European city. Can the player feel a change of wind without an arrow or a tutorial?";
  Object.assign(t, {
    pitch: text,
    draft: "",
    id: z.projects.indexOf(p),
    design,
    test,
    free,
    days: days.slice(),
    requested,
    existed,
    prior: !!prior,
    launched: Date.now(),
    finished: false,
  });
  z.tab = "projects";
  z.filter = "all";
  irisTask(
    p,
    "pitch",
    0,
    "Set the direction for one flight",
    "Capture the founder’s intent and keep the first study private.",
    3,
    "Iris recorded the brief in the private studio conversation and checked this week’s commitments.",
  );
  irisTask(
    p,
    "look",
    2,
    "Sketch the first drop between two rooftops",
    "Make the lift of one wing easy to read. Show a clue to the wind in the street.",
    1,
  );
  irisTask(
    p,
    "wind",
    1,
    "Follow the wind without a marker",
    "Tell the designer where your eye goes first and which way the wind is blowing.",
  );
  event(
    "Iris · " +
      (existed ? "Picked up" : "Started") +
      " Paper skies. " +
      design +
      " owns the first study. " +
      test +
      " will review it directly. Existing bookings preserved.",
  );
}
function catchUpIris(force = false) {
  const t = org().iris;
  if (
    !t?.launched ||
    t.finished ||
    org().paused ||
    (!force && irisStep(t.launched) < 3)
  )
    return;
  const p = irisProject(),
    art = irisCard(p, "look"),
    review = irisCard(p, "wind");
  // A handoff or a manual status change takes priority over the sample.
  if (
    !p?.active ||
    !art ||
    !review ||
    art.lane !== 1 ||
    review.lane !== 0 ||
    art.owner !== "t2" ||
    review.owner !== "t1" ||
    !p.days[2] ||
    !p.days[1] ||
    teamOwner(2) !== t.design ||
    teamOwner(1) !== t.test ||
    p.lead !== 0
  ) {
    t.interrupted = true;
    return;
  }
  delete t.interrupted;
  Object.assign(art, {
    lane: 3,
    proof:
      "Iris reviewed the rooftop study. The wing clears the shaded street and the washing lifts in the breeze. Open the studio conversation to inspect it.",
  });
  Object.assign(review, {
    lane: 3,
    proof:
      t.test +
      " reported that the tower draws the eye before the washing. Sent directly to " +
      t.design +
      ". This was a still-image review.",
  });
  irisTask(
    p,
    "bend",
    2,
    "Try a turn away from the bell tower",
    "Let the sheet lift just before the plane banks. Check that the player can choose either street.",
    1,
  );
  t.finished = true;
  event(
    "Paper skies · " +
      t.test +
      " sent the visual review directly to " +
      t.design +
      ". First study saved. The next pass explores a turn away from the tower.",
  );
}
function irisSend(raw, explicit = false) {
  const t = irisThread(),
    q = raw.trim();
  if (!q || irisReplay) return;
  if (
    !t.launched &&
    t.held &&
    /^(go ahead|yes|start|try again|give it a go|let[’']s do it|please do)[.! ]*$/i.test(
      q,
    )
  )
    explicit = true;
  t.draft = "";
  if (!t.launched) {
    const example =
      /paper\s*(?:air)?(?:plane|aeroplane|glider)|paper skies|rooftop/i.test(q);
    const unsure =
      /\b(?:wait|hold off|keep it as an idea|pause|stop|just thinking|don['’]t|do not|not yet|nothing yet|no work|no action|no project|thinking aloud|just wondering|no commitments|only an idea|brainstorm|just an idea|for now just)\b/i.test(
        q,
      );
    const request =
      /\b(?:see what|try|make|build|start|take it|develop|come up with|let[’']s|put together|get to work|explore|run with|surprise me|go ahead|take this|work on|create|design|turn this|sketch|prototype|please)\b/i.test(
        q,
      );
    if (!explicit && (!example || unsure || !request)) {
      t.turns.push([
        q,
        example
          ? "I’ll keep that as a thought for now. I haven’t booked any time or changed the project."
          : "I’ve kept that thought here. This walkthrough follows the paper plane idea, so I haven’t created a different project.",
      ]);
      t.held = example ? q : "";
      t.blocked = false;
      save();
      return;
    }
    const pitch = explicit ? t.held : q;
    const reason = startIris(pitch);
    if (reason) {
      t.turns.push([
        explicit && q === pitch ? "Try to fit it in now." : q,
        reason,
      ]);
      t.held = pitch;
      t.blocked = true;
    } else {
      t.preflight = explicit
        ? q === pitch
          ? "Go ahead with a private study."
          : q
        : "";
      t.blocked = false;
      t.held = "";
    }
  } else {
    const p = irisProject(),
      text = q.toLowerCase();
    let reply, task;
    if (
      /\b(why|who|team|busy|capacity|how much|cost|available|days|budget)\b/.test(
        text,
      )
    ) {
      reply =
        "I’m producing it. " +
        t.design +
        " has the street and " +
        t.test +
        " has the independent check. I used time already available to the studio. I haven’t hired anyone or committed extra money.";
    } else if (
      /\b(publish|email|post|public|hire|spend|share it|send it)\b/.test(text)
    ) {
      reply =
        "I’ve kept this private. Sharing it or taking on a new cost would need a separate decision under our agreement.";
    } else if (
      /\b(stop|hold off|pause|wait|leave it|keep going|surprise me|no changes|carry on)\b/.test(
        text,
      )
    ) {
      reply = /\b(keep going|surprise me|no changes|carry on)\b/.test(text)
        ? "I’ll carry on with the turn and bring back the next pass."
        : "I’ve held that note here without sending a new assignment. The studio’s pause control is in Settings.";
    } else if (
      !t.finished ||
      org().paused ||
      !p.days[2] ||
      teamOwner(2) !== t.design
    ) {
      reply =
        "I’ve kept your direction here for the next review. I haven’t moved any assignments.";
    } else if (
      /\b(letter|note inside|message inside)\b/.test(text) &&
      !/\b(no|without|don['’]t)\b/.test(text)
    ) {
      reply =
        "What if you catch a glimpse of handwriting only when the wing bends? I’ll ask " +
        t.design +
        " to try that. I’ll leave who wrote it up to you.";
      task = [
        "Let a fold reveal a line of handwriting",
        "Show a hint of ink as the wing bends. Leave the writer and recipient open.",
      ];
    } else if (
      /\b(drift|no destination|wander|explore|lost|no goal|no finish|no target)\b/.test(
        text,
      )
    ) {
      reply =
        "Then the tower can just be a place you pass. I’ve asked " +
        t.design +
        " to let the street open into two equally inviting turns. No finish line.";
      task = [
        "Let the plane wander without a destination",
        "Both turns should invite exploration. Keep the tower in the scenery and leave out any finish line.",
      ];
    } else {
      reply =
        "I’ve kept your words with the brief. I’ll use them when I review the next pass with " +
        t.design +
        ".";
      task = ["Review the next pass against Sipke’s direction", q];
    }
    if (task && !t.replies.some((r) => r[0] === q && r[2])) {
      irisTask(p, "direction" + t.replies.length, 2, task[0], task[1]);
      event(
        "Paper skies · Iris added private creative direction for " +
          t.design +
          " to the board.",
      );
    }
    t.replies.push([q, reply, !!task]);
  }
  save();
}
const irisMark = () =>
  `<span class="irisMark" aria-hidden="true"><svg width="35" height="35" viewBox="0 0 42 42">${[0, 60, 120, 180, 240, 300].map((a) => '<path transform="rotate(' + a + ' 21 21)" d="M21 21 C13 14 17 6 21 3 C25 6 29 14 21 21" fill="currentColor"/>').join("")}<circle cx="21" cy="21" r="3" fill="#ffcd83"/></svg></span>`;
const irisImg = () =>
  `<img width="1672" height="941" src="${img.flight}" alt="A folded paper plane glides beside sunlit laundry above a narrow street, with a bell tower on the horizon.">`;
const irisReturn = () =>
  `<a class="irisReturn" href="#iris">${org().iris.finished ? irisImg() : irisMark()}<span><b>${e(irisProject().name)} · ${org().iris.finished ? "First study ready" : "Studio conversation"}</b><small>Return to your conversation with Iris</small></span>${icon("ChevronRight", 16)}</a>`;
const irisPhoto = (name, i) =>
  `<span class="studioDot sd${i}">${e(name.charAt(0))}</span>`;
const irisMessage = (msg, mine = false, extra = "") =>
  `<div class="turn ${mine ? "fromMe" : "fromIris"}">${mine ? "" : irisMark()}<div><div class="byLine">${mine ? "You" : "Iris"}</div><div class="speech">${e(msg)}</div>${extra}</div></div>`;
const irisQuick = (k, txt) => btn("iris:" + k, txt, "", "quickReply");
const irisStudy = () =>
  `<button class="flightStudy" data-do="iris:art" aria-label="Enlarge the first rooftop study">${irisImg()}<span>${icon("Maximize2", 15)}</span></button>`;
function irisTeam(t) {
  const z = projectPlan(),
    p = t.launched && irisProject();
  const people = [0, 2, 1]
    .map((i, j) => {
      const name = teamOwner(i);
      const desc = p
        ? ["Production", "World design", "Playtesting"][j]
        : ["AI producer", "Level designer", "Playtester"][j];
      const time = p ? p.days[i] || 0 : remainingDays(i);
      return `<div class="studioRole">${irisPhoto(name, i)}<div><b>${e(name)}</b><small>${desc}</small></div><span>${time}d${p ? "" : " free"}</span></div>`;
    })
    .join("");
  const booked = z.projects
    .filter((a) => a.active && a !== p && a.days[1])
    .map((a) => a.name);
  return `<aside class="irisSide">
 <section>${p ? `<div class="eyebrow">${icon("FolderKanban", 15)} Private project</div><h2>${e(p.name)}</h2><p>${e(p.goal)}</p>${btn("openBoard:" + t.id, "Open board", "ArrowUpRight", "btn secondary")}` : `<div class="eyebrow">${icon("Users", 15)} Aegean Studio</div><h2>In the studio</h2><p>Available this week, after current commitments.</p>`}
 <div class="studioRoles">${people}</div>
 ${p ? "<small>Team days reserved this week</small>" : ""}</section>
 <div class="irisBoundary"><b>${icon("ShieldCheck", 17)} ${p ? "Within the agreement" : "What Iris can do"}</b><p>${p ? "Private study with the current team. No new spend or outside contact." : "Iris can put a team on a private study using time the studio already has."}</p>
 ${p && booked.length ? "<p>" + e(booked.join(" and ")) + " keep their time.</p>" : ""}
 ${p ? link("projects", "Projects & teams", "ArrowRight") : link("rules", "Studio agreement", "ArrowRight")}</div></aside>`;
}
function irisStudioNotes(t) {
  const n = e(t.design),
    b = e(t.test);
  return `<details class="crewThread"><summary>${icon("MessagesSquare", 16)} Team conversation <span>3 messages</span>${icon("ChevronDown", 15)}</summary>
 <div><p><b>${n} → ${b}</b>I’ve put the plane in shadow and caught the sun on the left wing. Where does your eye go next?</p>
 <p><b>${b} → ${n}</b>Straight to the bell tower. I missed the washing until I looked again. I thought I was supposed to fly there.</p>
 <p><b>${n} → ${b}</b>I’ll turn the plane just as the sheet lifts. Let’s see whether you follow the wind instead.</p></div></details>`;
}
function irisConversation(t, step) {
  let out = t.turns
    .map(([q, r]) => irisMessage(q, true) + irisMessage(r))
    .join("");
  if (!t.launched) return out;
  const name = t.design,
    who = t.test,
    explain = t.existed
      ? "We’ve already got a Paper skies board, so I kept the work there."
      : t.prior
        ? "I’ve turned the Paper skies idea in our notebook into a private project."
        : "I’ve started a private project. I’m calling it Paper skies for now.";
  const available =
    t.requested > t.days[1]
      ? who +
        " has " +
        daysText(t.days[1]) +
        " free. The full test needs " +
        daysText(t.requested) +
        ", so I’m starting with one alley and one gust."
      : "I’ve kept the first pass to one alley and one gust. The other games keep their time.";
  out += irisMessage(t.preflight || t.pitch, true);
  out += irisMessage(
    "I can see the moment you let go. The plane drops below the roof and, for half a second, you think you’ve lost it. Then one wing lifts.",
  );
  if (step >= 1) out += irisMessage(explain + " " + available);
  if (step >= 2)
    out += irisMessage(
      name +
        " is sketching the street. I’ve asked " +
        who +
        " to look at it cold and tell " +
        name +
        " which way the wind is blowing. If we need an arrow, we’ve missed something.",
      false,
      `<div class="boardReceipt">${icon("CircleCheck", 17)}<span>Team assigned · Work started</span>${btn("openBoard:" + t.id, "Board", "ArrowUpRight", "txt")}</div>`,
    );
  if (step >= 3) {
    out += '<div class="irisDate">Later that afternoon</div>';
    out += irisMessage(
      "Here’s " +
        name +
        "’s first study. Look at the washing on the right. That’s the wind you’re about to catch.",
      false,
      irisStudy() +
        `<div class="studyCaption">01 &nbsp; / &nbsp; Catching the breeze &nbsp; · &nbsp; Concept art</div>`,
    );
    out += irisMessage(
      who +
        " went straight for the bell tower. It looks like a finish line. I’d like to let you drift past it and find your own way, so " +
        name +
        " is trying that turn now.",
      false,
      irisStudioNotes(t),
    );
    if (!irisReplay)
      out += t.replies
        .map(
          ([q, r, card]) =>
            irisMessage(q, true) +
            irisMessage(
              r,
              false,
              card
                ? '<div class="boardReceipt">' +
                    icon("Check", 16) +
                    "Added to the private board" +
                    btn("openBoard:" + t.id, "View", "ArrowUpRight", "txt") +
                    "</div>"
                : "",
            ),
        )
        .join("");
  }
  return out;
}
const irisReplies = {
  drift: "No destination. Just let me drift.",
  letter: "What if the plane carries a letter?",
  team: "Why this team?",
};
function irisInput(t, step) {
  if (irisReplay || (t.launched && step < 3)) {
    if (!irisReplay && (t.interrupted || org().paused))
      return (
        '<div class="irisStop">' +
        (org().paused
          ? "The studio is paused. Your brief and the team’s work are saved."
          : "The board or team has changed. I’ve kept the current assignments and stopped the sample review.") +
        " " +
        btn("openBoard:" + t.id, "Check board", "ArrowUpRight", "txt") +
        "</div>"
      );
    return `<div class="timeBar"><span><i></i>${irisReplay ? "Replaying conversation" : "The studio is working"}</span>${btn("iris:later", irisReplay ? "End replay" : "Jump to first study", "FastForward", "txt")}</div>`;
  }
  const shortcuts = t.launched
    ? Object.entries(irisReplies)
        .filter(([k, v]) => !t.replies.some((r) => r[0] === v))
        .map(([k, v]) => irisQuick(k, v))
        .join("")
    : t.turns.length
      ? t.held
        ? btn(
            "iris:begin",
            t.blocked ? "Check availability again" : "Start a private study",
            "ArrowRight",
            "quickReply",
          ) + irisQuick("resetDraft", "Use the example")
        : irisQuick("resetDraft", "Try the paper plane idea")
      : "";
  return `<div class="irisCompose">
 ${shortcuts ? '<div class="irisShortcuts">' + shortcuts + "</div>" : ""}
 <div class="writeBox">
 <textarea rows="${t.launched || t.turns.length ? 2 : 4}" id="irisText" aria-label="Message to Iris" maxlength="850" placeholder="${t.launched ? "Add a thought for Iris…" : "Tell Iris about your idea…"}">${e(t.draft)}</textarea>
 <div><small>${icon("LockKeyhole", 14)} Private</small>${btn("iris:send", t.launched ? "Send" : "Send to Iris", "Send")}</div>
 </div>
 <small class="irisHelp">${t.launched ? "Simulated replies · Your notes stay in this browser." : "Editable example · This preview follows the paper plane idea."}</small>
 </div>`;
}
function irisPage() {
  const t = irisThread(),
    step = t.launched ? irisStage(t) : 0,
    empty = !t.launched && !t.turns.length;
  return `<div class="irisShell ${empty ? "irisEmpty" : ""}">
 <header class="irisTitle"><div>${irisMark()}<div><h1>Talk to Iris</h1><p>AI producer · ${e(org().name)}</p></div></div>
 ${t.finished && !irisReplay ? btn("iris:replay", "Replay", "RotateCcw", "txt") : link("projects", "Projects & teams", "FolderKanban", "txt")}</header>
 <div class="irisLayout"><div class="irisRoom">
 ${
   empty
     ? `<div class="irisHello">
 <svg class="fold" aria-hidden="true" viewBox="0 0 310 120" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M5 92C57 125 161 61 107 52C64 46 95 138 185 63" stroke="#90aca0" stroke-dasharray="4 6" stroke-width="1.8"/><g stroke="#155b50" stroke-width="1.8"><path d="M157 39L270 9L219 88L199 61Z" fill="#fffdf3"/><path d="M199 61L270 9L187 55L190 83Z" fill="#a5cebd"/><path d="M190 83L205 69L199 61Z" fill="#256858"/><path d="M270 9L157 39L187 55Z" fill="#ffdc96"/><path d="M158 76l15-11m-2 17 6-5" stroke="#95b5a5"/></g></svg>
 <h2>What’s on your mind, Sipke?</h2>
 <p>Give me the part you can already picture.<br>I can take it from there.</p>
 </div>`
     : `<div class="irisTranscript" role="log" tabindex="0" aria-label="Private conversation with Iris">
 <div class="irisDate">This morning</div>${irisConversation(t, step)}</div>`
 }
 ${irisInput(t, step)}
 </div>${irisTeam(t)}</div></div>`;
}
function irisRedraw(follow = true) {
  if (current !== "iris") return;
  const y = window.scrollY,
    log = $(".irisTranscript"),
    top = log?.scrollTop || 0;
  const update = $(".irisShell");
  if (!update) return;
  update.outerHTML = irisPage();
  mountIris(follow, top);
  window.scrollTo(0, y);
}
// Let the sample team finish while the founder is on the board. Never
// replace a live editing dialog, a paused studio or another organization.
function watchIrisBoard() {
  const t = org().iris;
  if (
    !t?.launched ||
    t.finished ||
    t.interrupted ||
    org().paused ||
    !["brief", "work"].includes(current)
  )
    return;
  const complete = () => {
    if (
      current === "iris" ||
      s.current !== 1 ||
      org().iris !== t ||
      t.finished ||
      org().paused
    )
      return;
    if ($("#modal").open || document.querySelector(".task.dragging")) {
      irisTimer = setTimeout(complete, 600);
      return;
    }
    catchUpIris();
    save();
    if (!t.finished) return;
    if (current === "work" && projectPlan().active === t.id) {
      const holder = document.createElement("div");
      holder.innerHTML = work();
      for (const name of [".board", ".boardFoot", ".irisReturn"]) {
        const el = $(name),
          replacement = holder.querySelector(name);
        if (el && replacement) el.replaceWith(replacement);
      }
    } else if (current === "brief" && $(".irisReturn"))
      $(".irisReturn").outerHTML = irisReturn();
  };
  irisTimer = setTimeout(
    complete,
    Math.max(30, t.launched + irisTime[3] + 30 - Date.now()),
  );
}
function mountIris(follow = true, top = 0) {
  clearTimeout(irisTimer);
  const t = irisThread(),
    log = $(".irisTranscript"),
    field = $("#irisText");
  if (log) {
    log.scrollTop = follow ? log.scrollHeight : top;
    const study = log.querySelector(".flightStudy");
    if (follow && study && t.replies.length === 0) {
      const hidden =
        log.getBoundingClientRect().top +
        12 -
        study.getBoundingClientRect().top;
      if (hidden > 0) log.scrollTop -= hidden;
    }
  }
  if (field) {
    const button = $('[data-do="iris:send"]');
    button.disabled = !field.value.trim();
    field.oninput = () => {
      t.draft = field.value;
      button.disabled = !field.value.trim();
      save();
    };
    field.onkeydown = (ev) => {
      if (ev.key === "Enter" && !ev.shiftKey && !ev.isComposing) {
        ev.preventDefault();
        button.click();
      }
    };
  }
  if (
    irisReplay ||
    (t.launched && !t.finished && !org().paused && !t.interrupted)
  ) {
    const stamp = irisReplay || t.launched,
      step = irisStep(stamp);
    irisTimer = setTimeout(
      () => {
        if (s.current !== 1 || current !== "iris" || t !== org().iris) return;
        const near =
          !log || log.scrollHeight - log.scrollTop - log.clientHeight < 70;
        if (irisReplay) {
          if (irisStep(stamp) >= 3) irisReplay = 0;
        } else catchUpIris();
        irisRedraw(near);
      },
      Math.max(30, (irisTime[step + 1] || 0) + stamp - Date.now() + 20),
    );
  }
}
function irisAction(action) {
  if (s.current !== 1 || current !== "iris") return;
  const t = irisThread();
  if (action === "art") {
    if (!t.finished) return;
    return modal(
      "Paper skies",
      irisImg() +
        '<p class="space">Catching the breeze · Private concept study</p>',
    );
  }
  if (action === "replay" && t.finished) irisReplay = Date.now();
  else if (action === "later") {
    if (irisReplay) irisReplay = 0;
    else catchUpIris(true);
  } else if (action === "resetDraft") {
    t.draft = openingLine;
    save();
  } else if (action === "begin" && t.held) irisSend(t.held, true);
  else if (action === "send" || Object.hasOwn(irisReplies, action)) {
    const q = irisReplies[action] || $("#irisText")?.value;
    if (!q?.trim()) return;
    irisSend(q);
  }
  irisRedraw();
  if (action === "resetDraft") $("#irisText")?.focus();
}
