/* =========================================================================
   DK MONT — Bewerbungs-Funnel
   Vanilla JS, kein Framework. Screens liegen als <section> in funnel.html,
   diese Datei steuert Anzeige, State, Validierung und Versand.
   ========================================================================= */
(function () {
  "use strict";

  /* TODO: ERSETZEN — Formspree-Endpoint von Harun */
  const FORMSPREE_ENDPOINT = "https://formspree.io/f/PLATZHALTER";

  const STORAGE_KEY = "dkmont_funnel_v1";

  /* ---------------- State ---------------- */
  const defaultState = {
    segment: null,              // 'aktiv' | 'passiv'
    erfahrung: null,            // 'unter1' | '1-3' | '3-5' | '5+'
    erfahrungHinweis: false,    // true = "unter 1 Jahr, trotzdem weiter"
    wichtig: [],                // Array von Keys
    verfuegbarkeit: null,
    name: "",
    telefon: "",
    submitted: false
  };

  let state = Object.assign({}, defaultState);
  let currentScreen = "start";
  let history = []; // Stack vorheriger Screen-IDs für Zurück-Navigation
  let submitting = false;

  /* ---------------- Persistenz ---------------- */
  function saveSession() {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ state, currentScreen, history })
      );
    } catch (e) {
      /* sessionStorage evtl. nicht verfügbar — Funnel bleibt trotzdem nutzbar */
    }
  }

  function loadSession() {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.state) return false;
      state = Object.assign({}, defaultState, parsed.state);
      currentScreen = parsed.currentScreen || "start";
      history = Array.isArray(parsed.history) ? parsed.history : [];
      return true;
    } catch (e) {
      return false;
    }
  }

  /* ---------------- Helpers ---------------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $all(sel, ctx) { return Array.from((ctx || document).querySelectorAll(sel)); }

  const screenEl = {};
  $all(".screen").forEach((el) => { screenEl[el.dataset.screen] = el; });

  const liveRegion = $("#funnel-live");
  function announce(text) {
    if (!liveRegion) return;
    liveRegion.textContent = "";
    // kurzer Reset, damit derselbe Text erneut vorgelesen wird
    window.setTimeout(() => { liveRegion.textContent = text; }, 30);
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Fortschritt (Naht) ---------------- */
  const PROGRESS_ORDER = ["erfahrung", "wichtig", "verfuegbarkeit", "kontakt"];
  const PROGRESS_LABEL = {
    erfahrung: "Frage 1 von 3",
    wichtig: "Frage 2 von 3",
    verfuegbarkeit: "Frage 3 von 3",
    kontakt: "Fast fertig"
  };
  const progressWrap = $("#funnel-progress");
  const progressNahts = $all("#funnel-progress .naht, #funnel-progress .naht--kalt");
  const progressSegEls = $all("#funnel-progress [data-seg]");
  const progressLabelEl = $("#funnel-progress-label");

  function renderProgress(screenId) {
    const order = PROGRESS_ORDER.indexOf(screenId);
    if (order === -1) {
      progressWrap.hidden = true;
      return;
    }
    // Segment 0 = "Einstieg" (bereits durch den Segment-Klick auf Screen 1 "geschweißt" —
    // Endowed Progress). Die Fragen-Screens belegen daher Index 1..4.
    const idx = order + 1;
    progressWrap.hidden = false;
    progressSegEls.forEach((seg, i) => {
      seg.classList.remove("naht", "naht--kalt", "naht--arc");
      if (i < idx) {
        seg.classList.add("naht");
        seg.dataset.state = "heiss";
      } else if (i === idx) {
        seg.classList.add("naht", "naht--arc");
        seg.dataset.state = "arc";
      } else {
        seg.classList.add("naht--kalt");
        seg.dataset.state = "kalt";
      }
    });
    progressLabelEl.textContent = PROGRESS_LABEL[screenId];
  }

  /* ---------------- Header Zurück ---------------- */
  const BACK_ALLOWED = ["erfahrung", "unter1jahr", "wichtig", "verfuegbarkeit", "kontakt"];
  const headerBack = $("#funnel-back");

  function updateHeader(screenId) {
    headerBack.hidden = BACK_ALLOWED.indexOf(screenId) === -1;
  }

  /* ---------------- Screen-Wechsel ---------------- */
  function showScreen(screenId, direction) {
    const incoming = screenEl[screenId];
    const outgoing = screenEl[currentScreen];
    if (!incoming) return;

    renderProgress(screenId);
    updateHeader(screenId);

    if (outgoing && outgoing !== incoming) {
      if (reduceMotion) {
        outgoing.hidden = true;
      } else {
        outgoing.classList.add("screen--leaving");
        outgoing.classList.add(direction === "back" ? "anim-out-back" : "anim-out-fwd");
        window.setTimeout(() => {
          outgoing.hidden = true;
          outgoing.classList.remove("anim-out-back", "anim-out-fwd", "screen--leaving");
        }, 220);
      }
    }

    incoming.hidden = false;
    if (!reduceMotion) {
      incoming.classList.add(direction === "back" ? "anim-in-back" : "anim-in-fwd");
      window.setTimeout(() => {
        incoming.classList.remove("anim-in-back", "anim-in-fwd");
      }, 220);
    }

    currentScreen = screenId;
    saveSession();

    // Fokus auf neue Headline + Ankündigung für Screenreader
    const headline = incoming.querySelector("[data-headline]");
    if (headline) {
      headline.setAttribute("tabindex", "-1");
      window.setTimeout(() => headline.focus(), reduceMotion ? 0 : 230);
      announce(headline.textContent.trim());
    }
  }

  function goForward(screenId) {
    history.push(currentScreen);
    showScreen(screenId, "forward");
  }

  function goBack() {
    const prev = history.pop();
    if (!prev) return;
    showScreen(prev, "back");
  }

  /* ---------------- Segment-Mikrotexte ---------------- */
  function applySegmentTexts() {
    const seg = state.segment === "aktiv" ? "aktiv" : "passiv";

    // Frage 1 Subline
    const subAktiv = $("#erfahrung-sub-aktiv");
    const subPassiv = $("#erfahrung-sub-passiv");
    if (subAktiv && subPassiv) {
      subAktiv.hidden = seg !== "aktiv";
      subPassiv.hidden = seg !== "passiv";
    }

    // Kontakt Vertrauenssatz
    const trustAktiv = $("#trust-aktiv");
    const trustPassiv = $("#trust-passiv");
    if (trustAktiv && trustPassiv) {
      trustAktiv.hidden = seg !== "aktiv";
      trustPassiv.hidden = seg !== "passiv";
    }

    // Bestätigung Erwartungssatz
    const expectAktiv = $("#expect-aktiv");
    const expectPassiv = $("#expect-passiv");
    if (expectAktiv && expectPassiv) {
      expectAktiv.hidden = seg !== "aktiv";
      expectPassiv.hidden = seg !== "passiv";
    }
  }

  /* ---------------- Screen 1 — Einstieg ---------------- */
  $all("[data-segment]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.segment = btn.dataset.segment;
      applySegmentTexts();
      renderKachelSelection("start", "segment", state.segment);
      saveSession();
      goForward("erfahrung");
    });
  });

  /* ---------------- Generische Kachel-Auswahl-Anzeige ---------------- */
  function renderKachelSelection(screenId, groupAttr, selectedValue) {
    $all(`[data-screen="${screenId}"] [data-${groupAttr}]`).forEach((btn) => {
      const val = btn.dataset[groupAttr];
      const isSel = Array.isArray(selectedValue)
        ? selectedValue.indexOf(val) !== -1
        : val === selectedValue;
      btn.setAttribute(
        btn.hasAttribute("aria-checked") ? "aria-checked" : "aria-pressed",
        isSel ? "true" : "false"
      );
    });
  }

  /* ---------------- Screen 2 — Frage 1: Erfahrung ---------------- */
  $all("[data-erfahrung]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.erfahrung = btn.dataset.erfahrung;
      if (state.erfahrung !== "unter1") {
        state.erfahrungHinweis = false;
      }
      renderKachelSelection("erfahrung", "erfahrung", state.erfahrung);
      saveSession();
      if (state.erfahrung === "unter1") {
        goForward("unter1jahr");
      } else {
        goForward("wichtig");
      }
    });
  });

  /* ---------------- Unter-1-Jahr Zwischen-Screen ---------------- */
  $("#unter1-weiter").addEventListener("click", () => {
    state.erfahrungHinweis = true;
    saveSession();
    goForward("wichtig");
  });
  $("#unter1-ausstieg").addEventListener("click", () => {
    state.erfahrungHinweis = false;
    saveSession();
    goForward("exit");
  });

  /* ---------------- Screen 3 — Frage 2: Wichtig (Mehrfachauswahl) ---------------- */
  const wichtigFooterBtn = $("#wichtig-weiter");
  const wichtigHint = $("#wichtig-hint");
  const wichtigCounter = $("#wichtig-counter");

  $all("[data-wichtig]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.wichtig;
      const i = state.wichtig.indexOf(val);
      if (i === -1) {
        state.wichtig.push(val);
      } else {
        state.wichtig.splice(i, 1);
      }
      renderKachelSelection("wichtig", "wichtig", state.wichtig);
      updateWichtigCounter();
      wichtigHint.hidden = true;
      saveSession();
    });
  });

  function updateWichtigCounter() {
    if (state.wichtig.length > 0) {
      wichtigCounter.hidden = false;
      wichtigCounter.textContent = state.wichtig.length + " GEWÄHLT";
    } else {
      wichtigCounter.hidden = true;
    }
  }

  wichtigFooterBtn.addEventListener("click", () => {
    if (state.wichtig.length === 0) {
      wichtigHint.hidden = false;
      announce(wichtigHint.textContent.trim());
      return;
    }
    wichtigHint.hidden = true;
    goForward("verfuegbarkeit");
  });

  /* ---------------- Screen 4 — Frage 3: Verfügbarkeit ---------------- */
  $all("[data-verfuegbarkeit]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.verfuegbarkeit = btn.dataset.verfuegbarkeit;
      renderKachelSelection("verfuegbarkeit", "verfuegbarkeit", state.verfuegbarkeit);
      saveSession();
      goForward("kontakt");
    });
  });

  /* ---------------- Screen 5 — Kontakt ---------------- */
  const nameInput = $("#kontakt-name");
  const telInput = $("#kontakt-telefon");
  const nameField = $("#field-name");
  const telField = $("#field-telefon");
  const nameError = $("#error-name");
  const telError = $("#error-telefon");
  const kontaktForm = $("#kontakt-form");
  const submitBtn = $("#kontakt-submit");
  const submitErrorEl = $("#kontakt-submit-error");

  nameInput.addEventListener("input", () => {
    state.name = nameInput.value;
    saveSession();
  });
  telInput.addEventListener("input", () => {
    state.telefon = telInput.value;
    saveSession();
  });

  nameInput.addEventListener("blur", () => { validateName(true); });
  telInput.addEventListener("blur", () => { validatePhone(true); });

  function validateName(showIfInvalid) {
    const val = nameInput.value.trim();
    let msg = "";
    if (val.length === 0) msg = "Sag uns kurz, wie du heißt.";
    else if (val.length < 2) msg = "Das sieht noch nicht ganz vollständig aus.";

    if (msg) {
      if (showIfInvalid) {
        nameField.classList.add("field--invalid");
        nameError.textContent = "▲ " + msg;
        announce(msg);
      }
      return false;
    }
    nameField.classList.remove("field--invalid");
    return true;
  }

  function isPlausiblePhone(raw) {
    const cleaned = raw.replace(/[\s()\/-]/g, "");
    return /^(\+49|0)[0-9]{6,14}$/.test(cleaned);
  }

  function validatePhone(showIfInvalid) {
    const val = telInput.value.trim();
    let msg = "";
    if (val.length === 0) msg = "Ohne Nummer kann Harun dich leider nicht erreichen.";
    else if (!isPlausiblePhone(val)) msg = "Diese Nummer sieht nicht ganz richtig aus — magst du sie nochmal prüfen?";

    if (msg) {
      if (showIfInvalid) {
        telField.classList.add("field--invalid");
        telError.textContent = "▲ " + msg;
        announce(msg);
      }
      return false;
    }
    telField.classList.remove("field--invalid");
    return true;
  }

  function hideSubmitError() {
    submitErrorEl.classList.remove("submit-error--visible");
    submitErrorEl.textContent = "";
  }

  function showSubmitError(text) {
    submitErrorEl.textContent = "▲ " + text;
    submitErrorEl.classList.add("submit-error--visible");
    announce(text);
  }

  kontaktForm.addEventListener("submit", function (evt) {
    evt.preventDefault();

    if (state.submitted) {
      showSubmitError("Passt schon — deine Bewerbung ist raus. Harun meldet sich.");
      return;
    }
    if (submitting) return;

    const nameOk = validateName(true);
    const phoneOk = validatePhone(true);
    if (!nameOk || !phoneOk) return;

    hideSubmitError();
    submitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Wird gesendet …";

    const payload = {
      segment: state.segment || "passiv",
      erfahrung: state.erfahrung,
      erfahrung_hinweis: state.erfahrungHinweis ? "unter 1 Jahr, trotzdem weiter" : "",
      wichtig: state.wichtig,
      verfuegbarkeit: state.verfuegbarkeit,
      name: state.name.trim(),
      telefon: state.telefon.trim()
    };

    fetch(FORMSPREE_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload)
    })
      .then((res) => {
        if (!res.ok) throw new Error("server");
        state.submitted = true;
        saveSession();
        renderConfirmScreen();
        goForward("confirm");
      })
      .catch(() => {
        showSubmitError("Da ist grad was schiefgelaufen — probier's bitte gleich nochmal. Deine Angaben sind noch da.");
      })
      .finally(() => {
        submitting = false;
        submitBtn.disabled = false;
        submitBtn.textContent = "Absenden — Harun meldet sich";
      });
  });

  /* ---------------- Screen 6 — Bestätigung ---------------- */
  function renderConfirmScreen() {
    const nameVal = state.name.trim();
    const firstName = nameVal ? nameVal.split(/\s+/)[0] : "";
    const headlineEl = $("#confirm-headline");
    if (firstName) {
      headlineEl.textContent = "Danke, " + firstName + " — deine Bewerbung ist bei Harun.";
    } else {
      headlineEl.textContent = "Danke — deine Bewerbung ist bei Harun.";
    }
  }

  /* ---------------- Header Zurück-Button ---------------- */
  headerBack.addEventListener("click", goBack);

  /* ---------------- Init / Wiederherstellung ---------------- */
  function restoreUI() {
    // Segment-Texte
    applySegmentTexts();
    // Kachel-Auswahl aus State wiederherstellen
    renderKachelSelection("start", "segment", state.segment);
    renderKachelSelection("erfahrung", "erfahrung", state.erfahrung);
    renderKachelSelection("wichtig", "wichtig", state.wichtig);
    renderKachelSelection("verfuegbarkeit", "verfuegbarkeit", state.verfuegbarkeit);
    updateWichtigCounter();
    nameInput.value = state.name || "";
    telInput.value = state.telefon || "";
    if (state.submitted) renderConfirmScreen();
  }

  function init() {
    const restored = loadSession();
    restoreUI();

    // alle Screens erstmal ausblenden außer dem aktuellen
    $all(".screen").forEach((el) => {
      el.hidden = el.dataset.screen !== currentScreen;
    });
    renderProgress(currentScreen);
    updateHeader(currentScreen);

    if (!restored) {
      currentScreen = "start";
    }
  }

  init();
})();
