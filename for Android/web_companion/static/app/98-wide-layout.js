  // ---- Wide screens (an iPad, an unfolded phone, an Android tablet): the conversation list stays
  // beside the conversation instead of sliding over it. From 840 px wide (the width where a list
  // and a conversation both fit) and 480 px tall (a phone on its side stays as it is). The header's
  // list button puts the list away and brings it back; the choice is kept. A device that reports a
  // fold sets --fold-left on <html> (iOS: MainViewController), and the list then fills the left
  // half, like the left page of a book. ----
  const wideLayoutQuery = window.matchMedia("(min-width: 840px) and (min-height: 480px)");
  const sidebarKey = "agent-mobile-sidebar-hidden";
  let sidebarHidden = readStorage(sidebarKey, false) === true;
  let sidebarWasDocked = false;  // as the last applyWideLayout left it

  function wideLayoutOn() { return document.documentElement.dataset.layout === "wide"; }
  function sidebarDocked() { return wideLayoutOn() && !sidebarHidden; }

  function applyWideLayout() {
    if (disposed) return;
    const root = document.documentElement;
    const wasDocked = sidebarWasDocked;
    if (wideLayoutQuery.matches) root.dataset.layout = "wide";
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

  wideLayoutQuery.addEventListener("change", applyWideLayout);
  applyWideLayout();

