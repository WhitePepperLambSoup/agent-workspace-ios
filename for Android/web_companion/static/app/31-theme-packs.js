
  // ---- Theme packs -----------------------------------------------------------------------------
  // A pack recolours the page (style.css, "Theme packs"), dresses the studio (studio/dressing.ts, by
  // studioLook) and gives the moving background its own drift (32-live-backdrop.js). Forest and
  // sakura are chosen in Appearance, and so can the festival packs be; while festival themes are on,
  // each festival's pack also comes on by itself for its days and the chosen look comes back after.
  // A pack picked during a festival, or "not this time", keeps that festival's pack off until the
  // next one. The lunar festivals move: their dates are listed to 2040, after which only Halloween
  // and Christmas come on by themselves.
  const themePacks = ["forest", "sakura", "spring", "midautumn", "halloween", "christmas"];
  // The first day of the lunar year and the Mid-Autumn Festival (15th day of the 8th month).
  const lunarNewYear = {
    2025: "01-29", 2026: "02-17", 2027: "02-06", 2028: "01-26", 2029: "02-13", 2030: "02-03", 2031: "01-23", 2032: "02-11",
    2033: "01-31", 2034: "02-19", 2035: "02-08", 2036: "01-28", 2037: "02-15", 2038: "02-04", 2039: "01-24", 2040: "02-12",
  };
  const midAutumn = {
    2025: "10-06", 2026: "09-25", 2027: "09-15", 2028: "10-03", 2029: "09-22", 2030: "09-12", 2031: "10-01", 2032: "09-19",
    2033: "09-08", 2034: "09-27", 2035: "09-16", 2036: "10-04", 2037: "09-24", 2038: "09-13", 2039: "10-02", 2040: "09-20",
  };
  const packToggle = $("festivalPackToggle");

  function dayOf(year, monthDay, shift = 0) {
    const [month, day] = monthDay.split("-").map(Number);
    return new Date(year, month - 1, day + shift);
  }

  // The festival on this day, if any: its pack, the key a "not this time" is kept under, its last day.
  // Spring Festival: from the day before New Year's Eve to the Lantern Festival (the 15th day).
  function festivalOn(now = new Date()) {
    const year = now.getFullYear();
    const today = new Date(year, now.getMonth(), now.getDate());
    const spans = [["halloween", dayOf(year, "10-29"), dayOf(year, "10-31")], ["christmas", dayOf(year, "12-20"), dayOf(year, "12-26")]];
    if (lunarNewYear[year]) spans.push(["spring", dayOf(year, lunarNewYear[year], -2), dayOf(year, lunarNewYear[year], 14)]);
    if (midAutumn[year]) spans.push(["midautumn", dayOf(year, midAutumn[year], -2), dayOf(year, midAutumn[year], 1)]);
    const found = spans.find(([, start, end]) => today >= start && today <= end);
    return found ? { pack: found[0], key: `${found[0]}-${year}`, until: found[2] } : null;
  }

  function festivalShown() {
    const festival = preferences.festivals !== false ? festivalOn() : null;
    return festival && preferences.festivalSkip !== festival.key ? festival : null;
  }

  // The pack the page wears: the festival's while it shows, else the chosen one ("" for none).
  function currentPack() {
    const festival = festivalShown();
    if (festival) return festival.pack;
    return themePacks.includes(preferences.pack) ? preferences.pack : "";
  }

  function festivalName(pack) {
    return { spring: t("春节"), midautumn: t("中秋"), halloween: t("万圣节"), christmas: t("圣诞") }[pack] || "";
  }

  // Another accent or wallpaper colour is a wish for the user's own colours: a pack showing gives way.
  // True when one did (the caller saves the preferences).
  function releasePack() {
    if (!currentPack()) return false;
    const festival = festivalOn();
    if (festival) preferences.festivalSkip = festival.key;
    preferences.pack = "none";
    return true;
  }

  function choosePack(value) {
    if (!appearanceChoices.pack.includes(value)) return;
    const festival = preferences.festivals !== false ? festivalOn() : null;
    // The festival's own pack, picked during it, just brings it back; any other is the choice for
    // the rest of the festival and after.
    if (festival && value === festival.pack) preferences.festivalSkip = "";
    else {
      preferences.pack = value;
      if (festival) preferences.festivalSkip = festival.key;
    }
    writeStorage(settingsKey, preferences);
    applyAppearance();
    haptic(12);
  }

  function renderPackSetting() {
    const pack = currentPack() || "none";
    document.querySelectorAll("[data-pack-option]").forEach((option) => option.setAttribute("aria-checked", String(option.dataset.packOption === pack)));
    packToggle.checked = preferences.festivals !== false;
    const festival = preferences.festivals !== false ? festivalOn() : null;
    $("festivalPackNotice").hidden = !festival;
    if (!festival) return;
    const name = festivalName(festival.pack);
    const skipped = preferences.festivalSkip === festival.key;
    $("festivalPackStatus").textContent = skipped ? t("这次{0}不换主题。", name)
      : t("{0}主题用到 {1}，之后换回。", name, festival.until.toLocaleDateString(locale, { month: "long", day: "numeric" }));
    $("btnFestivalPack").textContent = skipped ? t("换上{0}主题", name) : t("这次不用");
  }

  $("packPicker").addEventListener("click", (event) => {
    const option = event.target.closest("[data-pack-option]");
    if (option) choosePack(option.dataset.packOption);
  });
  packToggle.addEventListener("change", () => {
    preferences.festivals = packToggle.checked;
    writeStorage(settingsKey, preferences);
    applyAppearance();
  });
  $("btnFestivalPack").addEventListener("click", () => {
    const festival = festivalOn();
    if (!festival) return;
    preferences.festivalSkip = preferences.festivalSkip === festival.key ? "" : festival.key;
    writeStorage(settingsKey, preferences);
    applyAppearance();
  });
  // A festival begins or ends while the app is away: checked when it is back.
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "hidden" && currentPack() !== (document.documentElement.dataset.pack || "")) applyAppearance();
  });
