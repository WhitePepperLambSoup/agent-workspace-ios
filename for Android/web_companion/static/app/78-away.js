  // ---- Tasks that go on on a paired computer when the user leaves the app (mobile_away.py) --------
  // The setting on the device connections page, the card in a conversation whose task went to the
  // computer, the button on a step iOS cannot do, and the results read again when the app is back.
  // What this page knew last is kept (awayKey) so that coming back asks the engine only when the
  // setting is on or a hand-over waits for its result.
  const awayKey = "agent-mobile-away-v1";
  const awayProcessTools = new Set(["run_terminal", "run_process", "start_service", "preview_process", "discover_executables",
    "start_background_job", "background_job_status", "background_job_logs", "stop_background_job", "lsp_diagnostics",
    "run_diagnostics", "run_sandbox", "sandbox_status", "apply_sandbox_change", "inspect_sandbox_change",
    "review_sandbox_change", "sandbox_change_status", "list_sandbox_changesets"]);
  const awayBroadAutonomy = new Set(["yolo", "full_access"]);
  let awaySnapshot = null;
  let awayReadAt = 0;
  let awayReading = null;
  let awayWatching = false;
  let awayBusy = false;

  function awayMemory() {
    const value = readStorage(awayKey, {});
    return value && typeof value === "object" ? value : {};
  }

  // What goes to the computer with the conversation, in the user's language (the engine puts the
  // original request in place of {0}, which is kept as it is here).
  function awayWords() {
    return { lead: t("从这里继续完成上面的任务；之前的步骤已在手机上做完。"), request: t("原来的要求：{0}", "{0}") };
  }

  async function awayPost(path, payload) {
    return apiJson(path, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload || {}) });
  }

  function readAway(force = false) {
    if (awayReading) return awayReading;
    if (!force && awaySnapshot && Date.now() - awayReadAt < 10000) return Promise.resolve(awaySnapshot);
    awayReading = apiJson("/mobile/handoff").then((snapshot) => { takeAway(snapshot); return awaySnapshot; })
      .finally(() => { awayReading = null; });
    return awayReading;
  }

  // A new snapshot: the setting is drawn again, and a conversation whose task went to the computer,
  // came back from it or stayed here for a confirmation is drawn again when it is open. Returns the
  // conversations it asked to draw again.
  function takeAway(snapshot) {
    if (!snapshot || typeof snapshot !== "object" || disposed) return [];
    const memory = awayMemory();
    const known = Object.prototype.hasOwnProperty.call(memory, "seen");
    const seen = Number(memory.seen) || 0;
    const records = Array.isArray(snapshot.records) ? snapshot.records : [];
    awaySnapshot = snapshot;
    awayReadAt = Date.now();
    writeStorage(awayKey, { enabled: snapshot.enabled === true, pending: Number(snapshot.pending) || 0,
      seen: Math.max(seen, ...records.map((record) => Number(record.updated_at) || 0)) });
    renderAwaySetting();
    const changed = known ? records.filter((record) => (Number(record.updated_at) || 0) > seen
      && ["sent", "returned", "failed", "held"].includes(record.state)).map((record) => record.session_id) : [];
    if (changed.length) redrawAfterHandoff(changed);
    if ((Number(snapshot.pending) || 0) > 0) void watchAway();
    return changed;
  }

  function redrawAfterHandoff(sessionIds) {
    window.dispatchEvent(new CustomEvent("agent-conversations-synced", { detail: { session_ids: [...new Set(sessionIds)] } }));
  }

  // While a hand-over waits for its result and the page is shown, the result is looked for now and
  // then (the engine reads it every 20 s).
  async function watchAway() {
    if (awayWatching) return;
    awayWatching = true;
    try {
      while (!disposed && (Number(awaySnapshot?.pending) || 0) > 0) {
        await pollPause(20000);
        if (disposed || document.visibilityState === "hidden") continue;
        try { await readAway(true); } catch { break; }
      }
    } finally { awayWatching = false; }
  }

  // Back in the app: a hand-over still in its first moment is dropped, and results are read now.
  async function awayBack() {
    try { takeAway(await awayPost("/mobile/handoff/back", {})); } catch { /* asked again on the next return */ }
  }
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") return;
    const memory = awayMemory();
    if (memory.enabled === true || (Number(memory.pending) || 0) > 0) void awayBack();
  });
  // Opened again (iOS may have closed the app meanwhile) with a result still to come.
  if ((Number(awayMemory().pending) || 0) > 0) window.setTimeout(() => { if (!disposed) void awayBack(); }, 1500);

  function chosenComputer(snapshot) {
    const computers = Array.isArray(snapshot?.computers) ? snapshot.computers : [];
    return computers.find((computer) => computer.host_id === snapshot.host_id) || computers[0] || null;
  }

  function awayRecordText(record) {
    const host = record.host || t("电脑");
    if (record.state === "sent") return t("已交给「{0}」，等结果", host);
    if (record.state === "returned") return t("「{0}」已做完，结果在对话里", host);
    if (record.state === "failed") return record.detail ? t("「{0}」上没有完成：{1}", host, localizeError(record.detail)) : t("「{0}」上没有完成", host);
    if (record.state === "held") return t("没有交给电脑：需要你先在手机上确认");
    const kept = {
      unreachable: t("没有交给电脑：电脑连不上，任务留在手机上"),
      timeout: t("没有交给电脑：后台时间内没有交完，任务留在手机上"),
      phone_control: t("没有交给电脑：任务在操作这台手机"),
      no_computer: t("没有交给电脑：选的电脑不能接收对话"),
      finished: t("任务在交接时已在手机上做完"),
    };
    return kept[record.reason] || t("没有交给电脑：{0}", localizeError(record.detail || record.reason || ""));
  }

  function renderAwaySetting() {
    const box = $("awayHandoff");
    if (!box) return;
    const snapshot = awaySnapshot;
    const computers = Array.isArray(snapshot?.computers) ? snapshot.computers : [];
    // Shown only with a paired computer that can take conversations.
    box.hidden = !computers.length;
    if (!computers.length) return;
    $("awayHandoffToggle").checked = snapshot.enabled === true;
    const select = $("awayHandoffComputer");
    select.replaceChildren(...computers.map((computer) => {
      const option = document.createElement("option");
      option.value = computer.host_id;
      option.textContent = computer.name || t("电脑");
      return option;
    }));
    select.value = chosenComputer(snapshot).host_id;
    $("awayHandoffHint").textContent = snapshot.platform === "ios"
      ? t("离开应用后，iOS 很快会暂停任务。打开后，离开应用时进行中的任务会连同对话交给这台电脑继续，手机上的任务随即停止；电脑做完后，结果回到这个对话。电脑连不上，或需要你先确认时，任务留在手机上。")
      : t("打开后，离开应用约 30 秒后，进行中的任务会连同对话交给这台电脑继续，手机上的任务随即停止，可以省电；电脑做完后，结果回到这个对话。电脑连不上，或需要你先确认时，任务留在手机上。");
    const records = (Array.isArray(snapshot.records) ? snapshot.records : []).slice(0, 5);
    const list = $("awayHandoffRecords");
    list.replaceChildren(...records.map((record) => {
      const item = document.createElement("div");
      item.className = "management-row";
      const body = document.createElement("div");
      body.className = "management-row-body";
      const title = document.createElement("strong");
      title.textContent = awayRecordText(record);
      const detail = document.createElement("small");
      const at = new Date((Number(record.updated_at) || 0) * 1000);
      const conversation = sessions.find((session) => session.id === record.session_id)?.title || "";
      detail.textContent = [conversation, Number.isFinite(at.getTime()) && record.updated_at
        ? at.toLocaleString(locale, { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }) : ""].filter(Boolean).join(" · ");
      body.append(title, detail);
      item.append(body);
      return item;
    }));
    $("awayHandoffRecordsTitle").hidden = !records.length;
  }

  async function saveAway() {
    const toggle = $("awayHandoffToggle");
    const select = $("awayHandoffComputer");
    const status = $("awayHandoffStatus");
    toggle.disabled = select.disabled = true;
    try {
      takeAway(await awayPost("/mobile/handoff/settings", { enabled: toggle.checked, host_id: select.value || null, ...awayWords() }));
      status.textContent = t("已保存");
      status.classList.remove("error");
    } catch (error) {
      status.textContent = t("保存失败：{0}", localizeError(error.message));
      status.classList.add("error");
      toggle.checked = awaySnapshot?.enabled === true;
    } finally { toggle.disabled = select.disabled = false; }
  }
  $("awayHandoffToggle")?.addEventListener("change", () => void saveAway());
  $("awayHandoffComputer")?.addEventListener("change", () => void saveAway());
  // The device connections page listed the paired computers (management.js connections).
  window.addEventListener("agent-connections-listed", (event) => {
    const quiet = event.detail?.quiet === true;
    if (!quiet) $("awayHandoffStatus").textContent = "";
    readAway(!quiet).catch(() => { $("awayHandoff").hidden = true; });
  });

  // ---- In the conversation ------------------------------------------------------------------------

  function awayLabel(handoff) {
    return t("电脑「{0}」", handoff?.host || t("电脑"));
  }

  function renderAwayMarker(payload) {
    const host = String(payload.host || "") || t("电脑");
    const card = document.createElement("div");
    card.className = "handoff-card";
    card.dataset.handoffState = String(payload.state || "");
    const text = document.createElement("span");
    let action = null;
    const outbox = [t("查看"), () => openSettingsPage("outbox")];
    if (payload.state === "sent") {
      text.textContent = t("已交给电脑「{0}」继续", host);
      action = outbox;
      // The offer on a step before it is taken up.
      elements.timelineList.querySelectorAll(".handoff-offer").forEach((offer) => offer.remove());
    } else if (payload.state === "held") {
      text.textContent = t("任务没有交给电脑：需要你先在手机上确认");
      action = [t("交给电脑继续"), (button) => handOverFromCard(payload.host_id, button)];
    } else if (payload.state === "failed") {
      text.textContent = payload.error ? t("电脑「{0}」上的任务没有完成：{1}", host, localizeError(String(payload.error)))
        : t("电脑「{0}」上的任务没有完成", host);
      action = outbox;
    } else if (payload.state === "returned") {
      text.textContent = t("电脑「{0}」上的任务完成了", host);
    } else return;
    card.append(text);
    if (action) {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "button-secondary";
      button.textContent = action[0];
      button.addEventListener("click", () => void action[1](button));
      card.append(button);
    }
    elements.timelineList.appendChild(card);
  }

  async function handOverFromCard(hostId, button) {
    let snapshot;
    try { snapshot = await readAway(); } catch (error) { notice(localizeError(error.message) || t("操作失败")); return; }
    const computers = Array.isArray(snapshot?.computers) ? snapshot.computers : [];
    const computer = computers.find((item) => item.host_id === hostId) || chosenComputer(snapshot);
    if (!computer) { notice(t("没有能接收对话的已配对电脑")); return; }
    await handOverNow(currentSessionId, computer, button);
  }

  // A step iOS cannot do (a command, git): with a paired computer, the conversation can go on there.
  function offerComputerHandoff(card, toolName, detail) {
    if (window.AgentPlatform !== "ios" || !card) return;
    const text = typeof detail === "string" ? detail : JSON.stringify(detail ?? "");
    const name = String(toolName || "");
    if (!awayProcessTools.has(name) && !name.startsWith("git_") && !text.includes("iOS apps cannot start other processes")) return;
    const sessionId = currentSessionId;
    if (!sessionId) return;
    void readAway().then((snapshot) => {
      if (disposed || sessionId !== currentSessionId || !card.isConnected) return;
      const computer = chosenComputer(snapshot);
      if (!computer) return;
      // Already handed over after this step.
      const later = [...elements.timelineList.querySelectorAll('.handoff-card[data-handoff-state="sent"]')]
        .some((marker) => card.compareDocumentPosition(marker) & Node.DOCUMENT_POSITION_FOLLOWING);
      if (later) return;
      // One offer, under the latest such step.
      elements.timelineList.querySelectorAll(".handoff-offer").forEach((offer) => offer.remove());
      const offer = document.createElement("div");
      offer.className = "handoff-offer";
      const note = document.createElement("span");
      note.textContent = t("这一步要在电脑上做。可以把这个对话交给「{0}」继续。", computer.name || t("电脑"));
      const button = document.createElement("button");
      button.type = "button";
      button.className = "button-secondary";
      button.textContent = t("交给电脑继续");
      button.addEventListener("click", () => void handOverNow(sessionId, computer, button));
      offer.append(note, button);
      card.after(offer);
    }).catch(() => {});
  }

  // The 交给电脑继续 button (on a step, or on a task that stayed here for a confirmation): the same
  // confirmations as the handoff panel, then the conversation goes on on the computer and the task
  // here stops.
  async function handOverNow(sessionId, computer, button) {
    if (awayBusy || !sessionId || !computer) return;
    const name = computer.name || t("电脑");
    if (!window.confirm(t("把这个对话交给「{0}」继续？这个对话里进行中的任务会在手机上停止，电脑做完后结果回到这里。", name))) return;
    awayBusy = true;
    if (button) button.disabled = true;
    try {
      const check = await awayPost("/mobile/link/relay-check", { host_id: computer.host_id, session_id: sessionId });
      const confirmed = {};
      if (awayBroadAutonomy.has(check.autonomy)) {
        if (!computer.autonomy_ack) throw new Error(t("电脑上的版本还不接受交到这类对话的任务，请先更新电脑上的 Agent Workspace"));
        if (!computer.broad_autonomy) throw new Error(t("电脑还没允许这台手机往自动批准的对话交任务；在电脑的「手机连接」里给这台手机勾上这项权限"));
        const autonomy = check.autonomy === "yolo" ? t("自动批准一切") : t("完全访问");
        if (!window.confirm(t("电脑上这个对话设为「{0}」：交过去的任务里，运行命令、修改和删除文件、联网等操作都会直接在电脑上执行，不会再询问任何人。拿到这台手机配对令牌的人也能这样做。\n确定要交给它吗？", autonomy))) return;
        confirmed.accept_autonomy = check.autonomy;
      }
      const found = Array.isArray(check.private) ? check.private : [];
      if (found.length) {
        const kindName = (kind) => (kind === "id_card" ? t("身份证号") : kind === "bank_card" ? t("银行卡号") : kind);
        const numbers = found.map((item) => `${kindName(item.kind)} ${item.masked}`).join(t("、"));
        const model = computer.model ? t("{0}，{1}", computer.model.name, computer.model.location === "computer" ? t("在这台电脑上运行") : t("云端服务")) : t("电脑当前的模型");
        if (!window.confirm(`${t("要交给电脑的内容里有：{0}。平时这类内容只交给手机上的模型。交给电脑后，内容会发到电脑，由电脑当前的模型（{1}）处理。", numbers, model)}\n${t("确定后打码交给电脑。")}`)) return;
        confirmed.mask = true;
      }
      notice(t("正在交给「{0}」…", name), "info");
      let state = await awayPost("/mobile/handoff/now", { host_id: computer.host_id, session_id: sessionId, confirmed, words: awayWords() });
      for (let tries = 0; state?.state === "running" && tries < 600 && !disposed; tries++) {
        await pollPause(1000);
        state = await apiJson(`/mobile/link/operation?id=${encodeURIComponent(state.operation_id)}`);
      }
      if (state?.state === "failed") throw new Error(localizeError(state.error) || t("操作失败"));
      if (state?.state !== "done") throw new Error(t("还在进行，稍后再来看结果"));
      const record = state.result || {};
      notice(record.state === "sent" ? t("已交给电脑「{0}」继续", name) : awayRecordText(record), "info");
      let drawn = [];
      try { drawn = takeAway(await apiJson("/mobile/handoff")); } catch { /* drawn again below all the same */ }
      if (!drawn.includes(sessionId)) redrawAfterHandoff([sessionId]);
    } catch (error) {
      notice(localizeError(error.message) || t("操作失败"));
    } finally {
      awayBusy = false;
      if (button) button.disabled = false;
    }
  }
