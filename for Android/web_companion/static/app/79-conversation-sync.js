  // ---- Conversations kept the same through a paired computer (mobile_conversation_sync.py) -------
  // The engine syncs with each computer that has 通过电脑同步对话 on (the switch is on the computer's
  // page, management.js). While one does and the page is shown, the page asks now and then what the
  // merge changed, reads those conversations again, and marks the ones another device started.
  // What it knew last is kept (conversationSyncKey) so the marks show at once and a page whose
  // switch is off asks nothing.
  const conversationSyncKey = "agent-conversation-sync-v1";
  let conversationSyncSeen = -1;
  let conversationSyncWatching = false;
  let conversationSyncTelling = false;

  function conversationSyncMemory() {
    const value = readStorage(conversationSyncKey, {});
    return value && typeof value === "object" ? value : {};
  }

  // The device a conversation came from ("" when it began here).
  function conversationOrigin(sessionId) {
    const origins = conversationSyncMemory().origins;
    const name = origins && typeof origins === "object" ? origins[sessionId] : "";
    return typeof name === "string" ? name.slice(0, 60) : "";
  }

  async function readConversationSync() {
    const status = await apiJson("/mobile/link/conversation-sync");
    if (disposed || !status || typeof status !== "object") return null;
    const before = JSON.stringify(conversationSyncMemory().origins || {});
    const origins = status.origins && typeof status.origins === "object" ? status.origins : {};
    writeStorage(conversationSyncKey, { on: status.on === true, origins });
    if (JSON.stringify(origins) !== before) renderDrawer();
    const changed = Number(status.changed) || 0;
    if (changed > conversationSyncSeen && changed > 0) {
      conversationSyncTelling = true;
      try {
        window.dispatchEvent(new CustomEvent("agent-conversations-synced",
          { detail: { session_ids: Array.isArray(status.session_ids) ? status.session_ids : [] } }));
      } finally { conversationSyncTelling = false; }
    }
    conversationSyncSeen = Math.max(conversationSyncSeen, changed);
    return status;
  }

  async function watchConversationSync() {
    if (conversationSyncWatching) return;
    conversationSyncWatching = true;
    try {
      while (!disposed && conversationSyncMemory().on === true) {
        if (document.visibilityState !== "hidden") {
          try { await readConversationSync(); } catch { /* asked again in a moment */ }
        }
        await pollPause(15000);
      }
    } finally { conversationSyncWatching = false; }
  }

  // The switch was turned on for a computer (management.js).
  window.addEventListener("agent-conversation-sync-on", () => {
    writeStorage(conversationSyncKey, { ...conversationSyncMemory(), on: true });
    void watchConversationSync();
  });
  // Conversations changed by a sync (iCloud on iOS too): which ones came from elsewhere, again.
  window.addEventListener("agent-conversations-synced", () => {
    if (conversationSyncTelling || disposed) return;
    if (conversationSyncMemory().on !== true && window.AgentPlatform !== "ios") return;
    readConversationSync().catch(() => {});
  });
  if (conversationSyncMemory().on === true) window.setTimeout(() => { if (!disposed) void watchConversationSync(); }, 2000);
