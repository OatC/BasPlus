/* BAS+ Prototype — Front-end only. No backend, no DB, no login.
   Context is simulated via demo panel. Rules R1,R2,R4,R5 auto-change screens (Section 3b). */
(function(){
  "use strict";

  // ---------- i18n (EN / BM) — Section 3c ----------
  const STR = {
    en: { brandSub:"UTM Shuttle • Skudai", s1Title:"Before we start", s1Sub:"We need 3 permissions. You can change them later.",
      permLoc:"Location", permLocWhy:"To know your stop and show the correct ETA.", reasonShown:"Reason shown ✓",
      permBle:"Bluetooth", permBleWhy:"To detect your bus within 10 m and open your pass.",
      permNotif:"Notifications", permNotifWhy:"To alert you 5 minutes before the bus arrives. Once only.",
      allowAll:"Allow all", notNow:"Not now — use manually", a11yNote:"Contrast 16.1:1 • Buttons 48 dp • Screen-reader labels on",
      s2Title:"Next bus", arrivalTitle:"Your bus arrives soon", min:"min", snooze1h:"Snooze 1 hour", notToday:"Not taking bus today",
      mapTitle:"Map", walkToStop:"Walk to stop — 80 m", walkHint:"Shown automatically when you are walking (R4).",
      showPass:"Show bus pass", whyAlert:"Why this alert?",
      s3Title:"Bus pass", offlineOk:"Offline OK ✓", showToDriver:"Show this to the driver", closePass:"✕ Close pass", backToNext:"← Back to next bus",
      closeNote:"Close is 48 dp, always visible. Back button never blocked.",
      s4Title:"Offline", noConn:"No connection", lastEta:"Last known ETA", passStillWorks:"Your bus pass still works", cachedQr:"Cached QR available offline.",
      showCached:"Show cached pass", retry:"Retry",
      s5Title:"Why this alert?", evidence:"Evidence", whatNext:"What happens next?", whatNextText:"We will not repeat this alert. Next check in 10 min or if ETA changes >2 min.",
      s6Title:"Settings", alertsToday:"Alerts today", notifOn:"Notifications on", language:"Language / Bahasa", privacy:"Privacy",
      privacyText:"Location kept 30 days (was 6 months). Share with operator: OFF (opt-in only).", shareOptIn:"Share with bus operator (opt-in)",
      deleteData:"Delete my data", deleteConfirm:"Are you sure? This deletes location history. Tap again to confirm.", deleteConfirmBtn:"Yes, delete now",
      demoTitle:"Demo panel", demoSub:"Move sliders / tap buttons. Screens react automatically (R1, R2, R4, R5). No backend.",
      etaLabel:"ETA (minutes)", freshLabel:"Location age (seconds)", confLabel:"Confidence", locLabel:"Student location",
      ruleLog:"Rule log (auto)", howTo:"How to test (30 seconds)",
      step1:"Set ETA to 3 → arrival banner appears (R2).", step2:"Tap “BLE: Bus nearby? Yes” → bus pass opens (R1).",
      step3:"Tap “Network: Offline” → offline screen (R5).", step4:"Set Location = Walking → walking arrow (R4)." },
    bm: { brandSub:"Bas UTM • Skudai", s1Title:"Sebelum kita mula", s1Sub:"Kami perlukan 3 kebenaran. Anda boleh tukar kemudian.",
      permLoc:"Lokasi", permLocWhy:"Untuk tahu hentian anda dan tunjuk ETA yang betul.", reasonShown:"Sebab ditunjuk ✓",
      permBle:"Bluetooth", permBleWhy:"Untuk kesan bas anda dalam 10 m dan buka pas anda.",
      permNotif:"Notifikasi", permNotifWhy:"Untuk beri amaran 5 minit sebelum bas tiba. Sekali sahaja.",
      allowAll:"Benarkan semua", notNow:"Bukan sekarang — guna manual", a11yNote:"Kontras 16.1:1 • Butang 48 dp • Label pembaca skrin aktif",
      s2Title:"Bas seterusnya", arrivalTitle:"Bas anda akan tiba", min:"min", snooze1h:"Tangguh 1 jam", notToday:"Tidak naik bas hari ini",
      mapTitle:"Peta", walkToStop:"Jalan ke hentian — 80 m", walkHint:"Ditunjuk automatik apabila anda berjalan (R4).",
      showPass:"Tunjuk pas bas", whyAlert:"Kenapa amaran ini?",
      s3Title:"Pas bas", offlineOk:"Luar talian OK ✓", showToDriver:"Tunjuk kepada pemandu", closePass:"✕ Tutup pas", backToNext:"← Kembali ke bas seterusnya",
      closeNote:"Tutup ialah 48 dp, sentiasa kelihatan. Butang kembali tidak disekat.",
      s4Title:"Luar talian", noConn:"Tiada sambungan", lastEta:"ETA terakhir diketahui", passStillWorks:"Pas bas anda masih berfungsi", cachedQr:"QR tersimpan tersedia luar talian.",
      showCached:"Tunjuk pas tersimpan", retry:"Cuba lagi",
      s5Title:"Kenapa amaran ini?", evidence:"Bukti", whatNext:"Apa seterusnya?", whatNextText:"Kami tidak akan ulangi amaran ini. Semakan seterusnya dalam 10 minit atau jika ETA berubah >2 minit.",
      s6Title:"Tetapan", alertsToday:"Amaran hari ini", notifOn:"Notifikasi aktif", language:"Bahasa / Language", privacy:"Privasi",
      privacyText:"Lokasi disimpan 30 hari (dulu 6 bulan). Kongsi dengan operator: MATI (opt-in sahaja).", shareOptIn:"Kongsi dengan operator bas (opt-in)",
      deleteData:"Padam data saya", deleteConfirm:"Pasti? Ini memadam sejarah lokasi. Ketik lagi untuk sahkan.", deleteConfirmBtn:"Ya, padam sekarang",
      demoTitle:"Panel demo", demoSub:"Gerakkan slider / ketik butang. Skrin bertindak automatik (R1, R2, R4, R5). Tiada backend.",
      etaLabel:"ETA (minit)", freshLabel:"Umur lokasi (saat)", confLabel:"Keyakinan", locLabel:"Lokasi pelajar",
      ruleLog:"Log peraturan (auto)", howTo:"Cara uji (30 saat)",
      step1:"Tetapkan ETA kepada 3 → banner tiba muncul (R2).", step2:"Ketik “BLE: Bas berdekatan? Ya” → pas bas dibuka (R1).",
      step3:"Ketik “Rangkaian: Luar talian” → skrin luar talian (R5).", step4:"Tetapkan Lokasi = Berjalan → anak panah berjalan (R4)." }
  };
  let lang = "en";
  function applyLang(l){
    lang = l;
    document.getElementById("htmlRoot").lang = (l==="bm" ? "ms" : "en");
    document.querySelectorAll("[data-i18n]").forEach(el=>{
      const k = el.getAttribute("data-i18n");
      if(STR[l][k]) el.textContent = STR[l][k];
    });
    document.getElementById("langEn").classList.toggle("is-active", l==="en");
    document.getElementById("langBm").classList.toggle("is-active", l==="bm");
    document.getElementById("langEn").setAttribute("aria-pressed", l==="en");
    document.getElementById("langBm").setAttribute("aria-pressed", l==="bm");
    document.querySelectorAll('input[name="lang"]').forEach(r=>{ r.checked = (r.value===l); });
    render();
  }
  document.getElementById("langEn").addEventListener("click", ()=>applyLang("en"));
  document.getElementById("langBm").addEventListener("click", ()=>applyLang("bm"));
  document.querySelectorAll('input[name="lang"]').forEach(r=>r.addEventListener("change", ()=>applyLang(r.value)));

  // ---------- Navigation ----------
  const screens = ["screen-permission","screen-nextbus","screen-pass","screen-offline","screen-why","screen-settings"];
  function go(id){
    screens.forEach(s=>document.getElementById(s).classList.toggle("is-active", s===id));
    document.getElementById("main").scrollIntoView({behavior:"smooth", block:"nearest"});
  }
  document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click", ()=>go(b.getAttribute("data-go"))));
  document.getElementById("allowAllBtn").addEventListener("click", ()=>{ log("Permissions allowed (with reasons). → Next bus"); go("screen-nextbus"); });
  document.getElementById("notNowBtn").addEventListener("click", ()=>{ log("Permissions deferred — manual mode. → Next bus"); go("screen-nextbus"); });
  document.getElementById("showPassBtn").addEventListener("click", ()=>go("screen-pass"));
  document.getElementById("closePassBtn").addEventListener("click", ()=>{ log("Bus pass closed via Close button (IP2)."); go("screen-nextbus"); });
  document.getElementById("cachedPassBtn").addEventListener("click", ()=>go("screen-pass"));
  document.getElementById("retryBtn").addEventListener("click", ()=>{ if(state.online){ go("screen-nextbus"); log("Retry: back online → Next bus"); } else { log("Retry: still offline."); } });

  // ---------- State (simulated context) ----------
  const state = { eta:4, fresh:8, conf:"high", loc:"stop", ble:false, online:true, battery:80, snooze:false, notif:true, lastAlertEta:null, lastAlertTime:0 };
  const $ = id => document.getElementById(id);

  function freshness(){
    if(state.loc==="unknown" || state.fresh>30) return {label: lang==="bm"?"Usang / Tidak diketahui":"Stale / Unknown", cls:"chip-err", ok:false};
    if(state.fresh>15) return {label: lang==="bm"?"Sederhana":"Medium", cls:"chip-warn", ok:true};
    return {label: lang==="bm"?"Segar":"Fresh", cls:"chip-ok", ok:true};
  }
  function confLabel(){ return state.conf.charAt(0).toUpperCase()+state.conf.slice(1); }
  function fmtAge(s){ return s<60 ? s+" s" : Math.round(s/60)+" min"; }

  function log(msg){
    const ul = $("ruleLogList");
    const li = document.createElement("li");
    li.textContent = new Date().toLocaleTimeString()+" — "+msg;
    ul.prepend(li);
    while(ul.children.length>8) ul.lastChild.remove();
  }

  // ---------- Rules engine (IP2 priority: R1 > R5 > R2 > R3 > R4) ----------
  // R1 Boarding: BLE nearby -> open pass (suppresses others)
  // R5 Offline/Snooze/Battery: -> offline screen / pause alerts
  // R2 Arrival: ETA<=5 + fresh + conf!=low -> ONE banner (no 30s repeat; snooze 10 min or ETA change >2)
  // R3 Missed: (simulated via ETA jump) -> one notice (kept in log; banner reuse)
  // R4 Walking: walking + ETA>5 -> walking arrow
  function render(){
    // outputs
    $("etaOut").textContent = state.eta;
    $("freshOut").textContent = state.fresh;
    $("etaValue").textContent = state.eta;
    $("etaRange").value = state.eta; $("freshRange").value = state.fresh;
    $("confSelect").value = state.conf; $("locSelect").value = state.loc;

    const f = freshness();
    $("etaConfidence").textContent = (lang==="bm"?"Keyakinan: ":"Confidence: ")+confLabel()+" • "+(lang==="bm"?"Dikemas kini ":"Updated ")+fmtAge(state.fresh)+(lang==="bm"?" lalu":" ago");
    const chip = $("freshChip"); chip.className = "chip "+f.cls; chip.textContent = (f.ok?"✓ ":"! ")+f.label;

    // network badge
    const nb = $("netBadge");
    nb.textContent = state.online ? "● Online" : "● Offline";
    nb.className = "badge "+(state.online?"badge-ok":"badge-err");

    // buttons
    $("bleBtn").textContent = "BLE: Bus nearby? "+(state.ble?"Yes":"No");
    $("bleBtn").setAttribute("aria-pressed", state.ble);
    $("netBtn").textContent = "Network: "+(state.online?"Online":"Offline");
    $("netBtn").setAttribute("aria-pressed", state.online);
    $("batteryBtn").textContent = "Battery: "+state.battery+"%";
    $("batteryBtn").setAttribute("aria-pressed", state.battery<15);
    $("snoozeBtn").textContent = "Snooze today: "+(state.snooze?"On":"Off");
    $("snoozeBtn").setAttribute("aria-pressed", state.snooze);
    $("snoozeToggle").checked = state.snooze;
    $("notifToggle").checked = state.notif;

    // offline note
    $("offlineNote").textContent = (lang==="bm"?"Kemas kini terakhir ":"Last update ")+fmtAge(state.fresh)+(lang==="bm"?" lalu. ETA mungkin salah.":" ago. ETA may be wrong.");
    $("offlineEta").textContent = state.eta+" min";
    $("offlineSeen").textContent = (lang==="bm"?"Terakhir dilihat ":"Last seen ")+fmtAge(state.fresh)+(lang==="bm"?" lalu":" ago");

    // why screen
    $("whyTitle").textContent = (lang==="bm"?"Amaran: “Bas dalam ":"Alert: “Bus in ")+state.eta+(lang==="bm"?" minit”":" minutes”");
    $("whyRule").textContent = "Rule R2 — "+(lang==="bm"?"dicetus sekali.":"fired once.");
    $("whyEvidence").innerHTML =
      "<li>ETA "+state.eta+" min (≤5 min) ✓</li>"+
      "<li>"+(lang==="bm"?"Lokasi: ":"Location: ")+$("locSelect").selectedOptions[0].text+", "+confLabel()+", "+fmtAge(state.fresh)+" ✓</li>"+
      "<li>"+(lang==="bm"?"Bas berdekatan: ":"Bus nearby: ")+(state.ble?"Yes":"No")+"</li>"+
      "<li>"+(lang==="bm"?"Rangkaian: ":"Network: ")+(state.online?"Online":"Offline")+"</li>";

    // ---- AUTO RULES (no tap needed) ----
    // R5 highest after R1: offline or snooze or low battery -> offline/snooze state
    if(!state.online){
      if(!$("screen-offline").classList.contains("is-active") && !$("screen-pass").classList.contains("is-active")){
        go("screen-offline"); log("R5 OFFLINE: Network offline → Offline screen (auto).");
      }
      $("arrivalBanner").hidden = true;
      return;
    }
    if(state.snooze || !state.notif){
      $("arrivalBanner").hidden = true;
      $("walkingBox").hidden = true;
      return; // snooze suppresses R2-R4 (student control wins)
    }
    if(state.battery<15){
      $("arrivalBanner").hidden = true;
      log("R5 LOW BATTERY: GPS paused. Alerts paused.");
      return;
    }
    // R1: BLE -> open pass
    if(state.ble){
      if(!$("screen-pass").classList.contains("is-active")){ go("screen-pass"); log("R1 BOARDING: BLE detected → Bus pass opened (auto)."); }
      $("arrivalBanner").hidden = true;
      return;
    }
    // R2: arrival once (no 30s repeat)
    const now = Date.now();
    const etaChanged = state.lastAlertEta===null || Math.abs(state.eta-state.lastAlertEta)>2;
    const snoozed = (now - state.lastAlertTime) < 10*60*1000 && !etaChanged;
    if(state.eta<=5 && f.ok && state.conf!=="low" && state.loc!=="unknown" && !snoozed){
      $("arrivalBanner").hidden = false;
      $("arrivalText").textContent = state.eta+" min";
      if(state.lastAlertEta!==state.eta){ log("R2 ARRIVAL: ETA ≤5 min → ONE banner (no repeat)."); state.lastAlertEta=state.eta; state.lastAlertTime=now; }
    } else {
      $("arrivalBanner").hidden = true;
    }
    // R4: walking arrow
    $("walkingBox").hidden = !(state.loc==="walking" && state.eta>5);
    if(state.loc==="walking" && state.eta>5 && !$("walkingBox").dataset.logged){ $("walkingBox").dataset.logged="1"; log("R4 WALKING: Walking + ETA>5 → Walking arrow shown (auto)."); }
    if(!(state.loc==="walking" && state.eta>5)) $("walkingBox").dataset.logged="";
  }

  // ---------- Demo panel wiring ----------
  $("etaRange").addEventListener("input", e=>{ state.eta=+e.target.value; render(); });
  $("freshRange").addEventListener("input", e=>{ state.fresh=+e.target.value; render(); });
  $("confSelect").addEventListener("change", e=>{ state.conf=e.target.value; render(); });
  $("locSelect").addEventListener("change", e=>{ state.loc=e.target.value; render(); });
  $("bleBtn").addEventListener("click", ()=>{ state.ble=!state.ble; render(); });
  $("netBtn").addEventListener("click", ()=>{ state.online=!state.online; render(); });
  $("batteryBtn").addEventListener("click", ()=>{ state.battery = state.battery<15?80:10; render(); });
  $("snoozeBtn").addEventListener("click", ()=>{ state.snooze=!state.snooze; render(); });
  $("snoozeToggle").addEventListener("change", e=>{ state.snooze=e.target.checked; render(); });
  $("notifToggle").addEventListener("change", e=>{ state.notif=e.target.checked; render(); });

  // Undo in ≤2 taps (1 tap): snooze / not today from banner or why screen
  function snoozeOnce(src){ state.snooze=true; state.lastAlertTime=Date.now(); render(); log("Undo (1 tap): Snoozed 1 hour from "+src+". Alerts paused."); }
  $("bannerSnooze").addEventListener("click", ()=>snoozeOnce("banner"));
  $("whySnooze").addEventListener("click", ()=>snoozeOnce("why screen"));
  $("bannerNotToday").addEventListener("click", ()=>{ state.snooze=true; render(); log("Undo (1 tap): Not taking bus today. Alerts off until midnight."); go("screen-settings"); });
  $("whyNotToday").addEventListener("click", ()=>{ state.snooze=true; render(); log("Undo (1 tap): Not taking bus today."); go("screen-settings"); });

  // Delete (IP3) — two-step confirm
  let armed=false;
  $("deleteBtn").addEventListener("click", ()=>{ armed=true; $("deleteMsg").hidden=false; $("deleteConfirmBtn").hidden=false; $("deleteBtn").hidden=true; });
  $("deleteConfirmBtn").addEventListener("click", ()=>{ armed=false; $("deleteMsg").hidden=true; $("deleteConfirmBtn").hidden=true; $("deleteBtn").hidden=false; log("Delete-my-data confirmed (demo: local only). Location history cleared."); alert(lang==="bm"?"Data dipadam (demo).":"Data deleted (demo)."); });

  // Init
  render();
  log("Prototype ready. Front-end only — no backend.");
})();
