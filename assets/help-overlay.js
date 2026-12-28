function buildHelpOverlayHTML() {
  return `
<div id="help-overlay-backdrop" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(22, 35, 43, 0.5); z-index: 9998; display: flex; align-items: center; justify-content: center; padding: 20px; box-sizing: border-box; font-family: 'Work Sans', -apple-system, 'Segoe UI', sans-serif;">
  <div id="help-overlay-card" style="background: #FDFCFA; border-radius: 20px; max-width: 560px; width: 100%; max-height: 85vh; box-shadow: 0 20px 60px rgba(0,0,0,0.2); box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden;">
    <div style="padding: 36px 32px 20px; overflow-y: auto; flex: 1;">
      <h2 style="font-size: 20px; font-weight: 600; color: #16232B; margin: 0 0 20px; letter-spacing: -0.01em;">Anleitung zur interaktiven Projektliste</h2>

      <h3 style="font-size: 15px; font-weight: 600; color: #1B6E8C; margin: 20px 0 8px; display: flex; align-items: center; gap: 10px;"><span style="display: inline-flex; align-items: center; justify-content: center; width: 22px; flex-shrink: 0;"><svg viewBox="0 0 24 24" fill="none" stroke="#1B6E8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;"><circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/></svg></span><span>Suchen und filtern</span></h3>
      <p style="font-size: 13.5px; color: #4A4640; line-height: 1.6; margin: 0 0 8px; padding-left: 32px;">Nutzen Sie die Filterfelder oben (Antragsteller, Hauptfokus, Durchführungsort), um die Liste einzugrenzen. In jedem Filterfeld können Sie mehrere Einträge kombinieren.</p>
      <p style="font-size: 13.5px; color: #4A4640; line-height: 1.6; margin: 0 0 16px; padding-left: 32px;">Mit dem Radiergummi-Symbol oben rechts im Filterfeld setzen Sie Ihre Auswahl zurück.</p>

      <h3 style="font-size: 15px; font-weight: 600; color: #1B6E8C; margin: 20px 0 8px; display: flex; align-items: center; gap: 10px;"><span style="display: inline-flex; align-items: center; justify-content: center; width: 22px; flex-shrink: 0;"><svg viewBox="0 0 24 24" fill="none" stroke="#1B6E8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;"><path d="M9 12h6M9 16h6M9 8h1"/><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/></svg></span><span>Details ansehen und Feedback geben</span></h3>
      <p style="font-size: 13.5px; color: #4A4640; line-height: 1.6; margin: 0 0 8px; padding-left: 32px;">Klicken Sie eine Zeile in der Projektliste an — der Detailbereich darunter zeigt sofort Projektexposé und Regulierungsgründe. Die Projektbeschreibungen stammen unbearbeitet von den Antragstellenden.</p>
      <p style="font-size: 13.5px; color: #4A4640; line-height: 1.6; margin: 0 0 16px; padding-left: 32px;">Für eine Rückmeldung zu einem ausgewählten Projekt nutzen Sie die Feedback-Schaltfläche. Projekt-ID und Titel werden automatisch übernommen.</p>

      <h3 style="font-size: 15px; font-weight: 600; color: #1B6E8C; margin: 20px 0 8px; display: flex; align-items: center; gap: 10px;"><span style="display: inline-flex; align-items: center; justify-content: center; width: 22px; flex-shrink: 0;"><svg viewBox="0 0 24 24" fill="none" stroke="#1B6E8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;"><path d="M12 7v13"/><path d="M12 7c-1.5-2-4-3-9-3v13c5 0 7.5 1 9 3 1.5-2 4-3 9-3V4c-5 0-7.5 1-9 3z"/></svg></span><span>Regulierungsgründe und Abkürzungen</span></h3>
      <p style="font-size: 13.5px; color: #4A4640; line-height: 1.6; margin: 0 0 16px; padding-left: 32px;">Was bedeuten „Aufgabendopplung“, „Richtwert“ oder „TNM“? Die Erklärungen öffnen Sie hier unten über „Regulierungsgründe erklärt“ oder jederzeit über den Button mit dem Buch-Symbol unten links.</p>

      <h3 style="font-size: 15px; font-weight: 600; color: #1B6E8C; margin: 20px 0 8px; display: flex; align-items: center; gap: 10px;"><span style="display: inline-flex; align-items: center; justify-content: center; width: 22px; flex-shrink: 0;"><svg viewBox="0 0 24 24" fill="none" stroke="#1B6E8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg></span><span>Excel-Export</span></h3>
      <p style="font-size: 13.5px; color: #4A4640; line-height: 1.6; margin: 0 0 8px; padding-left: 32px;">Über den Download-Button erhalten Sie die komplette Liste Ihrer Region als Excel-Datei, unabhängig von aktiven Filtern.</p>
      <p style="font-size: 13.5px; color: #4A4640; line-height: 1.6; margin: 0 0 16px; padding-left: 32px;"><strong style="color: #16232B;">Achtung:</strong> Diese Datei zeigt den Stand vom 28.12.2026 und wird nicht aktualisiert. Aktuelle Daten finden Sie ausschließlich hier in der interaktiven Liste.</p>

      <p style="font-size: 13.5px; color: #4A4640; line-height: 1.6; margin: 0; display: flex; align-items: center; gap: 10px;"><span style="display: inline-flex; align-items: center; justify-content: center; width: 22px; flex-shrink: 0;"><svg viewBox="0 0 24 24" fill="none" stroke="#1B6E8C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="width: 18px; height: 18px;"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 5 0c0 1.5-2.5 2-2.5 3.5"/><path d="M12 17h.01"/></svg></span><span>Diese Anleitung erreichen Sie jederzeit über den Button unten links.</span></p>
    </div>
    <div style="padding: 16px 32px 24px; border-top: 1px solid #F0EBE0;">
      <div style="display: flex; flex-wrap: wrap; gap: 10px;">
        <button id="help-overlay-reg" type="button" style="flex: 1 1 200px; padding: 12px; background: #fff; color: #1B6E8C; border: 1px solid #1B6E8C; border-radius: 10px; font-size: 14px; font-weight: 600; font-family: inherit; cursor: pointer;">Regulierungsgründe erklärt</button>
        <button id="help-overlay-ok" style="flex: 1 1 200px; padding: 13px; background: #1B6E8C; color: #fff; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; font-family: inherit; cursor: pointer;">Ok, verstanden</button>
      </div>
    </div>
  </div>
</div>
`;
}

