
  // ---- 排队，稍后运行: a message that starts once the phone is charging, on Wi‑Fi, idle, or after a time ----
  // A long press on Send (or its context menu) offers it; a small sheet picks what the task waits for.
  // Queued tasks start one at a time in the order queued (mobile_task_queue.py). The task page lists
  // the waiting ones (start now, move, remove) and, when the last of a run has ended, one summary
  // built from the tasks' own results.

  let queuedSend = null; // the conditions chosen for the next send, taken once by sendPrompt
  let sendPressTimer = 0;
  let sendPressed = false; // a long press opened the menu: the click that follows sends nothing
  let taskQueue = null; // the last GET /mobile/queue
  let taskQueueBusy = false;

  const queueReasonLabels = { charging: t("充电"), unmetered: t("Wi‑Fi"), idle: t("空闲"), online: t("网络"), turn: t("前面的任务") };

  function takeQueuedSend() {
    const conditions = queuedSend;
    queuedSend = null;
    return conditions;
  }

  function sendLongPressed() {
    const pressed = sendPressed;
    sendPressed = false;
    return pressed;
  }

  function queueTimeText(value) {
    const time = new Date(value);
    return Number.isFinite(time.getTime())
      ? time.toLocaleString(locale, { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }) : "";
  }

  // "等待：充电、Wi‑Fi": what a queued task still waits for (or, before the engine says, all it waits for).
  function queueWaitText(task) {
    const missing = Array.isArray(task?.waitingFor) ? task.waitingFor : [];
    const conditions = task?.waitConditions || {};
    const reasons = missing.length ? missing : Object.keys(conditions).filter((key) => conditions[key]);
    const parts = reasons.map((key) => (key === "after" ? t("{0} 之后", queueTimeText(conditions.after)) : queueReasonLabels[key] || key));
    return parts.length ? t("等待：{0}", parts.join(t("、"))) : t("任务排队中");
  }

  function queueSummaryHeading(summary) {
    const parts = [t("{0} 个完成", summary.done || 0)];
    if (summary.failed) parts.push(t("{0} 个失败", summary.failed));
    if (summary.stopped) parts.push(t("{0} 个已停止", summary.stopped));
    return t("队列完成：{0}", parts.join(t("，")));
  }

  // ---- the send menu ----
  function sendMenuAllowed() {
    return !activeTask && !elements.btnSend.disabled && !elements.btnSend.hidden && !!currentSessionId && !disposed;
  }

  function openSendMenu() {
    if (!sendMenuAllowed()) return false;
    const menu = $("sendMenu");
    if (layerOpen(menu)) return true;
    haptic();
    showLayer(menu, (motion) => {
      motion.play(menu, [{ opacity: 0, transform: "translateY(10px) scale(.88)" }, { opacity: 1, transform: "none" }], { spring: "bouncy" });
    });
    $("btnQueueSend").focus();
    return true;
  }

  function closeSendMenu() {
    const menu = $("sendMenu");
    if (!layerOpen(menu)) return false;
    hideLayer(menu, (motion) => [motion.play(menu, [{ opacity: 1, transform: "none" }, { opacity: 0, transform: "translateY(6px) scale(.94)" }],
      { duration: 140, easing: "cubic-bezier(.4, 0, 1, 1)", fill: "forwards" })]);
    return true;
  }

  function cancelSendPress() {
    clearTimeout(sendPressTimer);
    sendPressTimer = 0;
  }

  elements.btnSend.addEventListener("pointerdown", (event) => {
    sendPressed = false; // a press released elsewhere sent no click to take it
    if (event.button !== 0 || !sendMenuAllowed()) return;
    cancelSendPress();
    sendPressTimer = setTimeout(() => {
      sendPressTimer = 0;
      if (openSendMenu()) sendPressed = true;
    }, 500);
  });
  for (const type of ["pointerup", "pointerleave", "pointercancel"]) elements.btnSend.addEventListener(type, cancelSendPress);
  elements.btnSend.addEventListener("contextmenu", (event) => {
    event.preventDefault();
    cancelSendPress();
    openSendMenu();
  });
  document.addEventListener("click", (event) => {
    if (!$("sendMenu").hidden && !event.target.closest("#sendMenu, #btnSend")) closeSendMenu();
  });
  $("btnQueueSend").addEventListener("click", () => { closeSendMenu(); void openQueueSheet(); });

  // ---- the sheet: what the task waits for ----
  function queueDefaultTime(now = new Date()) {
    const due = new Date(now.getTime() + 60 * 60000);
    due.setMinutes(Math.ceil(due.getMinutes() / 5) * 5, 0, 0);
    const pad = (value) => String(value).padStart(2, "0");
    return `${due.getFullYear()}-${pad(due.getMonth() + 1)}-${pad(due.getDate())}T${pad(due.getHours())}:${pad(due.getMinutes())}`;
  }

  async function openQueueSheet() {
    if (disposed || activeTask || !historyReady || !currentSessionId) return;
    if (pendingRewind) { notice(t("改过的消息会立即发送，不能排队")); return; }
    const layer = document.createElement("div");
    layer.className = "action-sheet repeat-sheet queue-sheet";
    layer.setAttribute("role", "dialog");
    layer.setAttribute("aria-modal", "true");
    const panel = document.createElement("form");
    panel.className = "action-sheet-panel repeat-panel queue-panel";
    const heading = document.createElement("strong");
    heading.textContent = t("稍后运行");
    const hint = document.createElement("small");
    hint.textContent = t("所选条件都满足时开始。排队的任务按顺序一个一个运行，全部结束后通知一次结果。");
    const boxes = {};
    const row = (key, text) => {
      const label = document.createElement("label");
      label.className = "queue-condition";
      const box = document.createElement("input");
      box.type = "checkbox";
      box.dataset.queueCondition = key;
      boxes[key] = box;
      label.append(box, text);
      return label;
    };
    const rows = { charging: row("charging", t("充电时")), unmetered: row("unmetered", t("连上 Wi‑Fi 时")),
      idle: row("idle", t("空闲时（息屏且充电）")), after: row("after", t("某个时间之后")) };
    const time = document.createElement("input");
    time.type = "datetime-local";
    time.className = "queue-after";
    time.value = queueDefaultTime();
    time.hidden = true;
    time.setAttribute("aria-label", t("开始时间"));
    boxes.after.addEventListener("change", () => { time.hidden = !boxes.after.checked; if (!time.hidden) time.focus(); });
    const iosNote = document.createElement("p");
    iosNote.className = "setting-hint";
    iosNote.textContent = t("iOS 上要等应用在运行或系统给后台时间时才会开始");
    iosNote.hidden = true;
    const status = document.createElement("p");
    status.className = "page-status";
    status.setAttribute("role", "status");
    const actions = document.createElement("div");
    actions.className = "compare-actions";
    const cancel = document.createElement("button");
    cancel.type = "button";
    cancel.className = "button-secondary";
    cancel.textContent = t("取消");
    const queue = document.createElement("button");
    queue.type = "submit";
    queue.className = "button-primary";
    queue.textContent = t("排队");
    queue.disabled = true;
    actions.append(cancel, queue);
    panel.append(heading, hint, rows.charging, rows.unmetered, rows.idle, rows.after, time, iosNote, status, actions);
    layer.append(panel);
    document.body.append(layer);
    const shut = () => layer.remove();
    cancel.addEventListener("click", shut);
    layer.addEventListener("click", (event) => { if (event.target === layer) shut(); });
    panel.addEventListener("submit", (event) => {
      event.preventDefault();
      const conditions = {};
      for (const key of ["charging", "unmetered", "idle"]) if (boxes[key].checked && !rows[key].hidden) conditions[key] = true;
      if (boxes.after.checked) {
        const due = new Date(time.value);
        if (!time.value || !Number.isFinite(due.getTime())) { status.textContent = t("请选择开始时间"); return; }
        conditions.after = due.toISOString();
      }
      if (!Object.keys(conditions).length) { status.textContent = t("请至少选择一个条件"); return; }
      shut();
      queuedSend = conditions;
      void sendPrompt();
    });
    // What this phone can wait for: the engine says (iOS cannot tell when it is idle).
    try {
      const data = await apiJson("/mobile/queue");
      if (!layer.isConnected) return;
      const available = new Set(Array.isArray(data.conditions) ? data.conditions : []);
      for (const [key, label] of Object.entries(rows)) label.hidden = !available.has(key);
      iosNote.hidden = !data.suspends;
      queue.disabled = false;
      boxes.charging.focus();
    } catch (error) {
      if (!layer.isConnected) return;
      status.textContent = t("无法读取队列：{0}", localizeError(error.message));
    }
  }

  // ---- the task page: what waits, and how the last runs ended ----
  async function loadTaskQueue(generation = taskCenterGeneration) {
    try {
      const data = await apiJson("/mobile/queue");
      if (disposed || generation !== taskCenterGeneration || settingsPage !== "tasks") return;
      taskQueue = data;
    } catch {
      if (disposed || generation !== taskCenterGeneration) return;
      taskQueue = null; // an engine without a queue
    }
    renderTaskQueue();
  }

  async function openQueuedConversation(sessionId) {
    if (!sessionId) return;
    if (sessionId === currentSessionId && !isLoadingSession && historyReady) {
      await refreshCurrentSessionTask();
      closeMenu();
    } else if (await switchSession(sessionId)) closeMenu();
  }

  function renderTaskQueue() {
    const waiting = Array.isArray(taskQueue?.waiting) ? taskQueue.waiting : [];
    const summaries = Array.isArray(taskQueue?.summaries) ? taskQueue.summaries : [];
    $("taskQueueSection").hidden = !waiting.length && !summaries.length;
    $("taskQueueNote").hidden = !taskQueue?.suspends || !waiting.length;
    const list = $("taskQueueList");
    list.replaceChildren();
    waiting.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "task-center-row";
      row.dataset.queueTask = item.task_id;
      const title = document.createElement("strong");
      title.textContent = item.prompt_preview || item.task_id;
      const meta = document.createElement("div");
      meta.className = "task-center-meta";
      const reason = document.createElement("span");
      reason.textContent = item.starting ? t("即将开始") : queueWaitText({ waitingFor: item.missing, waitConditions: item.conditions });
      const model = document.createElement("span");
      model.textContent = item.model || "";
      meta.append(reason, model);
      const actions = document.createElement("div");
      actions.className = "task-center-actions";
      const start = document.createElement("button");
      start.type = "button";
      start.className = "text-action";
      start.textContent = t("立即开始");
      start.dataset.queueStart = item.task_id;
      start.disabled = taskQueueBusy || !!item.starting;
      start.addEventListener("click", () => changeQueue("start", { task_id: item.task_id }));
      const up = actionButton("arrow-up", t("上移"), "data-queue-up", item.task_id);
      up.disabled = taskQueueBusy || index === 0;
      up.addEventListener("click", () => changeQueue("move", { task_id: item.task_id, direction: "up" }));
      const down = actionButton("arrow-down", t("下移"), "data-queue-down", item.task_id);
      down.disabled = taskQueueBusy || index === waiting.length - 1;
      down.addEventListener("click", () => changeQueue("move", { task_id: item.task_id, direction: "down" }));
      const remove = actionButton("trash-2", t("移除"), "data-queue-remove", item.task_id);
      remove.disabled = taskQueueBusy;
      remove.addEventListener("click", () => changeQueue("remove", { task_id: item.task_id }));
      actions.append(start, up, down, remove);
      row.append(title, meta, actions);
      list.append(row);
    });
    const done = $("taskQueueSummaries");
    done.replaceChildren();
    for (const summary of summaries) {
      const box = document.createElement("div");
      box.className = "task-queue-summary";
      box.dataset.queueSummary = summary.summary_id;
      const head = document.createElement("div");
      head.className = "task-queue-summary-head";
      const heading = document.createElement("strong");
      heading.textContent = queueSummaryHeading(summary);
      const time = document.createElement("time");
      time.className = "task-center-meta";
      time.textContent = displayTime(summary.finished_at);
      const dismiss = actionButton("x", t("关闭"), "data-queue-dismiss", summary.summary_id);
      dismiss.disabled = taskQueueBusy;
      dismiss.addEventListener("click", () => changeQueue("dismiss", { summary_id: summary.summary_id }));
      head.append(heading, time, dismiss);
      box.append(head);
      for (const task of Array.isArray(summary.tasks) ? summary.tasks : []) {
        const line = document.createElement("button");
        line.type = "button";
        line.className = "task-queue-summary-task";
        line.dataset.queueOpen = task.session_id || "";
        const result = document.createElement("small");
        result.textContent = task.result || taskStateLabels[task.state] || task.state || "";
        line.append(task.title || task.task_id || "", result);
        line.addEventListener("click", () => openQueuedConversation(task.session_id));
        box.append(line);
      }
      done.append(box);
    }
  }

  async function changeQueue(action, body) {
    if (taskQueueBusy || disposed) return;
    taskQueueBusy = true;
    renderTaskQueue();
    try {
      await apiJson(`/mobile/queue/${action}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (activeTask?.id && activeTask.id === body.task_id) {
        if (action === "start") activeTask.waitingFor = null;
        if (action === "remove") activeTask.stopping = true;
      }
    } catch (error) {
      if (disposed) return;
      if (settingsPage === "tasks") pageStatus(elements.taskCenterStatus, t("操作失败：{0}", localizeError(error.message)), true);
      else notice(t("操作失败：{0}", localizeError(error.message)));
    } finally {
      taskQueueBusy = false;
    }
    if (disposed) return;
    if (settingsPage === "tasks" && !elements.settingsOverlay.hidden) await loadTaskCenter();
    else renderTaskQueue();
  }

  // The conversation's own queued task starts now, whatever it waits for.
  $("btnStartQueued").addEventListener("click", async () => {
    const task = activeTask;
    if (!task?.id || task.stopping) return;
    const button = $("btnStartQueued");
    button.disabled = true;
    try {
      await apiJson("/mobile/queue/start", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ task_id: task.id }) });
      if (activeTask !== task) return;
      task.waitingFor = null;
      updateTaskStatus(t("即将开始"));
      updateAssistantCard(task);
    } catch (error) {
      if (!disposed) notice(t("操作失败：{0}", localizeError(error.message)));
    } finally {
      button.disabled = false;
    }
  });
