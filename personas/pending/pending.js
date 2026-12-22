/* First sign-in · pending access. Registers the login request for the signed-in user (shows up in P1 "Solicitações de acesso"),
   and adds the prototype bar controls. Prototype only. */
(function () {
  var I = window.GFF_I18N, t = function (k, v) { return I.t(k, v); }, P1 = window.P1;
  var KEY = "gff.pending.level", NEW = { badge: "160901", name: "Gustavo Henrique Lima", login: "gustavo.lima" };
  var level = "machining"; try { level = sessionStorage.getItem(KEY) || level; } catch (e) { /* ignore */ }

  function el(tag, attrs, kids) { var n = document.createElement(tag); Object.keys(attrs || {}).forEach(function (k) { if (k === "text") n.textContent = attrs[k]; else if (k === "class") n.className = attrs[k]; else n.setAttribute(k, attrs[k]); }); (kids || []).forEach(function (c) { n.appendChild(c); }); return n; }

  function bar() {
    var note = el("span", { "class": "gff-pending-note" });
    var sel = el("select", { "class": "gff-proto-select", "aria-label": t("pending.proto.user") });
    function fill() { sel.innerHTML = ""; P1.levels.forEach(function (l) { var o = el("option", { value: l, text: t("p1.level." + l) }); if (l === level) o.selected = true; sel.appendChild(o); }); }
    function paint() {
      var u = P1.find(NEW.badge);
      note.textContent = u && u.tents.length ? t("pending.proto.assigned", { name: NEW.name }) : t("pending.proto.created", { name: NEW.name, badge: NEW.badge });
    }
    sel.addEventListener("change", function () { level = sel.value; try { sessionStorage.setItem(KEY, level); } catch (e) { /* ignore */ } P1.request(NEW.badge, NEW.name, NEW.login, level); paint(); });
    var open = el("a", { "class": "gff-proto-link", href: "../p1/index.html", text: t("pending.proto.openP1") });
    var reset = el("button", { type: "button", "class": "gff-proto-btn", text: t("pending.proto.reset") });
    reset.addEventListener("click", function () { P1.reset(); location.reload(); });
    var hide = el("button", { type: "button", "class": "gff-proto-icon", text: "×", "aria-label": "×" });
    var b = el("div", { "class": "gff-proto-bar", role: "region" }, [el("span", { "class": "gff-proto-tag", text: t("proto.bar.label") }), sel, note, open, reset, el("a", { "class": "gff-proto-link", href: "../../index.html", text: t("proto.bar.hub") }), hide]);
    hide.addEventListener("click", function () { b.classList.add("is-hidden"); });
    fill(); paint(); document.body.appendChild(b);
    I.onChange(function () { b.querySelector(".gff-proto-tag").textContent = t("proto.bar.label"); open.textContent = t("pending.proto.openP1"); reset.textContent = t("pending.proto.reset"); b.querySelector("a:last-of-type").textContent = t("proto.bar.hub"); fill(); paint(); });
  }

  function langSwitch() {
    var host = document.getElementById("gff-lang");
    host.appendChild(el("span", { "class": "mx-icon-lined mx-icon-globe", "aria-hidden": "true" }));
    I.supported.forEach(function (l) {
      var b = el("button", { type: "button", "class": "gff-lang-btn", "data-lang": l, "data-i18n-attr": "title:" + (l === "en" ? "app.lang.en" : "app.lang.pt") }, [el("span", { "data-i18n": l === "en" ? "app.lang.short.en" : "app.lang.short.pt" })]);
      b.addEventListener("click", function () { I.setLang(l); }); host.appendChild(b);
    });
    function mark() { Array.prototype.forEach.call(host.querySelectorAll(".gff-lang-btn"), function (b) { b.setAttribute("aria-pressed", String(b.dataset.lang === I.lang)); }); }
    mark(); I.onChange(mark);
  }

  document.addEventListener("DOMContentLoaded", function () {
    langSwitch();
    // Signing in with SSO creates the login request (once; a rejected user who signs in again creates a new one)
    if (!P1.find(NEW.badge)) P1.request(NEW.badge, NEW.name, NEW.login, level);
    I.apply(document); document.title = t("pending.title") + " · GFF";
    I.onChange(function () { document.title = t("pending.title") + " · GFF"; });
    bar();
  });
})();