function handleHelpOverlayKeydown(e) {
  if (e.key === "Escape") closeHelpOverlay();
}

function ensureHelpOverlayFonts() {
  if (document.getElementById("help-overlay-font")) return;
  const FONT_BASE = "https://projekte.wfs-regionalbeirat.de/assets/fonts/";
  const style = document.createElement("style");
  style.id = "help-overlay-font";
  style.textContent = `
    @font-face {
      font-family: 'Work Sans';
      src: url('${FONT_BASE}work-sans-400.woff2') format('woff2');
      font-weight: 400;
      font-display: swap;
    }
    @font-face {
      font-family: 'Work Sans';
      src: url('${FONT_BASE}work-sans-500.woff2') format('woff2');
      font-weight: 500;
      font-display: swap;
    }
    @font-face {
      font-family: 'Work Sans';
      src: url('${FONT_BASE}work-sans-600.woff2') format('woff2');
      font-weight: 600;
      font-display: swap;
    }
    @font-face {
      font-family: 'Work Sans';
      src: url('${FONT_BASE}work-sans-700.woff2') format('woff2');
      font-weight: 700;
      font-display: swap;
    }
  `;
  document.head.appendChild(style);
}

function showHelpOverlay() {
  ensureHelpOverlayFonts();
  if (document.getElementById("help-overlay-backdrop")) return;
  const wrapper = document.createElement("div");
  wrapper.innerHTML = buildHelpOverlayHTML();
  const backdrop = wrapper.firstElementChild;
  document.body.appendChild(backdrop);

  document.getElementById("help-overlay-ok").addEventListener("click", closeHelpOverlay);
  document.getElementById("help-overlay-reg").addEventListener("click", showRegOverlay);

  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) closeHelpOverlay();
  });

  document.addEventListener("keydown", handleHelpOverlayKeydown);
}

