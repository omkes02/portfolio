(() => {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function renderIntro() {
    const { profile } = data;
    document.getElementById("wordmark").textContent = profile.name;
    document.getElementById("hero-name").textContent = profile.name;
    document.getElementById("hero-role").textContent = profile.role;
    document.getElementById("hero-bio").textContent = profile.bio;
    document.getElementById("all-repos-link").href = `${profile.githubUrl}?tab=repositories`;
    document.getElementById("footer-year").textContent = new Date().getFullYear();

    const linksWrap = document.getElementById("intro-links");

    const emailLink = el("a", null, profile.email);
    emailLink.href = `mailto:${profile.email}`;
    linksWrap.appendChild(emailLink);

    const ghLink = el("a", null, "GitHub");
    ghLink.href = profile.githubUrl;
    ghLink.target = "_blank";
    ghLink.rel = "noopener noreferrer";
    linksWrap.appendChild(ghLink);

    if (profile.linkedinUrl) {
      const liLink = el("a", null, "LinkedIn");
      liLink.href = profile.linkedinUrl;
      liLink.target = "_blank";
      liLink.rel = "noopener noreferrer";
      linksWrap.appendChild(liLink);
    }

    const copyBtn = el("button", "copy-link", "Copy email");
    copyBtn.type = "button";
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(profile.email);
        showToast("Email copied");
      } catch {
        showToast(profile.email);
      }
    });
    linksWrap.appendChild(copyBtn);
  }

  function renderExperience() {
    const list = document.getElementById("experience-list");
    data.experience.forEach((item) => {
      const row = el("article", "entry");
      row.appendChild(el("div", "entry-period", item.period));

      const body = el("div");
      body.appendChild(el("h3", "entry-title", item.company));
      body.appendChild(el("div", "entry-sub", `${item.role} · ${item.location}`));

      const ul = el("ul", "entry-bullets");
      item.bullets.forEach((b) => ul.appendChild(el("li", null, b)));
      body.appendChild(ul);

      body.appendChild(el("div", "entry-stack", item.stack));
      row.appendChild(body);
      list.appendChild(row);
    });
  }

  function renderProjects() {
    const list = document.getElementById("projects-list");
    data.projects.forEach((project) => {
      const item = el("article", "project-item");

      const head = el("div", "project-head");
      const titleLink = el("a", null, `${project.name} ↗`);
      titleLink.href = project.repoUrl;
      titleLink.target = "_blank";
      titleLink.rel = "noopener noreferrer";

      const h3 = el("h3");
      h3.appendChild(titleLink);
      head.appendChild(h3);
      head.appendChild(el("span", "project-subtitle", project.subtitle));
      item.appendChild(head);

      item.appendChild(el("p", "project-desc", project.description));

      const ul = el("ul", "entry-bullets");
      project.details.forEach((d) => ul.appendChild(el("li", null, d)));
      item.appendChild(ul);

      item.appendChild(el("div", "entry-stack", project.stack));
      list.appendChild(item);
    });
  }

  async function loadGitHubRepos() {
    const table = document.getElementById("repos-table");
    const username = encodeURIComponent(data.profile.githubUsername);
    const endpoint = `https://api.github.com/users/${username}/repos?sort=updated&per_page=6`;

    try {
      const res = await fetch(endpoint, { headers: { Accept: "application/vnd.github+json" } });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const repos = await res.json();
      const repoList = Array.isArray(repos) ? repos : [];
      const nonForks = repoList.filter((r) => !r.fork).slice(0, 6);
      const display = nonForks.length ? nonForks : repoList.slice(0, 6);

      table.innerHTML = "";
      if (!display.length) {
        table.appendChild(el("p", "muted small", "No public repositories found."));
        return;
      }

      display.forEach((repo) => {
        const row = el("a", "repo-row");
        row.href = repo.html_url;
        row.target = "_blank";
        row.rel = "noopener noreferrer";

        row.appendChild(el("span", "repo-name", repo.name));
        row.appendChild(el("span", "repo-desc", repo.description || "—"));

        const metaParts = [];
        if (repo.language) metaParts.push(repo.language);
        metaParts.push(`★ ${repo.stargazers_count ?? 0}`);
        row.appendChild(el("span", "repo-meta", metaParts.join(" · ")));

        table.appendChild(row);
      });
    } catch {
      table.innerHTML = "";
      const p = el("p", "muted small", "Live GitHub list unavailable offline — ");
      const link = el("a", null, "browse repositories directly on GitHub ↗");
      link.href = `${data.profile.githubUrl}?tab=repositories`;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      p.appendChild(link);
      table.appendChild(p);
    }
  }

  function renderSkills() {
    const table = document.getElementById("skills-table");
    data.skills.forEach((group) => {
      const row = el("div", "spec-row");
      row.appendChild(el("dt", null, group.label));
      row.appendChild(el("dd", null, group.value));
      table.appendChild(row);
    });
  }

  function renderBackground() {
    const eduList = document.getElementById("education-list");
    data.education.forEach((edu) => {
      const wrap = el("div");
      wrap.appendChild(el("div", "compact-item-title", edu.institution));
      wrap.appendChild(el("div", "compact-item-meta", `${edu.detail} · ${edu.period}`));
      eduList.appendChild(wrap);
    });

    const profilesWrap = document.getElementById("profiles-inline");
    data.codingProfiles.forEach((p) => {
      const link = el("a", null, `${p.name}: ${p.handle}`);
      link.href = p.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      profilesWrap.appendChild(link);
    });

    const notesList = document.getElementById("notes-list");
    data.notes.forEach((note) => notesList.appendChild(el("li", null, note)));
  }

  function renderFooter() {
    const { profile } = data;
    const left = document.getElementById("footer-contact");

    const mail = el("a", null, profile.email);
    mail.href = `mailto:${profile.email}`;
    left.appendChild(mail);

    const tel = el("a", null, profile.phone);
    tel.href = `tel:${profile.phone.replace(/[^+\d]/g, "")}`;
    left.appendChild(tel);
  }

  function setupTheme() {
    const root = document.documentElement;
    const btn = document.getElementById("theme-toggle");

    const apply = (theme) => {
      root.setAttribute("data-theme", theme);
      btn.textContent = theme === "dark" ? "Light" : "Dark";
    };

    const saved = localStorage.getItem("portfolio-theme");
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    apply(saved || preferred);

    btn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      localStorage.setItem("portfolio-theme", next);
      apply(next);
    });
  }

  renderIntro();
  renderExperience();
  renderProjects();
  renderSkills();
  renderBackground();
  renderFooter();
  setupTheme();
  loadGitHubRepos();
})();
