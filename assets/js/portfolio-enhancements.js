/* Adds friendly visual icons to skills, tools, and spoken languages. */
(function () {
  "use strict";

  var icons = {
    "Python": "🐍", "Java": "☕", "C": "⚙️", "C++": "⚙️", "Go": "🐹",
    "React.js": "⚛️", "Next.js": "▲", "Node.js": "🟩", "Express.js": "🚂",
    "FastAPI": "⚡", "JavaScript": "JS", "HTML": "🌐", "Tailwind CSS": "〰️", "Astro": "🚀",
    "MySQL": "🐬", "PostgreSQL": "🐘", "MongoDB": "🍃", "SQLAlchemy": "🗃️",
    "Git": "🔀", "GitHub": "🐙", "Docker": "🐳", "Postman": "📮", "Vivado": "🔧",
    "MySQL Workbench": "🛠️", "Vercel": "▲", "Render": "☁️", "Aiven": "◉",
    "Neon": "🟢", "pytest": "🧪", "scikit-learn": "📊", "Canva": "🎨",
    "Problem solving": "🧩", "Authentication and access control": "🔐", "API security": "🛡️"
  };

  function addIcon(li) {
    var name = li.textContent.trim();
    var icon = icons[name];
    if (!icon || li.querySelector(".skill-icon")) return;

    var span = document.createElement("span");
    span.className = "skill-icon";
    span.setAttribute("aria-hidden", "true");
    span.textContent = icon;
    li.insertBefore(span, li.firstChild);
  }

  document.querySelectorAll(".skill-group li").forEach(addIcon);

  document.querySelectorAll(".about-facts dl > div").forEach(function (row) {
    var term = row.querySelector("dt");
    var value = row.querySelector("dd");
    if (!term || !value || term.textContent.trim() !== "Languages") return;

    value.innerHTML = value.textContent.split(",").map(function (language) {
      var text = language.trim();
      var icon = /^Tamil/i.test(text) ? "🇱🇰" : /^English/i.test(text) ? "🇬🇧" : "🌍";
      return '<span class="language-chip"><span class="language-icon" aria-hidden="true">' +
        icon + "</span><span>" + text.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</span></span>";
    }).join(" ");
  });
})();