function closeHelpOverlay() {
  const el = document.getElementById("help-overlay-backdrop");
  if (el) el.remove();
  document.removeEventListener("keydown", handleHelpOverlayKeydown);
}

function initHelpButton() {
  const btn = document.createElement("button");
  btn.setAttribute("aria-label", "Hilfe anzeigen");
  btn.innerHTML = "?";
  btn.style.cssText = "position: fixed; bottom: 64px; left: 76px; width: 48px; height: 48px; border-radius: 50%; background: #1B6E8C; color: #fff; border: none; font-size: 18px; font-weight: 700; font-family: 'Work Sans', -apple-system, 'Segoe UI', sans-serif; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.15); z-index: 9997;";
  btn.addEventListener("click", showHelpOverlay);
  document.body.appendChild(btn);
}

function initDownloadButton() {
  const btn = document.createElement("button");
  btn.setAttribute("aria-label", "Projektliste als Excel herunterladen");
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" style="width: 20px; height: 20px;"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>`;
  btn.style.cssText = "position: fixed; bottom: 64px; left: 20px; width: 48px; height: 48px; border-radius: 50%; background: #1B6E8C; color: #fff; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.15); z-index: 9997;";
  btn.addEventListener("click", function () {
    const url = window.WFS_SNAPSHOT_URL;
    if (!url) {
      alert("Für diese Region ist aktuell keine Download-Datei hinterlegt.");
      return;
    }
    window.open(url, "_blank");
  });
  document.body.appendChild(btn);
}

