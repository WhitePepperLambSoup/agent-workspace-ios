  // ---- A hardware keyboard and a pointer (an iPad with a keyboard, a tablet, a browser) ----
  // Commands the app's own menu and shortcuts run (iOS: the menu bar and the list shown while ⌘ is
  // held, MainViewController): window.AgentMobileUi.command(name). False when it did nothing.
  function runCommand(name) {
    if (disposed || elderOn()) return false;
    switch (name) {
      case "new-session":
        if (elements.btnNewSession.disabled) return false;
        elements.btnNewSession.click();
        return true;
      case "search":
        if (wideLayoutOn()) {
          if (!sidebarDocked()) toggleDockedSidebar(false);
        } else openDrawer();
        elements.drawerSearchInput.focus({ preventScroll: true });
        return true;
      case "toggle-sidebar":
        if (toggleDockedSidebar(true)) return true;
        if (layerOpen(elements.sessionDrawer)) closeDrawer();
        else openDrawer();
        return true;
      case "settings":
        if (layerOpen(elements.settingsOverlay)) closeMenu();
        else openMenu();
        return true;
      case "send":
        if (elements.btnSend.disabled || elements.btnSend.hidden) return false;
        elements.btnSend.click();
        return true;
      case "stop":
        if (elements.btnStop.hidden || elements.btnStop.disabled) return false;
        elements.btnStop.click();
        return true;
      case "attach":
        chooseImportFiles();
        return true;
      case "focus-composer":
        elements.promptInput.focus();
        return true;
      case "previous-session":
      case "next-session":
        return stepSession(name === "next-session" ? 1 : -1);
      case "close":
        return handleBack();
      default:
        return false;
    }
  }

  // The conversation above or below the open one, in the list's order.
  function stepSession(direction) {
    const rows = [...elements.drawerSessionList.querySelectorAll(".drawer-session[data-session-id]")];
    if (!rows.length) return false;
    const index = rows.findIndex((row) => row.dataset.sessionId === currentSessionId);
    const next = rows[Math.min(rows.length - 1, Math.max(0, index + direction))];
    if (!next || next.dataset.sessionId === currentSessionId) return false;
    void switchSession(next.dataset.sessionId);
    return true;
  }

  window.AgentMobileUi.command = runCommand;

  // Files dragged in from another app (an iPad's Files or Photos beside this one, a computer's
  // desktop) or pasted into the message box join the open conversation like picked ones.
  function draggedFiles(event) {
    return [...(event.dataTransfer?.types || [])].includes("Files");
  }
  function dropAllowed() {
    return !!currentSessionId && !elderOn() && !layerOpen(elements.settingsOverlay) && !isPreparingSubmission && !isLoadingSession;
  }
  let dragDepth = 0;
  elements.appShell.addEventListener("dragenter", (event) => {
    if (!draggedFiles(event) || !dropAllowed()) return;
    dragDepth += 1;
    elements.appShell.dataset.dropping = "true";
  });
  elements.appShell.addEventListener("dragover", (event) => {
    if (!draggedFiles(event) || !dropAllowed()) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "copy";
  });
  elements.appShell.addEventListener("dragleave", (event) => {
    if (!draggedFiles(event)) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (!dragDepth) delete elements.appShell.dataset.dropping;
  });
  elements.appShell.addEventListener("drop", (event) => {
    dragDepth = 0;
    delete elements.appShell.dataset.dropping;
    const files = [...(event.dataTransfer?.files || [])];
    if (!files.length || !dropAllowed()) return;
    event.preventDefault();
    uploadFiles(files);
    haptic();
  });
  elements.promptInput.addEventListener("paste", (event) => {
    const files = [...(event.clipboardData?.files || [])];
    if (!files.length || !dropAllowed()) return;
    event.preventDefault();
    uploadFiles(files);
  });

