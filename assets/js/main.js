/* Renders the page from window.PORTFOLIO (assets/js/content.js)
 * and wires up the mobile menu, theme toggle and copy-email button.
 * No dependencies. */
(function () {
  "use strict";

  var data = window.PORTFOLIO;
  if (!data) return;

  var $ = function (sel) { return document.querySelector(sel); };

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var NEW_TAB = '<span class="sr-only"> (opens in a new tab)</span>';
  var ARROW =
    '<svg class="ext-icon" aria-hidden="true" width="12" height="12" viewBox="0 0 12 12"><path d="M3.5 8.5l5-5M4.5 3.5h4v4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  function extLink(url, text, extraLabel, cls) {
    var label = extraLabel ? ' aria-label="' + esc(extraLabel) + ' (opens in a new tab)"' : "";
    return (
      '<a class="' + (cls || "text-link") + '" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer"' + label + ">" +
      esc(text) + ARROW + (extraLabel ? "" : NEW_TAB) + "</a>"
    );
  }

  var p = data.profile || {};
  var links = data.links || {};
  var skillIcons = window.SKILL_ICONS || {};
  var tagAliases = { "React": "React.js", "Express": "Express.js" };

  /* ── Simple text bindings ─────────────────────────────── */
  document.querySelectorAll("[data-bind]").forEach(function (el) {
    var key = el.getAttribute("data-bind");
    var val = p[key];
    if (val) {
      el.textContent = val;
    } else if (key === "location") {
      el.remove();
    }
  });

  /* ── Hero photo ───────────────────────────────────────── */
  var fig = $("#hero-photo");
  if (fig) {
    if (p.photo && p.photo.jpg) {
      fig.innerHTML =
        "<picture>" +
        (p.photo.webp
          ? '<source type="image/webp" srcset="' + esc(p.photo.webpSmall || p.photo.webp) + " 360w, " + esc(p.photo.webp) + ' 480w" sizes="(min-width: 900px) 320px, 288px">'
          : "") +
        '<img src="' + esc(p.photo.jpg) + '" srcset="' + esc(p.photo.jpgSmall || p.photo.jpg) + " 360w, " + esc(p.photo.jpg) +
        ' 480w" sizes="(min-width: 900px) 320px, 288px" width="480" height="600" alt="' + esc(p.photo.alt) + '" fetchpriority="high">' +
        "</picture>" +
        (p.photo.caption ? "<figcaption>" + esc(p.photo.caption) + "</figcaption>" : "");
    } else {
      // Initials placeholder until a photo is provided.
      var initials = (p.name || "K").split(/\s+/).map(function (w) { return w[0]; }).join("").slice(0, 2);
      fig.classList.add("hero-photo--initials");
      fig.innerHTML = '<div class="initials" aria-hidden="true">' + esc(initials) + "</div>";
    }
  }

  /* ── About ────────────────────────────────────────────── */
  var aboutBody = $("#about-body");
  if (aboutBody && p.about) {
    aboutBody.innerHTML = p.about.map(function (para) { return "<p>" + esc(para) + "</p>"; }).join("");
  }

  var facts = $("#about-facts");
  if (facts) {
    var rows = [];
    if (p.organisation) rows.push(["Studying", "Computer Science and Engineering, " + p.organisation]);
    if (p.location) rows.push(["Based in", p.location]);
    if (p.currentFocus) rows.push(["Currently", p.currentFocus]);
    if (data.languages && data.languages.length) rows.push(["Languages", data.languages.join(", ")]);
    facts.innerHTML =
      "<dl>" +
      rows.map(function (r) { return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>"; }).join("") +
      "</dl>";
  }

  /* ── Projects ─────────────────────────────────────────── */
  var list = $("#project-list");
  if (list) {
    var projects = (data.projects || []).filter(function (pr) { return pr.show !== false; });
    list.innerHTML = projects
      .map(function (pr) {
        var l = pr.links || {};
        var linkHtml = [];
        if (l.demo) {
          linkHtml.push(extLink(l.demo, l.demoLabel || "Live demo", (l.demoLabel || "Live demo") + " of " + pr.name, "btn btn-small btn-primary"));
        }
        if (l.source) {
          linkHtml.push(extLink(l.source, l.sourceLabel || "View source", (l.sourceLabel || "Source code") + " for " + pr.name + " on GitHub", "btn btn-small btn-secondary"));
        }
        if (l.adminSource) {
          linkHtml.push(extLink(l.adminSource, "Admin dashboard source", "Admin dashboard source for " + pr.name + " on GitHub", "btn btn-small btn-secondary"));
        }
        return (
          '<li class="project">' +
          '<div class="project-context">' +
          "<p>" + esc(pr.context) + "</p>" +
          (pr.status ? '<p class="status">' + esc(pr.status) + "</p>" : "") +
          "</div>" +
          '<div class="project-body">' +
          '<h3 class="project-name">' + esc(pr.name) + "</h3>" +
          '<p class="project-summary">' + esc(pr.summary) + "</p>" +
          (pr.built && pr.built.length
            ? '<h4 class="project-subhead">What I did</h4><ul class="project-built">' +
              pr.built.map(function (b) { return "<li>" + esc(b) + "</li>"; }).join("") +
              "</ul>"
            : "") +
          (pr.tags && pr.tags.length
            ? '<ul class="tags" aria-label="Technologies used">' +
              pr.tags.map(function (t) { return "<li>" + skillIcon(tagAliases[t] || t) + "<span>" + esc(t) + "</span></li>"; }).join("") +
              "</ul>"
            : "") +
          (linkHtml.length
            ? '<div class="project-links">' + linkHtml.join("") +
              (l.demo && l.demoNote ? '<p class="project-note">' + esc(l.demoNote) + "</p>" : "") +
              "</div>"
            : "") +
          "</div>" +
          "</li>"
        );
      })
      .join("");
  }

  /* ── Skills ───────────────────────────────────────────── */
  function skillIcon(name) {
    var icon = skillIcons[name];
    if (!icon) return "";
    var style = [];
    if (icon.light) style.push("--icon-light:" + esc(icon.light));
    if (icon.dark) style.push("--icon-dark:" + esc(icon.dark));
    var styleAttr = style.length ? ' style="' + style.join(";") + '"' : "";
    if (icon.d) {
      return '<svg class="skill-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + styleAttr + ' fill="currentColor"><path d="' + esc(icon.d) + '"/></svg>';
    }
    if (icon.stroke) {
      return '<svg class="skill-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + styleAttr + ' fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + esc(icon.stroke) + '"/></svg>';
    }
    return "";
  }

  var skills = $("#skill-groups");
  if (skills) {
    skills.innerHTML = (data.skills || [])
      .map(function (g) {
        return (
          '<div class="skill-group"><dt>' + esc(g.group) + "</dt><dd><ul>" +
          g.items.map(function (s) { return "<li>" + skillIcon(s) + "<span>" + esc(s) + "</span></li>"; }).join("") +
          "</ul></dd></div>"
        );
      })
      .join("");
  }

  /* ── Experience / education ───────────────────────────── */
  function cvItems(items) {
    return (items || [])
      .map(function (it) {
        var org = it.org
          ? it.url ? extLink(it.url, it.org, it.org + " website") : esc(it.org)
          : "";
        return (
          '<li class="cv-item">' +
          '<p class="cv-title">' + esc(it.title) + "</p>" +
          (org || it.dates
            ? '<p class="cv-meta">' + org + (org && it.dates ? ", " : "") + (it.dates ? "<span>" + esc(it.dates) + "</span>" : "") + "</p>"
            : "") +
          (it.details && it.details.length
            ? "<ul>" + it.details.map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("") + "</ul>"
            : "") +
          "</li>"
        );
      })
      .join("");
  }
  var exp = $("#experience-list");
  if (exp) exp.innerHTML = cvItems(data.experience);
  var edu = $("#education-list");
  if (edu) edu.innerHTML = cvItems(data.education);

  var ach = $("#achievement-list");
  if (ach) ach.innerHTML = (data.achievements || []).map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("");
  var cert = $("#certification-list");
  if (cert) {
    cert.innerHTML = (data.certifications || [])
      .map(function (c) { return "<li>" + esc(c.name) + (c.issuer ? ' <span class="muted">' + esc(c.issuer) + "</span>" : "") + "</li>"; })
      .join("");
  }

  // Hide the whole Experience section (and its nav link) if it has nothing in it.
  if (!(data.experience || []).length && !(data.education || []).length && !(data.achievements || []).length && !(data.certifications || []).length) {
    var sec = $("#experience");
    if (sec) sec.remove();
    var navLink = document.querySelector('.nav-list a[href="#experience"]');
    if (navLink) navLink.parentElement.remove();
  }

  /* ── Contact ──────────────────────────────────────────── */
  var emailBox = $("#contact-email");
  if (emailBox) {
    if (links.email) {
      emailBox.innerHTML =
        '<a class="email-link" href="mailto:' + esc(links.email) + '">' + esc(links.email) + "</a>" +
        '<button class="btn btn-small btn-secondary copy-btn" type="button">Copy email</button>' +
        '<p class="copy-status" role="status" aria-live="polite"></p>';
    } else {
      emailBox.remove();
    }
  }

  var waBox = $("#contact-whatsapp");
  if (waBox) {
    if (links.whatsapp) {
      var waDigits = links.whatsapp.replace(/\D/g, "");
      var waLabel = "+" + waDigits.slice(0, 2) + " " + waDigits.slice(2, 4) + " " + waDigits.slice(4, 7) + " " + waDigits.slice(7);
      waBox.innerHTML =
        '<span class="contact-label">WhatsApp</span> ' +
        '<a class="email-link" href="' + esc(links.whatsapp) + '" target="_blank" rel="noopener noreferrer">' + esc(waLabel) +
        '<span class="sr-only"> (opens in a new tab)</span></a>';
    } else {
      waBox.remove();
    }
  }

  var linkItems = [];
  if (links.linkedin) linkItems.push(["LinkedIn", links.linkedin]);
  if (links.github) linkItems.push(["GitHub", links.github]);
  if (links.resume) linkItems.push(["Resume (PDF)", links.resume]);

  var contactLinks = $("#contact-links");
  if (contactLinks) {
    contactLinks.innerHTML = linkItems
      .map(function (li) { return "<li>" + extLink(li[1], li[0], null, "contact-link") + "</li>"; })
      .join("");
  }
  var footerLinks = $("#footer-links");
  if (footerLinks) {
    footerLinks.innerHTML = linkItems
      .map(function (li) { return "<li>" + extLink(li[1], li[0]) + "</li>"; })
      .join("");
  }

  var copyBtn = document.querySelector(".copy-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var status = document.querySelector(".copy-status");
      function done(ok) {
        status.textContent = ok ? "Email copied." : "Couldn't copy automatically. Select the address above and copy it.";
        status.dataset.state = ok ? "ok" : "error";
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(links.email).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }

  var year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ── Mobile menu ──────────────────────────────────────── */
  var toggle = document.querySelector(".nav-toggle");
  var navList = $("#nav-list");
  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    navList.classList.toggle("is-open", open);
  }
  if (toggle && navList) {
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    navList.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest(".site-nav")) setMenu(false);
    });
  }

  /* ── Current section highlight in the nav ─────────────── */
  if ("IntersectionObserver" in window) {
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-list a[href^="#"]'));
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (a) {
            if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "true");
            else a.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    navLinks.forEach(function (a) {
      var target = document.querySelector(a.getAttribute("href"));
      if (target) observer.observe(target);
    });
  }

  /* ── Theme toggle ─────────────────────────────────────── */
  var root = document.documentElement;
  var themeBtn = document.querySelector(".theme-toggle");
  var mq = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function currentTheme() {
    return root.dataset.theme || (mq && mq.matches ? "dark" : "light");
  }
  function syncThemeButton() {
    var next = currentTheme() === "dark" ? "light" : "dark";
    themeBtn.setAttribute("aria-label", "Switch to " + next + " theme");
    var meta = document.querySelectorAll('meta[name="theme-color"]');
    meta.forEach(function (m) { m.setAttribute("content", currentTheme() === "dark" ? "#0e1524" : "#f4f6f9"); });
  }
  if (themeBtn) {
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.dataset.theme = next;
      try { localStorage.setItem("theme", next); } catch (e) {}
      syncThemeButton();
    });
    if (mq && mq.addEventListener) mq.addEventListener("change", syncThemeButton);
    syncThemeButton();
  }

  root.classList.add("is-ready");
})();
