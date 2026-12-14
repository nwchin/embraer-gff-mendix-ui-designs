/* ============================================================================
   P0 · Admin (lite) — tent master data + audit trail, in-memory store (prototype only)
   ----------------------------------------------------------------------------
   P0 is NOT in the RFP or the Embraer deck; it comes from in-person conversations (Nick, 14 Dec 2026).
   User story: P0 creates and manages Tents, assigns P1 Logistic Monitors to them and can deactivate a tent.
   Tent attributes (PO to confirm): Code (unique, read-only after creation) · Name · Location · Site (3 CHAR, REQ_FUN_91 site list)
   · Type (FOE | Ferramenta de corte) · Presetters (cutting-tool tents only, TBD).
   Every change is logged: who, when, what (Mendix Audit Trail module: one AuditLine per changed member).
   INFERRED: the sample tents beyond the ones in master-data.js (F107/2), locations, the monitor pool,
   the P0 sample user, and what deactivation does downstream. State lives in sessionStorage; "Reiniciar dados" clears it.
   Mendix mapping: Tent entity (Code unique), association Tent_Monitor (reference set to the P1 user), Site enumeration/entity from REQ_FUN_91,
   Tent.Active boolean; audit = Audit Trail module (AuditLog / AuditLogLine) with the tent entity and its members tracked.
   ========================================================================== */
(function () {
  var P0 = window.P0 = {};
  var KEY = "gff.p0.state.v1";
  P0.me = { name: "Helena Duarte", badge: "140512" };
  P0.types = ["foe", "cutting"];
  P0.sites = function () { return (window.GFF_DATA && window.GFF_DATA.sites) || []; };
  P0.siteName = function (c) { var s = P0.sites().filter(function (x) { return x.code === c; })[0]; return s ? s.name : ""; };

  // P1 Logistic Monitors that can be assigned (IGA users with the P1 role). Fictional.
  P0.monitors = [
    { badge: "148203", name: "Mariana Costa", login: "mariana.costa" },
    { badge: "150912", name: "Paulo Andrade", login: "paulo.andrade" },
    { badge: "152340", name: "Larissa Cunha", login: "larissa.cunha" },
    { badge: "149844", name: "Otávio Brandão", login: "otavio.brandao" },
    { badge: "153088", name: "Renata Freitas", login: "renata.freitas" }
  ];
  P0.monitor = function (b) { return P0.monitors.filter(function (m) { return m.badge === b; })[0] || { badge: b, name: b, login: "" }; };

  var ADM = { name: "Helena Duarte", badge: "140512" }, ADM2 = { name: "Ricardo Menezes", badge: "146550" };
  function L(id, ts, user, tent, ev, member, o, n) { return { id: id, ts: ts, user: user, tent: tent, event: ev, member: member || "", oldV: o == null ? "" : o, newV: n == null ? "" : n }; }
  function seed() {
    return {
      tents: [
        { code: "F107/1", name: "Usinagem – Prédio F107", location: "Prédio F107", site: "EDM", type: "cutting", presetters: 2, active: true, monitors: ["148203"], created: "2026-03-02" },
        { code: "F107/2", name: "Usinagem – Prédio F107 (célula 2)", location: "Prédio F107", site: "EDM", type: "cutting", presetters: 1, active: false, monitors: ["148203"], created: "2026-03-09" },
        { code: "F055/1", name: "Usinagem – Prédio F55", location: "Prédio F55", site: "SJK", type: "cutting", presetters: 2, active: true, monitors: ["150912"], created: "2026-03-02" },
        { code: "L210/1", name: "Tenda FOE – Hangar F55", location: "Hangar F55", site: "EDM", type: "foe", presetters: 0, active: true, monitors: ["152340", "149844"], created: "2026-03-16" },
        { code: "K330/1", name: "Kits do setor – Montagem estrutural", location: "Montagem estrutural", site: "GPX", type: "foe", presetters: 0, active: true, monitors: [], created: "2026-04-06" }
      ],
      audit: [
        L(1, "2026-03-02T09:12:00", ADM, "F107/1", "create"),
        L(2, "2026-03-02T09:20:00", ADM, "F107/1", "assign", "monitors", "", "Mariana Costa"),
        L(3, "2026-03-09T14:05:00", ADM, "F107/2", "create"),
        L(4, "2026-03-09T14:11:00", ADM, "F107/2", "assign", "monitors", "", "Mariana Costa"),
        L(5, "2026-03-02T09:30:00", ADM2, "F055/1", "create"),
        L(6, "2026-03-02T09:34:00", ADM2, "F055/1", "assign", "monitors", "", "Paulo Andrade"),
        L(7, "2026-03-16T10:40:00", ADM, "L210/1", "create"),
        L(8, "2026-03-16T10:48:00", ADM, "L210/1", "assign", "monitors", "", "Larissa Cunha"),
        L(9, "2026-05-12T16:22:00", ADM, "L210/1", "assign", "monitors", "", "Otávio Brandão"),
        L(10, "2026-04-06T08:55:00", ADM, "K330/1", "create"),
        L(11, "2026-06-18T11:03:00", ADM, "F107/1", "change", "name", "Usinagem – F107", "Usinagem – Prédio F107"),
        L(12, "2026-09-21T15:47:00", ADM2, "F107/1", "change", "presetters", "1", "2"),
        L(13, "2026-10-05T13:10:00", ADM, "L210/1", "change", "location", "Hangar 55", "Hangar F55"),
        L(14, "2026-11-23T17:30:00", ADM, "F107/2", "deactivate", "active", "true", "false")
      ],
      next: 15
    };
  }
  var state;
  function load() { try { state = JSON.parse(sessionStorage.getItem(KEY) || "null"); } catch (e) { state = null; } if (!state) state = seed(); }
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
    t.monitors.forEach(function (b) { log(code, "assign", "monitors", "", P0.monitor(b).name); });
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
  P0.setMonitors = function (code, badges) {
    var t = P0.tent(code);
    t.monitors.filter(function (b) { return badges.indexOf(b) < 0; }).forEach(function (b) { log(code, "unassign", "monitors", P0.monitor(b).name, ""); });
    badges.filter(function (b) { return t.monitors.indexOf(b) < 0; }).forEach(function (b) { log(code, "assign", "monitors", "", P0.monitor(b).name); });
    t.monitors = badges.slice(); save();
  };
  P0.setActive = function (code, on, reason) {
    var t = P0.tent(code); t.active = on;
    log(code, on ? "reactivate" : "deactivate", "active", on ? "false" : "true", on ? "true" : "false");
    if (reason) state.audit[state.audit.length - 1].reason = reason;
    save();
  };
})();