function initPdfButton() {
  const url = window.WFS_PDF_URL;
  if (!url) return; // Kein PDF-Link für diese Region hinterlegt - Button entfällt komplett

  const btn = document.createElement("button");
  btn.setAttribute("aria-label", "Rückmeldungs-PDF herunterladen");
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" style="width: 15px; height: 15px; flex-shrink: 0;"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M12 12v6"/><path d="m9.5 15.5 2.5 2.5 2.5-2.5"/></svg><span>Rückmeldungs-PDF</span>`;
  btn.style.cssText = "position: fixed; bottom: 122px; left: 20px; height: 34px; padding: 0 14px; border-radius: 17px; background: #E8833A; color: #fff; border: none; display: flex; align-items: center; gap: 7px; font-family: 'Work Sans', -apple-system, 'Segoe UI', sans-serif; font-size: 12.5px; font-weight: 600; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.15); z-index: 9997; white-space: nowrap;";
  btn.addEventListener("click", function () {
    window.open(url, "_blank");
  });
  document.body.appendChild(btn);
}

// ---- Overlay "Regulierungsgründe" ----
// Texte hier pflegen. Reihenfolge = Reihenfolge der Anzeige.

const REG_GRUENDE = [
  {
    titel: "Richtwert",
    text: "Für häufige Arten von Engagement gibt es feste Richtwerte, wie viele Personen oder Monate berücksichtigt werden. Diese Richtwerte werden jedes Jahr vom Landesbeirat evaluiert und bestätigt.",
    punkte: [
      ["Sport", "in der Regel 1 Person je Mannschaft oder Trainingsgruppe, im Nachwuchstraining höchstens 10 Monate"],
      ["Gruppenleitung, AG/Zirkel, Chor, Chronik", "in der Regel 1 Person"],
      ["Einzel- und Großveranstaltungen", "4 Monate: 2 zur Vorbereitung, 1 zur Durchführung, 1 zur Nachbereitung"],
      ["Schule, Projekt mit Schulbezug", "die Ferienzeiten werden nicht mitgezählt"],
      ["Anlehnung", "Es gibt keinen genau passenden Richtwert, deshalb wurde der ähnlichste angewendet."]
    ]
  },
  {
    titel: "Projektbeschreibung",
    text: "Der beantragte Umfang lässt sich aus der Beschreibung im Antrag nicht vollständig nachvollziehen. Häufige Formulierungen:",
    punkte: [
      ["Aufgabendopplung", "Mehrere Personen sind für dieselbe Aufgabe angegeben, ohne dass klar wird, wer was übernimmt. Berücksichtigt werden so viele Personen, wie für die Aufgabe nachvollziehbar sind."],
      ["nicht ganzjährig, saisonal", "Das Engagement findet nur in einem Teil des Jahres statt. Berücksichtigt werden die Monate, in denen etwas passiert."],
      ["veranstaltungsbezogene Aufgabenbereiche", "Die Aufgaben fallen nur rund um einzelne Veranstaltungen an, nicht durchgehend."],
      ["Verhältnismäßigkeit", "Die Zahl der Engagierten passt nicht zum beschriebenen Umfang, zum Beispiel zur Zahl der Termine oder der erreichten Menschen."],
      ["unklare Frequenz", "Aus dem Antrag geht nicht hervor, wie oft die Angebote stattfinden."]
    ]
  },
  {
    titel: "Ausschlusskriterien",
    text: `Einzelne Tätigkeiten im Antrag sind grundsätzlich nicht förderfähig und werden nicht mitgezählt. Das übrige Projekt kann trotzdem gefördert werden. Eine genaue Auflistung der Ausschlusskriterien können Sie unter <a href="https://www.wfs-regionalbeirat.de" target="_blank" rel="noopener" style="color: #1B6E8C; font-weight: 600;">www.wfs-regionalbeirat.de</a> herunterladen.`,
    punkte: []
  },
  {
    titel: "Ausschluss von Personen",
    text: "Einzelne Engagierte können nicht berücksichtigt werden. Genannt wird nur die Anzahl, zum Beispiel „1 EA wegen Doppelförderung“.",
    punkte: [
      ["Doppelförderung", "Die Person ist bereits in einem anderen Antrag berücksichtigt."],
      ["ASK", "Alle Tätigkeiten der Person fallen unter die Ausschlusskriterien."],
      ["Weniger als 20 Stunden", "Die Person erreicht die vorausgesetzten 20 Stunden Engagement im Monat nicht."],
      ["Fehlende Tätigkeitsbeschreibung", "Im Antrag steht nicht, welche Aufgaben die Person übernimmt."],
      ["Bereits vergütete Tätigkeit", "Die Person erhält für ihre Tätigkeit schon Geld, zum Beispiel ein Honorar oder eine Aufwandspauschale."]
    ]
  }
];

const REG_BEARBEITUNGSSTAND = [
  ["Keine", "Es gibt keine inhaltliche Kürzung. Weniger Monate als beantragt können trotzdem vorkommen, siehe „Zahlen und Farben“."],
  ["Noch in Bearbeitung", "Der Antrag wird noch geprüft. Der Bewilligungsvorschlag ist deshalb noch leer."],
  ["Noch in Bearbeitung – vorläufig: …", "Die Prüfung läuft noch. Die genannten Gründe sind ein Zwischenstand und können sich ändern."],
  ["Vorläufig, Entscheidung steht noch aus", "Ein Bewilligungsvorschlag liegt vor, ist aber noch nicht endgültig."]
];

const REG_ZAHLEN_FARBEN = [
  ["Höchstens 11 Monate", "Je Person werden höchstens 11 Monate im Jahr berücksichtigt. Das zählt nicht als Kürzung. Beispiel: Aus 2 Personen mit 24 TNM werden 22 TNM, als Grund steht dort „Keine“."],
  [`<span style="color: #1E8A3C;">Grüne Zahl</span>`, "keine Kürzung"],
  [`<span style="color: #C93A3A;">Rote Zahl</span>`, "gekürzt, der Grund steht im Feld „Regulierungsgründe“"]
];

const REG_ABKUERZUNGEN = [
  ["TNM, TN-Monate", "Teilnehmermonate: Summe der Monate aller Engagierten. 2 Personen mit je 10 Monaten ergeben 20 TNM."],
  ["Pers. bean., TNM bean.", "beantragte Personen und Teilnehmermonate"],
  ["Pers. bew., TNM bew.", "Personen und Teilnehmermonate laut Bewilligungsvorschlag"],
  ["EA", "Ehrenamtliche, also engagierte Personen"],
  ["ASK", "Ausschlusskriterien"],
  ["DF", "Doppelförderung"],
  ["AK", "Altersklasse (Sport)"],
  ["AG", "Arbeitsgruppe"],
  ["VA, Groß-VA", "Veranstaltung, Großveranstaltung"],
  ["ÖA", "Öffentlichkeitsarbeit"],
  ["ÖZ", "Öffnungszeiten"],
  ["PB", "Projektbeschreibung"],
  ["TN", "Teilnehmende"],
  ["OT", "Ortsteil"],
  ["SHG", "Selbsthilfegruppe"],
  ["ZR", "Zeitraum"],
  ["tlw.", "teilweise"],
  ["berücks.", "berücksichtigt"],
  ["abzgl.", "abzüglich"],
  ["mtl., mon.", "monatlich"],
  ["wö., wöch.", "wöchentlich"]
];

function buildRegOverlayHTML() {
  const h3 = "font-size: 15px; font-weight: 600; color: #1B6E8C; margin: 28px 0 8px; scroll-margin-top: 12px;";
  const p = "font-size: 13.5px; color: #4A4640; line-height: 1.6; margin: 0 0 12px;";
  const chip = "padding: 7px 13px; background: #fff; color: #1B6E8C; border: 1px solid #C9DDE4; border-radius: 16px; font-size: 12.5px; font-weight: 600; font-family: inherit; cursor: pointer;";

  const gruende = REG_GRUENDE.map(function (g) {
    const punkte = g.punkte.map(function (e) {
      return `<li style="margin: 0 0 6px;"><strong style="color: #16232B; font-weight: 600;">${e[0]}:</strong> ${e[1]}</li>`;
    }).join("");
    return `
      <div style="background: #fff; border: 1px solid #EFEAE0; border-radius: 12px; padding: 16px 18px 10px; margin: 0 0 12px;">
        <h4 style="font-size: 14px; font-weight: 600; color: #16232B; margin: 0 0 6px;">${g.titel}</h4>
        <p style="${p} margin-bottom: 8px;">${g.text}</p>
        <ul style="font-size: 13.5px; color: #4A4640; line-height: 1.55; margin: 0; padding-left: 18px;">${punkte}</ul>
      </div>`;
  }).join("");

  const tabelle = function (eintraege, breite) {
    return `<table style="width: 100%; border-collapse: collapse; font-size: 13.5px; line-height: 1.5; color: #4A4640;"><tbody>` +
      eintraege.map(function (e) {
        return `<tr><th scope="row" style="width: ${breite}; text-align: left; vertical-align: top; padding: 7px 14px 7px 0; border-bottom: 1px solid #F0EBE0; font-weight: 600; color: #16232B;">${e[0]}</th><td style="vertical-align: top; padding: 7px 0; border-bottom: 1px solid #F0EBE0;">${e[1]}</td></tr>`;
      }).join("") + `</tbody></table>`;
  };

  return `
<div id="reg-overlay-backdrop" style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(22, 35, 43, 0.5); z-index: 9998; display: flex; align-items: center; justify-content: center; padding: 20px; box-sizing: border-box; font-family: 'Work Sans', -apple-system, 'Segoe UI', sans-serif;">
  <div id="reg-overlay-card" role="dialog" aria-modal="true" aria-labelledby="reg-overlay-title" style="background: #FDFCFA; border-radius: 20px; max-width: 640px; width: 100%; max-height: 85vh; box-shadow: 0 20px 60px rgba(0,0,0,0.2); box-sizing: border-box; display: flex; flex-direction: column; overflow: hidden;">
    <div style="padding: 32px 32px 16px; border-bottom: 1px solid #F0EBE0;">
      <h2 id="reg-overlay-title" style="font-size: 20px; font-weight: 600; color: #16232B; margin: 0 0 14px; letter-spacing: -0.01em;">Regulierungsgründe und Abkürzungen</h2>
      <div style="display: flex; flex-wrap: wrap; gap: 8px;">
        <button type="button" data-reg-ziel="reg-gruende" style="${chip}">Die vier Gründe</button>
        <button type="button" data-reg-ziel="reg-stand" style="${chip}">Bearbeitungsstand</button>
        <button type="button" data-reg-ziel="reg-zahlen" style="${chip}">Zahlen und Farben</button>
        <button type="button" data-reg-ziel="reg-abk" style="${chip}">Abkürzungen</button>
      </div>
    </div>
    <div id="reg-overlay-inhalt" tabindex="0" style="padding: 20px 32px; overflow-y: auto; flex: 1; outline: none;">
      <p style="${p}">Im Feld „Regulierungsgründe“ steht, warum der Bewilligungsvorschlag von der Beantragung abweicht. Vor dem Doppelpunkt steht die Art des Grundes, dahinter die Erläuterung. Mehrere Gründe sind durch ein Semikolon getrennt.</p>

      <h3 id="reg-gruende" style="${h3} margin-top: 20px;">Die vier Gründe</h3>
      ${gruende}

      <h3 id="reg-stand" style="${h3}">„Keine“ und Hinweise zum Bearbeitungsstand</h3>
      ${tabelle(REG_BEARBEITUNGSSTAND, "42%")}

      <h3 id="reg-zahlen" style="${h3}">Zahlen und Farben in der Liste</h3>
      ${tabelle(REG_ZAHLEN_FARBEN, "42%")}

      <h3 id="reg-abk" style="${h3}">Abkürzungen</h3>
      ${tabelle(REG_ABKUERZUNGEN, "34%")}
    </div>
    <div style="padding: 16px 32px 24px; border-top: 1px solid #F0EBE0;">
      <button id="reg-overlay-ok" type="button" style="width: 100%; padding: 13px; background: #1B6E8C; color: #fff; border: none; border-radius: 10px; font-size: 14px; font-weight: 600; font-family: inherit; cursor: pointer;">Schließen</button>
    </div>
  </div>
</div>
`;
}

function handleRegOverlayKeydown(e) {
  if (e.key === "Escape") closeRegOverlay();
}

function showRegOverlay() {
  ensureHelpOverlayFonts();
  closeHelpOverlay();
  if (document.getElementById("reg-overlay-backdrop")) return;
  const wrapper = document.createElement("div");
  wrapper.innerHTML = buildRegOverlayHTML();
  const backdrop = wrapper.firstElementChild;
  document.body.appendChild(backdrop);

  document.getElementById("reg-overlay-ok").addEventListener("click", closeRegOverlay);

  backdrop.querySelectorAll("[data-reg-ziel]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.getElementById(chip.getAttribute("data-reg-ziel")).scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  backdrop.addEventListener("click", function (e) {
    if (e.target === backdrop) closeRegOverlay();
  });

  document.addEventListener("keydown", handleRegOverlayKeydown);
  // Fokus aus dem Bericht (iframe) holen, damit Escape und Pfeiltasten im Overlay wirken
  document.getElementById("reg-overlay-inhalt").focus();
}

function closeRegOverlay() {
  const el = document.getElementById("reg-overlay-backdrop");
  if (el) el.remove();
  document.removeEventListener("keydown", handleRegOverlayKeydown);
}

function initRegButton() {
  const btn = document.createElement("button");
  btn.id = "reg-overlay-button";
  btn.setAttribute("aria-label", "Regulierungsgründe und Abkürzungen erklären");
  btn.title = "Regulierungsgründe und Abkürzungen";
  btn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" style="width: 21px; height: 21px;"><path d="M12 7v13"/><path d="M12 7c-1.5-2-4-3-9-3v13c5 0 7.5 1 9 3 1.5-2 4-3 9-3V4c-5 0-7.5 1-9 3z"/></svg>`;
  btn.style.cssText = "position: fixed; bottom: 64px; left: 132px; width: 48px; height: 48px; border-radius: 50%; background: #1B6E8C; color: #fff; border: none; display: flex; align-items: center; justify-content: center; cursor: pointer; box-shadow: 0 2px 8px rgba(0,0,0,0.15); z-index: 9997;";
  btn.addEventListener("click", showRegOverlay);
  document.body.appendChild(btn);
}

document.addEventListener("DOMContentLoaded", function () {
  initDownloadButton();
  initHelpButton();
  initRegButton();
  initPdfButton();
  showHelpOverlay();
});
