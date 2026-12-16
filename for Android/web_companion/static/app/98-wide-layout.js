  // ---- Wide screens (an iPad, an unfolded phone, an Android tablet): the conversation list stays
  // beside the conversation instead of sliding over it. From 840 px wide (the width where a list
  // and a conversation both fit) and 480 px tall (a phone on its side stays as it is). The header's
  // list button puts the list away and brings it back; the choice is kept. A device that reports a
  // fold down the middle (iOS: MainViewController calls AgentMobileUi.setFold) gets the list on the
  // left half and the conversation on the right, like the two pages of a book, from 600 px wide. ----
  // Guarded like the rest of the page: a WebView or test double may have no matchMedia.
  const wideLayoutQuery = window.matchMedia?.("(min-width: 840px) and (min-height: 480px)") || { matches: false };
  const foldLayoutQuery = window.matchMedia?.("(min-width: 600px) and (min-height: 480px)") || { matches: false };
  const sidebarKey = "agent-mobile-sidebar-hidden";
  let sidebarHidden = readStorage(sidebarKey, false) === true;
  let sidebarWasDocked = false;  // as the last applyWideLayout left it

  function wideLayoutOn() { return document.documentElement.dataset.layout === "wide"; }
  function sidebarDocked() { return wideLayoutOn() && !sidebarHidden; }

  // fold: { left, right } in CSS px from the page's left edge (a vertical fold), or null.
  function setFold(fold) {
    const root = document.documentElement;
    const left = Number(fold?.left), right = Number(fold?.right);
    const width = window.innerWidth;
    if (Number.isFinite(left) && Number.isFinite(right) && right >= left && left > width * 0.3 && right < width * 0.7) {
      root.dataset.fold = "vertical";
      root.style.setProperty("--fold-left", `${Math.round(left)}px`);
      root.style.setProperty("--fold-right", `${Math.round(right)}px`);
    } else {
      delete root.dataset.fold;
      root.style.removeProperty("--fold-left");
      root.style.removeProperty("--fold-right");
    }
    applyWideLayout();
  }

  function applyWideLayout() {
    if (disposed) return;
    const root = document.documentElement;
    const wasDocked = sidebarWasDocked;
    if (wideLayoutQuery.matches || (root.dataset.fold && foldLayoutQuery.matches)) root.dataset.layout = "wide";
    else delete root.dataset.layout;
    const docked = sidebarDocked();
    if (docked) root.dataset.sidebar = "docked";
    else delete root.dataset.sidebar;
    const drawer = elements.sessionDrawer;
    const panel = elements.sessionDrawerPanel;
    if (docked) {
      motionApi()?.stop(drawer);
      motionApi()?.stop(panel);
      delete drawer.dataset.leaving;
      drawer.hidden = false;
      panel.style.transform = "";
      elements.appShell.inert = layerOpen(elements.settingsOverlay);
      panel.setAttribute("role", "navigation");
      panel.removeAttribute("aria-modal");
      elements.btnSessions.setAttribute("aria-expanded", "true");
      renderDrawer();
    } else {
      panel.setAttribute("role", "dialog");
      panel.setAttribute("aria-modal", "true");
      if (wasDocked) {
        drawer.hidden = true;
        elements.btnSessions.setAttribute("aria-expanded", "false");
      }
    }
    sidebarWasDocked = docked;
  }

  // The docked list is never opened, so a task starting or ending redraws it: the mark of a running
  // task stayed on a finished one until another conversation was opened.
  function syncDockedSidebar() {
    if (document.documentElement.dataset.sidebar !== "docked") return;
    const running = new Set([...backgroundTasks.values()].filter(task => !task.done).map(task => task.sessionId));
    const rows = [...elements.drawerSessionList.querySelectorAll(".drawer-session")];
    if (rows.some(row => (row.dataset.running === "true") !== running.has(row.dataset.sessionId))) renderDrawer();
  }

  // openDrawer on a wide screen: the list button shows or puts away the docked list; the title
  // brings it back. Returns false on a narrow screen, where the drawer slides over as before.
  function toggleDockedSidebar(fromListButton) {
    if (!wideLayoutOn()) return false;
    sidebarHidden = fromListButton ? !sidebarHidden : false;
    writeStorage(sidebarKey, sidebarHidden);
    applyWideLayout();
    if (!sidebarHidden && !fromListButton) {
      elements.drawerSessionList.querySelector('[aria-current="true"]')?.focus({ preventScroll: true });
    }
    haptic();
    return true;
  }

  wideLayoutQuery.addEventListener?.("change", applyWideLayout);
  foldLayoutQuery.addEventListener?.("change", applyWideLayout);
  window.AgentMobileUi.setFold = setFold;
  applyWideLayout();

