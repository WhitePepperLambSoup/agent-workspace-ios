
  // ---- Live backdrop (2.7) ---------------------------------------------------------------------
  // On a capable phone the glass wallpaper's colour fields drift slowly. A small canvas (a sixth of
  // the screen; the browser smooths it up) is redrawn about seven times a second from a timer: a field
  // moves at most two pixels a step across a gradient hundreds of pixels wide, so no step shows, and
  // the page makes no frames in between. (An animation-frame loop kept the WebView drawing at the
  // screen's rate: 84% of a core on a Snapdragon 888; ten steps a second cost 30%.)
  // Nothing is drawn while the page is hidden, while motion is reduced or off, or once the phone has
  // been left alone for a while. If the first seconds show the phone dropping frames, it stays off on
  // this phone until the switch is turned on again.
  const liveCanvas = $("liveBackdrop");
  const liveToggle = $("liveBackdropToggle");
  const liveHint = $("liveBackdropHint");
  const liveSlowKey = "agent-mobile-live-backdrop-slow";
  const liveFieldPresets = new Set(["aurora", "sunset", "ocean", "meadow", "sand", "graphite"]);
  const liveIdleMs = 30000;
  // The four fields of the static template (style.css): centre, radii (share of the screen), and
  // each one's own slow path: periods in seconds and how far it wanders.
  const liveFields = [
    { x: 0, y: 0, rx: 1.1, ry: .62, px: 41, py: 53, ax: .16, ay: .1 },
    { x: 1, y: .22, rx: .95, ry: .55, px: 47, py: 37, ax: .14, ay: .12 },
    { x: 0, y: .8, rx: 1.1, ry: .6, px: 59, py: 43, ax: .15, ay: .1 },
    { x: 1, y: 1, rx: 1.05, ry: .62, px: 37, py: 61, ax: .16, ay: .11 },
  ];
  // A theme pack's drift over the fields (31-theme-packs.js): petals, leaves, snow, sparks or
  // fireflies, in one layer or a few. Sizes and speeds are in the canvas's pixels (a sixth of the
  // screen's), speeds per second, falling when positive; light and dark colours as r, g, b, alpha,
  // one colour or a list the drops take in turn. Where each one is comes from the time alone, so
  // nothing is kept between steps, and the slow pace keeps the seven steps a second from showing.
  const liveDrifts = {
    forest: [
      { count: 10, size: [.8, 1.4], fall: -.7, wind: .5, sway: 3, light: [[250, 226, 140, .65], [200, 232, 130, .6]], dark: [[214, 240, 140, .85], [255, 214, 120, .8]], twinkle: true },
      { count: 9, size: [1, 1.6], fall: 2.2, wind: .9, sway: 4, petal: true,
        light: [[110, 170, 90, .75], [226, 170, 70, .75], [214, 110, 70, .7]], dark: [[96, 160, 90, .6], [214, 160, 70, .6], [190, 100, 64, .55]] },
    ],
    sakura: [
      { count: 22, size: [1.1, 1.9], fall: 3, wind: 1.6, sway: 4, petal: true,
        light: [[240, 150, 184, .8], [248, 196, 214, .85], [255, 255, 255, .9], [226, 120, 160, .75]], dark: [[244, 170, 200, .6], [250, 210, 226, .55], [255, 255, 255, .5]] },
      { count: 4, size: [1, 1.4], fall: 2.4, wind: 1.2, sway: 3, petal: true, light: [140, 190, 100, .7], dark: [120, 170, 90, .5] },
    ],
    spring: { count: 14, size: [.7, 1.3], fall: -1.2, wind: .3, sway: 2, light: [255, 200, 100, .75], dark: [255, 206, 110, .8], twinkle: true },
    midautumn: { count: 10, size: [.6, 1.1], fall: -.6, wind: .2, sway: 2, light: [255, 226, 160, .7], dark: [255, 228, 170, .85], twinkle: true },
    halloween: { count: 12, size: [.7, 1.2], fall: -1, wind: .4, sway: 2.5, light: [255, 150, 70, .7], dark: [255, 150, 70, .8], twinkle: true },
    christmas: { count: 26, size: [.7, 1.5], fall: 3.2, wind: .6, sway: 3, light: [255, 255, 255, .95], dark: [255, 255, 255, .85] },
  };
  const liveStepMs = 150;
  let liveTimer = 0;
  let liveColors = null;
  let liveLastTouch = Date.now();
  let liveProbed = false; // the frame check runs once per page load
  // iOS: no hardware guess (WebKit hides the core count, and Apple's chips have six cores) and no
  // frame check either: the moving backgrounds are on unless the user turns them off.
  const backdropsUnlimited = window.AgentPlatform === "ios";

  let liveHardwareOk = null;
  function liveHardware() {
    if (liveHardwareOk === null) {
      const memory = typeof navigator.deviceMemory === "number" ? navigator.deviceMemory : 8;
      const fastEnough = backdropsUnlimited || ((navigator.hardwareConcurrency || 0) >= 8 && memory >= 6);
      liveHardwareOk = fastEnough && typeof window.requestAnimationFrame === "function"
        && !!liveCanvas.getContext?.("2d");
    }
    return liveHardwareOk;
  }

  function liveMotionAllowed() {
    if (preferences.motion === "off" || preferences.motion === "reduced") return false;
    return preferences.motion === "full" || !window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  }

  // A theme pack draws dusk's picture as colour fields too.
  function liveFieldsShown() {
    const root = document.documentElement;
    return liveFieldPresets.has(root.dataset.backdrop) || (root.dataset.backdrop === "dusk" && !!root.dataset.pack);
  }

  function liveWanted() {
    const root = document.documentElement;
    return preferences.liveBackdrop !== false && root.dataset.style === "glass" && liveFieldsShown()
      && !studioBackdropShown() && liveMotionAllowed() && liveHardware() && !readStorage(liveSlowKey, false)
      && document.visibilityState !== "hidden" && Date.now() - liveLastTouch < liveIdleMs;
  }

  function readLiveColors() {
    const style = window.getComputedStyle(document.body);
    const rgb = (name) => style.getPropertyValue(name).trim().split(/\s+/).map(Number).slice(0, 3);
    return {
      base: [rgb("--wp-base-1"), rgb("--wp-base-2")],
      fields: [1, 2, 3, 4].map((index) => rgb(`--wp-${index}`)),
      alpha: Number.parseFloat(style.getPropertyValue("--wp-a")) || .6,
      drift: [liveDrifts[document.documentElement.dataset.pack] || []].flat(),
      dark: preferences.theme === "dark" || (preferences.theme === "system" && darkSchemeQuery?.matches === true),
    };
  }

  function drawDrift(context, width, height, seconds) {
    liveColors.drift.forEach((drift, layer) => drawDriftLayer(context, width, height, seconds, drift, layer));
  }

  function drawDriftLayer(context, width, height, seconds, drift, layer) {
    const shades = liveColors.dark ? drift.dark : drift.light;
    const palette = Array.isArray(shades[0]) ? shades : [shades];
    const turn = Math.PI * 2;
    // The drift's numbers are for a canvas a sixth of the screen; it is drawn on a finer one.
    const unit = liveColors.unit || 1;
    const spanY = height + 8 * unit;
    context.setTransform(1, 0, 0, 1, 0, 0);
    for (let index = 0; index < drift.count; index += 1) {
      const [red, green, blue, alpha] = palette[index % palette.length];
      const colour = (strength) => `rgba(${red}, ${green}, ${blue}, ${strength.toFixed(3)})`;
      const drop = index + layer * 97;
      const seed = (salt) => { const value = Math.sin(drop * 127.1 + salt * 311.7) * 43758.5453; return value - Math.floor(value); };
      const pace = (.7 + seed(1) * .6) * unit;
      const y = ((seed(2) * spanY + drift.fall * pace * seconds) % spanY + spanY) % spanY - 4 * unit;
      const x = ((seed(3) * width + drift.wind * pace * seconds) % width + width) % width + Math.sin(seconds / (3 + seed(4) * 4) + index) * drift.sway * unit;
      const size = (drift.size[0] + seed(5) * (drift.size[1] - drift.size[0])) * unit;
      const strength = alpha * (drift.twinkle ? .45 + .55 * Math.abs(Math.sin(seconds * (.5 + seed(6) * .7) + index)) : 1);
      if (drift.petal) {
        context.fillStyle = colour(strength);
        context.beginPath();
        context.ellipse(x, y, size, size * .55, seconds * (.4 + seed(7) * .6) + index, 0, turn);
        context.fill();
      } else {
        // A soft round dot: snow, a spark, a firefly.
        const reach = size * 1.6;
        const glow = context.createRadialGradient(x, y, 0, x, y, reach);
        glow.addColorStop(0, colour(strength));
        glow.addColorStop(.45, colour(strength * .75));
        glow.addColorStop(1, colour(0));
        context.fillStyle = glow;
        context.fillRect(x - reach, y - reach, reach * 2, reach * 2);
      }
    }
  }

  function drawLive(now) {
    const context = liveCanvas.getContext("2d");
    const { width, height } = liveCanvas;
    const seconds = now / 1000;
    const turn = Math.PI * 2;
    context.setTransform(1, 0, 0, 1, 0, 0);
    // The base: CSS linear-gradient(165deg, ...).
    const dx = Math.sin(165 * Math.PI / 180), dy = -Math.cos(165 * Math.PI / 180);
    const half = (Math.abs(width * dx) + Math.abs(height * dy)) / 2;
    const base = context.createLinearGradient(width / 2 - dx * half, height / 2 - dy * half, width / 2 + dx * half, height / 2 + dy * half);
    base.addColorStop(0, `rgb(${liveColors.base[0].join(", ")})`);
    base.addColorStop(1, `rgb(${liveColors.base[1].join(", ")})`);
    context.fillStyle = base;
    context.fillRect(0, 0, width, height);
    liveFields.forEach((field, index) => {
      const x = (field.x + Math.sin(seconds * turn / field.px + index) * field.ax) * width;
      const y = (field.y + Math.cos(seconds * turn / field.py + index * 1.7) * field.ay) * height;
      const scale = 1 + Math.sin(seconds * turn / (field.px + field.py) + index) * .08;
      // A unit circle stretched to the field's ellipse, fading out at 72% like the static template.
      context.setTransform(field.rx * width * scale, 0, 0, field.ry * height * scale, x, y);
      const colour = liveColors.fields[index].join(", ");
      const gradient = context.createRadialGradient(0, 0, 0, 0, 0, 1);
      gradient.addColorStop(0, `rgba(${colour}, ${liveColors.alpha})`);
      gradient.addColorStop(.72, `rgba(${colour}, 0)`);
      context.fillStyle = gradient;
      context.fillRect(-1, -1, 2, 2);
    });
    drawDrift(context, width, height, seconds);
  }

  function liveTick() {
    liveTimer = 0;
    if (!liveWanted()) { syncLiveBackdrop(); return; }
    drawLive(performance.now());
    liveTimer = window.setTimeout(liveTick, liveStepMs);
  }

  // For three seconds animation frames are counted while it draws: they should come at the screen's
  // rate, and a median gap over 25 ms means the phone cannot keep up.
  function probeLive() {
    if (backdropsUnlimited) return;
    const times = [];
    const step = (now) => {
      if (!liveTimer || disposed) return;
      times.push(now);
      if (now - times[0] < 3000) { window.requestAnimationFrame(step); return; }
      const gaps = times.slice(1).map((time, index) => time - times[index]).sort((a, b) => a - b);
      if (gaps.length && gaps[Math.floor(gaps.length / 2)] > 25) {
        writeStorage(liveSlowKey, true);
        syncLiveBackdrop();
      }
    };
    window.requestAnimationFrame(step);
  }

  function syncLiveBackdrop() {
    if (disposed) return;
    const on = liveWanted();
    document.documentElement.dataset.live = on ? "on" : "off";
    if (on) {
      liveColors = readLiveColors();
      // A drift needs a finer canvas (a third of the screen) for its dots to stay round.
      const divisor = liveColors.drift.length ? 3 : 6;
      liveColors.unit = 6 / divisor;
      const width = Math.max(48, Math.round(window.innerWidth / divisor));
      const height = Math.max(96, Math.round(window.innerHeight / divisor));
      if (liveCanvas.width !== width || liveCanvas.height !== height) { liveCanvas.width = width; liveCanvas.height = height; }
      if (!liveTimer) {
        drawLive(performance.now());
        liveTimer = window.setTimeout(liveTick, liveStepMs);
        if (!liveProbed) { liveProbed = true; probeLive(); }
      }
    } else if (liveTimer) {
      window.clearTimeout(liveTimer);
      liveTimer = 0;
    }
    renderLiveSetting();
  }

  function renderLiveSetting() {
    const hardware = liveHardware();
    const slow = !!readStorage(liveSlowKey, false);
    liveToggle.disabled = !hardware;
    liveToggle.checked = hardware && !slow && preferences.liveBackdrop !== false;
    liveHint.textContent = !hardware ? t("这台手机的性能不够，不显示动态背景。")
      : slow ? t("这台手机显示动态背景时掉帧，已自动关闭；打开开关可以再试一次。")
      : !liveFieldsShown() ? t("这个背景没有动态效果。")
      : studioBackdropShown() ? t("工作室当背景时，颜色在它后面，不流动。")
      : !liveMotionAllowed() ? t("动画设为精简或关闭时，背景不流动。")
      : t("背景的颜色缓慢流动，耗电略多；一段时间不操作会停下。");
  }

  liveToggle.addEventListener("change", () => {
    preferences.liveBackdrop = liveToggle.checked;
    if (liveToggle.checked) { writeStorage(liveSlowKey, false); liveProbed = false; }
    writeStorage(settingsKey, preferences);
    liveLastTouch = Date.now();
    syncLiveBackdrop();
  });
  // A touch wakes it after the idle stop.
  for (const type of ["pointerdown", "keydown", "wheel"]) {
    window.addEventListener(type, () => {
      liveLastTouch = Date.now();
      if (!liveTimer && liveWanted()) syncLiveBackdrop();
    }, { capture: true, passive: true });
  }
  document.addEventListener("visibilitychange", () => { liveLastTouch = Date.now(); syncLiveBackdrop(); });
  window.addEventListener("resize", () => { if (liveTimer) syncLiveBackdrop(); });
  window.matchMedia?.("(prefers-color-scheme: dark)")?.addEventListener?.("change", () => syncLiveBackdrop());
  window.matchMedia?.("(prefers-reduced-motion: reduce)")?.addEventListener?.("change", () => syncLiveBackdrop());
