/* Adds existing SKILL_ICONS brand marks to project technology tags. */
(function () {
  "use strict";

  var icons = window.SKILL_ICONS || {};

  document.querySelectorAll("#project-list .tags li").forEach(function (tag) {
    var name = tag.textContent.trim();
    var icon = icons[name];
    if (!icon) return;

    var style = [];
    if (icon.light) style.push("--icon-light:" + icon.light);
    if (icon.dark) style.push("--icon-dark:" + icon.dark);
    var styleAttr = style.length ? ' style="' + style.join(";") + '"' : "";

    var svg = "";
    if (icon.d) {
      svg = '<svg class="project-tag-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + styleAttr + ' fill="currentColor"><path d="' + icon.d.replace(/"/g, "&quot;") + '"/></svg>';
    } else if (icon.stroke) {
      svg = '<svg class="project-tag-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"' + styleAttr + ' fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="' + icon.stroke.replace(/"/g, "&quot;") + '"/></svg>';
    }

    if (!svg) return;
    tag.classList.add("project-tag");
    tag.innerHTML = svg + '<span>' + name.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;") + "</span>";
  });
})();
