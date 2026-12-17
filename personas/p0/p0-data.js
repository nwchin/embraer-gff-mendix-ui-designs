/* ============================================================================
   P0 · Admin (lite) — tent master data + audit trail, in-memory store (prototype only)
   ----------------------------------------------------------------------------
   P0 is NOT in the RFP or the Embraer deck; it comes from in-person conversations (Nick, 14 Dec 2026).
   User story: P0 creates and manages Tents, assigns P1 Logistic Monitors to them and can deactivate a tent.
   Tent attributes (PO to confirm): Code (unique, read-only after creation) · Name · Location · Site (3 CHAR, REQ_FUN_91 site list)
   · Type (FOE | Ferramenta de corte) · Presetters (cutting-tool tents only, TBD).
   Every change to the Tent itself is logged: who, when, what (Mendix Audit Trail module: one AuditLine per changed member).
   User<->Tent assignment is many-to-many and is NOT logged in the tent audit log (Nick, 16 Dec 2026): it lives in its own
   association, which the Audit Trail configuration does not track.
   P1 accounts: SSO is not available yet, so the pool is 2 DEMO accounts (local logins, no IGA/SSO).
   INFERRED: the sample tents beyond the ones in master-data.js (F107/2), locations, the monitor pool,
   the P0 sample user, and what deactivation does downstream. State lives in sessionStorage; "Reiniciar dados" clears it.
   Mendix mapping: Tent entity (Code unique), association Tent_Monitor (reference set to the P1 user), Site enumeration/entity from REQ_FUN_91,
   Tent.Active boolean; audit = Audit Trail module (AuditLog / AuditLogLine) with the tent entity and its members tracked.
   ========================================================================== */
