
  // ---- Read aloud and voice conversations (2.0) ------------------------------------------------
  // A reply's ▶ reads it with the phone's text-to-speech. A voice conversation chains the parts that
  // were already there: speak (offline or system voice input) → it is sent → the reply is read aloud
  // → it listens again, until the voice input is cancelled or the conversation is stopped.
  let voiceConversation = false;
  // The next message was said, not typed: its reply continues the voice conversation.
  let voiceTurnPending = false;
  // Voice input is open for the conversation: only text arriving now is speech to send. Text shared
  // from another app comes the same way (receiveSharedText) and waits in the composer.
  let voiceListening = false;
  let speakingId = null;

  async function stopReading() {
    const id = speakingId;
    speakingId = null;
    if (id) { try { await apiJson("/mobile/speech/stop", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ request_id: id }) }); } catch { /* already done */ } }
  }

  async function readAloud(card, then = null) {
    const text = (card?.querySelector(".message-body")?.innerText || card?.dataset.messageText || "").trim();
    if (!text) { then?.(); return; }
    await stopReading();
    try {
      const started = await apiJson("/mobile/speech/speak", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: text.slice(0, 4000) }) });
      const id = started.request_id;
      speakingId = id;
      // Wait for the end of the speech (bounded), then go on.
      for (let tries = 0; tries < 600 && speakingId === id && !disposed; tries += 1) {
        await pollPause(500);
        let state = "";
        try { state = (await apiJson(`/mobile/speech/status?id=${encodeURIComponent(id)}`)).state || ""; } catch { break; }
        if (["completed", "failed", "stopped", "cancelled", "interrupted", "unknown"].includes(state)) break;
      }
      if (speakingId === id) speakingId = null;
    } catch (error) { notice(t("朗读失败：{0}", error.message)); voiceConversation = false; return; }
    if (!disposed) then?.();
  }

  // ---- Voice input for coding (mobile_voice) ---------------------------------------------------
  // Opened from here, the app's voice input gets the words to expect (the user's list, names from
  // this conversation and the workspace) and when to stop listening. What it hears comes back as
  // shared text and is corrected, then tidied when the user chose that, before it stays in the
  // composer; the note above the composer offers what was heard.
  let voiceExpectedUntil = 0;
  let voiceOriginal = null;

  // The language spoken: on iOS the one its voice input listens in, else the page's. For Chinese,
  // Chinese coding words join the hints and tidying keeps Simplified or Traditional characters
  // (mobile_voice._language).
  function voiceLanguage() {
    let listening = "";
    try { if (typeof bridge?.speechLanguage === "function") listening = String(bridge.speechLanguage() || ""); } catch { /* the page's then */ }
    return listening.slice(0, 20) || i18n?.language || "zh";
  }

  function conversationText() {
    return timelineMessages().slice(-12).map((message) => (message.content || "").slice(-4000)).join("\n\n").slice(-8000);
  }

  async function openVoiceInput({ listening = false } = {}) {
    if (disposed || typeof bridge?.requestVoiceInput !== "function") return false;
    voiceExpectedUntil = Date.now() + 6 * 60 * 1000;
    if (listening) voiceListening = true;
    let options = null;
    try {
      options = await apiJson("/mobile/voice/hints", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ context: conversationText(), language: voiceLanguage() }) });
    } catch { /* The recognizer works without them. */ }
    if (disposed) return false;
    // A voice conversation goes on by itself: listening there always ends at a pause.
    const pause = options?.pause === "manual" && voiceConversation ? "long" : options?.pause;
    const request = options ? JSON.stringify({ hints: Array.isArray(options.hints) ? options.hints.slice(0, 100) : [], pause }) : "";
    try { if (request) bridge.requestVoiceInput(request); else bridge.requestVoiceInput(); }
    catch { bridge.requestVoiceInput(); }  // an app without the options
    return true;
  }

  /** Text arriving now is what was said into a voice input opened here. */
  function takeDictation() {
    const expected = Date.now() < voiceExpectedUntil;
    voiceExpectedUntil = 0;
    return expected;
  }

  function hideVoiceNote() {
    voiceOriginal = null;
    $("voiceNote").hidden = true;
  }

  function showVoiceNote(message, restore = null) {
    $("voiceNoteText").textContent = message;
    $("btnVoiceRestore").hidden = !restore;
    voiceOriginal = restore;
    $("voiceNote").hidden = false;
  }

  function setComposerText(text) {
    elements.promptInput.value = text;
    elements.promptInput.dispatchEvent(new window.Event("input", { bubbles: true }));
  }

  // The dictation [raw] ended the composer's text [draft]: put the corrected text in its place
  // while the composer still holds exactly that; then send it when a voice conversation said so.
  async function polishDictation(raw, draft, sendAfter) {
    const sessionId = currentSessionId;
    let fixed = null;
    try {
      fixed = await apiJson("/mobile/voice/fix", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: raw, context: conversationText(), language: voiceLanguage() }) });
    } catch { fixed = null; }
    if (disposed || currentSessionId !== sessionId) return;
    const text = typeof fixed?.text === "string" ? fixed.text.trim() : "";
    if (text && text !== raw.trim() && elements.promptInput.value === draft) {
      const before = draft.slice(0, draft.length - raw.length);
      setComposerText(before + text);
      showVoiceNote(fixed.tidied ? t("已整理口述") : t("已改正词语写法"), { draft: before + text, text: draft });
    } else if (fixed?.tidy_error && fixed.tidy_error !== "on_device" && elements.promptInput.value === draft) {
      showVoiceNote(t("整理没有完成，这里是识别出的原文"));
    }
    if (sendAfter && voiceConversation && !activeTask) { voiceTurnPending = true; void sendPrompt(); }
  }

  $("btnVoiceRestore").addEventListener("click", () => {
    const original = voiceOriginal;
    hideVoiceNote();
    if (original && elements.promptInput.value === original.draft) setComposerText(original.text);
    elements.promptInput.focus();
  });
  $("btnVoiceNoteDismiss").addEventListener("click", hideVoiceNote);
  // Typing or sending makes the note out of date.
  elements.promptInput.addEventListener("input", () => {
    if (voiceOriginal && elements.promptInput.value !== voiceOriginal.draft) hideVoiceNote();
    else if (!voiceOriginal && !$("voiceNote").hidden && !elements.promptInput.value.trim()) hideVoiceNote();
  });

  function listenAgain() {
    if (!voiceConversation || disposed || activeTask) return;
    if (typeof bridge?.requestVoiceInput === "function") void openVoiceInput({ listening: true });
    else voiceConversation = false;
  }

  // Voice input closed without text (the app says so): cancelling it ends the conversation.
  window.addEventListener("agent-voice-input", () => {
    voiceListening = false;
    if (!voiceConversation || disposed) return;
    voiceConversation = false;
    notice(t("已结束连续语音对话"), "info");
  });

  // After a reply in a voice conversation: read it, then listen for the next thing said.
  function continueVoiceConversation(task) {
    if (!voiceConversation) return;
    // Typed instead of said: the voice conversation ends there.
    if (!task?.voiceTurn) { voiceConversation = false; return; }
    if (!task.card) return;
    void readAloud(task.card, listenAgain);
  }

  function startVoiceConversation() {
    if (typeof bridge?.requestVoiceInput !== "function") { notice(t("这里没有语音输入")); return; }
    voiceConversation = true;
    notice(t("连续语音对话：说完会自动发送，回复读完后继续听。取消语音输入即可结束。"), "info");
    listenAgain();
  }

  $("btnVoiceConversation")?.addEventListener("click", () => {
    closeAttachMenu();
    if (voiceConversation) { voiceConversation = false; voiceListening = false; void stopReading(); notice(t("已结束连续语音对话"), "info"); }
    else startVoiceConversation();
  });
