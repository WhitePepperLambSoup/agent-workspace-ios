// The store screenshots' walk: real tasks in the app, one picture after each. Runs in the page
// (App/Web/SmokeWalk.swift, --store-walk, Debug builds; store_shots.sh fills in the language and prompts).
// Each step: run() once, then ready() every second until it is true (at most `limit` seconds), then
// the picture `name` unless it starts with "-".
(function () {
  const LANGUAGE = "__LANGUAGE__";
  const PROMPTS = __PROMPTS__;
  const $ = (id) => document.getElementById(id);
  const shell = () => $("appShell");
  const waiting = () => shell().dataset.waiting === "true" && !$("btnApproveAction").disabled;
  const replies = () => [...document.querySelectorAll("#timelineList .message-card.assistant")].filter((card) => card.innerText.trim());
  const chinese = LANGUAGE === "zh-Hans";
  let idle = 0;
  let asking = false;

  function closeSheets() {
    $("btnSetupClose")?.click();
    window.AgentMobileUi.closeMenu();
  }

  function send(prompt) {
    const box = $("promptInput");
    box.value = prompt;
    box.dispatchEvent(new Event("input", { bubbles: true }));
    $("btnSend").click();
    box.blur();
    idle = 0;
  }

  // A new conversation is ready once its list is empty and the message box can be used.
  async function ask(prompt) {
    asking = true;
    closeSheets();
    if (replies().length) {
      $("btnNewSession").click();
      for (let i = 0; i < 60 && (replies().length || $("btnNewSession").disabled); i += 1) await pause(500);
    }
    for (let i = 0; i < 60; i += 1) {
      await pause(500);
      send(prompt);
      await pause(1500);
      if (shell().dataset.busy === "true" || document.querySelector("#timelineList .message-card.user")) { asking = false; return; }
    }
  }

  const pause = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

  // True once the task has ended; allows what the task asks for on the way.
  function finished() {
    if (asking) return false; // the conversation before this one is still shown
    if (waiting()) { $("btnApproveAction").click(); idle = 0; return false; }
    if (shell().dataset.busy === "true" || !replies().length) { idle = 0; return false; }
    idle += 1;
    return idle >= 3;
  }

  function scrollReply(selector, offset) {
    const list = $("timelineContainer");
    const cards = replies();
    const target = (selector && [...document.querySelectorAll(`#timelineList ${selector}`)].pop()) || cards[cards.length - 1];
    list.scrollTop += target.getBoundingClientRect().top - list.getBoundingClientRect().top - offset;
  }

  function openPage(button) {
    window.AgentMobileUi.openMenu();
    window.AgentMobileUi.setSettingsPage("home");
    $(button).click();
  }

  async function addSchedules() {
    const session = window.AgentMobileUi.context().sessionId;
    const next = (days, hour, minute) => {
      const due = new Date();
      due.setDate(due.getDate() + days);
      due.setHours(hour, minute, 0, 0);
      return due.toISOString();
    };
    const items = chinese
      ? [["晨间安排", "把今天的日程和提醒事项整理成一份清单。", next(1, 8, 0), 86400],
         ["每周销售小结", PROMPTS.analysis, next(3, 18, 0), 604800]]
      : [["Morning plan", "Put today's events and reminders together into one list.", next(1, 8, 0), 86400],
         ["Weekly sales summary", PROMPTS.analysis, next(3, 18, 0), 604800]];
    for (const [title, prompt, due, repeat] of items) {
      await window.AgentMobileUi.apiJson("/mobile/schedules", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ session_id: session, title, prompt, due_at: due, repeat_seconds: repeat }),
      });
    }
    openPage("btnSchedulesPage");
  }

  const steps = [
    // Ten seconds more: in the studio behind the glass, the agent walks to the sandbox's door to wait.
    { name: "2-approval", limit: 240, run: () => ask(PROMPTS.analysis), ready: () => waiting() && (idle += 1) > 10 },
    { name: "1-analysis", limit: 900, run: () => $("btnApproveAction").click(), ready: finished, then: () => scrollReply(".message-body img", 380) },
    { name: "3-minutes", limit: 600, run: () => ask(PROMPTS.minutes), ready: finished, then: () => scrollReply("", 12) },
    { name: "4-papers", limit: 900, run: () => ask(PROMPTS.papers), ready: finished, then: () => scrollReply("table", 200) },
    // The engine's first start takes most of a minute in the Simulator; the page says so until then.
    { name: "5-models", limit: 180, run: () => openPage("btnLocalModelsPage"), ready: () => $("localModelList").children.length > 2 && !$("localModelControlStatus").textContent },
    { name: "6-schedules", limit: 60, run: addSchedules, ready: () => $("schedulesList").children.length > 1 },
  ];

  let problem = "";
  const note = (error) => { problem = String((error && error.stack) || error); };
  window.AwStoreWalk = {
    names: steps.map((step) => step.name),
    limit: (index) => steps[index].limit,
    run(index) { Promise.resolve().then(() => steps[index].run()).catch(note); return true; },
    ready(index) { try { return !!steps[index].ready(); } catch (error) { note(error); return false; } },
    then(index) { try { steps[index].then?.(); } catch (error) { note(error); } return true; },
    state: () => JSON.stringify({ problem, busy: shell().dataset.busy, waiting: shell().dataset.waiting, replies: replies().length,
      tail: replies().slice(-1).map((card) => card.innerText.slice(-200)) }),
  };
  return JSON.stringify(window.AwStoreWalk.names);
})()