(function () {
  var P0 = window.P0 = {};
  var KEY = "gff.p0.state.v2";
  P0.me = { name: "Helena Duarte", badge: "140512" };
  P0.types = ["foe", "cutting"];
  P0.sites = function () { return (window.GFF_DATA && window.GFF_DATA.sites) || []; };
  P0.siteName = function (c) { var s = P0.sites().filter(function (x) { return x.code === c; })[0]; return s ? s.name : ""; };

  // P1 Logistic Monitors. SSO/IGA is not available, so these are the 2 demo/test accounts (fictional, local logins).
  P0.monitors = [
    { badge: "900001", name: "Monitor Demo 1", login: "p1.demo1", demo: true },
    { badge: "900002", name: "Monitor Demo 2", login: "p1.demo2", demo: true }
  ];
  P0.monitor = function (b) { return P0.monitors.filter(function (m) { return m.badge === b; })[0] || { badge: b, name: b, login: "" }; };

  var ADM = { name: "Helena Duarte", badge: "140512" }, ADM2 = { name: "Ricardo Menezes", badge: "146550" };
  function L(id, ts, user, tent, ev, member, o, n) { return { id: id, ts: ts, user: user, tent: tent, event: ev, member: member || "", oldV: o == null ? "" : o, newV: n == null ? "" : n }; }
  function seed() {
    return {
      tents: [
        { code: "F107/1", name: "Usinagem – Prédio F107", location: "Prédio F107", site: "EDM", type: "cutting", presetters: 2, active: true, monitors: ["900001", "900002"], created: "2026-03-02" },
        { code: "F107/2", name: "Usinagem – Prédio F107 (célula 2)", location: "Prédio F107", site: "EDM", type: "cutting", presetters: 1, active: false, monitors: ["900001"], created: "2026-03-09" },
        { code: "F055/1", name: "Usinagem – Prédio F55", location: "Prédio F55", site: "SJK", type: "cutting", presetters: 2, active: true, monitors: ["900002"], created: "2026-03-02" },
        { code: "L210/1", name: "Tenda FOE – Hangar F55", location: "Hangar F55", site: "EDM", type: "foe", presetters: 0, active: true, monitors: ["900001"], created: "2026-03-16" },
        { code: "K330/1", name: "Kits do setor – Montagem estrutural", location: "Montagem estrutural", site: "GPX", type: "foe", presetters: 0, active: true, monitors: [], created: "2026-04-06" }
      ],
      audit: [
        L(1, "2026-03-02T09:12:00", ADM, "F107/1", "create"),
        L(3, "2026-03-09T14:05:00", ADM, "F107/2", "create"),
        L(5, "2026-03-02T09:30:00", ADM2, "F055/1", "create"),
        L(7, "2026-03-16T10:40:00", ADM, "L210/1", "create"),
        L(10, "2026-04-06T08:55:00", ADM, "K330/1", "create"),
        L(11, "2026-06-18T11:03:00", ADM, "F107/1", "change", "name", "Usinagem – F107", "Usinagem – Prédio F107"),
        L(12, "2026-09-21T15:47:00", ADM2, "F107/1", "change", "presetters", "1", "2"),
        L(13, "2026-10-05T13:10:00", ADM, "L210/1", "change", "location", "Hangar 55", "Hangar F55"),
        L(14, "2026-11-23T17:30:00", ADM, "F107/2", "deactivate", "active", "true", "false")
      ],
      reasons: [
        { code: "PROD", desc: "Produção / usinagem de peça", user: "Helena Duarte", created: "2026-03-02", updated: "2026-03-02" },
        { code: "SETUP", desc: "Setup ou preparação de máquina", user: "Helena Duarte", created: "2026-03-02", updated: "2026-06-18" },
        { code: "TESTE", desc: "Teste / try-out de ferramenta", user: "Ricardo Menezes", created: "2026-03-09", updated: "2026-03-09" },
        { code: "MANUT", desc: "Manutenção de máquina", user: "Helena Duarte", created: "2026-04-06", updated: "2026-04-06" },
        { code: "TREIN", desc: "Treinamento", user: "Ricardo Menezes", created: "2026-05-11", updated: "2026-09-21" },
        { code: "OUTRO", desc: "Outro", user: "Helena Duarte", created: "2026-03-02", updated: "2026-03-02" }
      ],
      next: 15
    };
  }
  var state;
  function load() { try { state = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { state = null; } if (!state) state = seed(); if (!state.reasons) state.reasons = seed().reasons; }
  function save() { try { sessionStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
  load();
  P0.reset = function () { sessionStorage.removeItem(KEY); load(); };
  // Prototype-bar switch: makes "create" fail the unique-Code check (failure states live behind the bar, no hard validation)
  P0.dupSim = function (v) { try { if (v === undefined) return sessionStorage.getItem("gff.p0.dup") === "1"; sessionStorage.setItem("gff.p0.dup", v ? "1" : "0"); } catch (e) { /* ignore */ } return false; };

  P0.tents = function () { return state.tents; };
  P0.tent = function (c) { return state.tents.filter(function (x) { return x.code === c; })[0]; };
  P0.audit = function (c) { return state.audit.filter(function (a) { return a.tent === c; }).sort(function (a, b) { return a.ts < b.ts ? 1 : -1; }); };
  function nowIso() { var d = new Date(), z = function (n) { return (n < 10 ? "0" : "") + n; }; return "2026-12-14T" + z(d.getHours()) + ":" + z(d.getMinutes()) + ":" + z(d.getSeconds()); }
  function log(tent, ev, member, o, n) { state.audit.push(L(state.next++, nowIso(), P0.me, tent, ev, member, o, n)); }
  var FIELDS = ["name", "location", "site", "type", "presetters"];   // Code is never editable

  // Create. Returns { ok:false, reason:"dup" } when the Code already exists (or the prototype-bar failure switch is on)
  P0.create = function (d) {
    var code = (d.code || "").trim().toUpperCase() || "NOVA/1";
    if (P0.tent(code) || P0.dupSim()) return { ok: false, reason: "dup", code: code };
    var t = { code: code, name: d.name || code, location: d.location || "", site: d.site || "", type: d.type || "cutting", presetters: d.type === "foe" ? 0 : (+d.presetters || 0), active: true, monitors: (d.monitors || []).slice(), created: nowIso().slice(0, 10) };
    state.tents.unshift(t);
    log(code, "create");
    save();
    return { ok: true, tent: t };
  };
  // Update: one audit line per changed member (Mendix Audit Trail behaviour). Returns the number of changed members.
  P0.update = function (code, d) {
    var t = P0.tent(code), n = 0;
    FIELDS.forEach(function (f) {
      if (!(f in d)) return;
      var nv = f === "presetters" ? (+d[f] || 0) : d[f];
      if (String(t[f]) !== String(nv)) { log(code, "change", f, t[f], nv); t[f] = nv; n++; }
    });
    save();
    return n;
  };
  // Many-to-many User<->Tent. Both sides write the same association; neither writes to the tent audit log.
  P0.setMonitors = function (code, badges) { P0.tent(code).monitors = badges.slice(); save(); };
  P0.tentsOf = function (badge) { return state.tents.filter(function (x) { return x.monitors.indexOf(badge) >= 0; }).map(function (x) { return x.code; }); };
  P0.setTentsOf = function (badge, codes) {
    state.tents.forEach(function (x) {
      var has = x.monitors.indexOf(badge) >= 0, want = codes.indexOf(x.code) >= 0;
      if (want && !has) x.monitors.push(badge); else if (!want && has) x.monitors = x.monitors.filter(function (b) { return b !== badge; });
    });
    save();
  };
  // Loan reasons (not in the RFP; modelled on CDU-U04 Motivos da Troca): Code (max 5, unique, read-only once saved) + Description (max 100)
  // + user / created / updated (U04 RN01). Delete is a hard delete after a confirmation, as in U04 A03.
  P0.reasons = function () { return state.reasons; };
  P0.reason = function (c) { return state.reasons.filter(function (x) { return x.code === c; })[0]; };
  P0.today = function () { return nowIso().slice(0, 10); };
  P0.addReason = function (code, desc) {
    code = (code || "").trim().toUpperCase().slice(0, 5) || "NOVO";
    if (P0.reason(code) || P0.dupSim()) return { ok: false, code: code };
    var r = { code: code, desc: (desc || "").trim().slice(0, 100), user: P0.me.name, created: P0.today(), updated: P0.today() };
    state.reasons.unshift(r); save(); return { ok: true, reason: r };
  };
  P0.editReason = function (code, desc) { var r = P0.reason(code); r.desc = desc.trim().slice(0, 100); r.user = P0.me.name; r.updated = P0.today(); save(); };
  P0.deleteReason = function (code) { state.reasons = state.reasons.filter(function (x) { return x.code !== code; }); save(); };
  P0.setActive = function (code, on, reason) {
    var t = P0.tent(code); t.active = on;
    log(code, on ? "reactivate" : "deactivate", "active", on ? "false" : "true", on ? "true" : "false");
    if (reason) state.audit[state.audit.length - 1].reason = reason;
    save();
  };
})();
