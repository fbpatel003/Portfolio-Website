/* ============================================================
   RENDER ENGINE
   Builds the entire page from resumeData (see data.js).
   Nothing here needs editing for normal content updates —
   only change js/data.js.
   ============================================================ */

(function () {
  "use strict";

  const ICONS = {
    mail: '<svg viewBox="0 0 24 24"><path d="M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.2.5 7.3 5.8a.8.8 0 0 0 1 0L19.8 6H4.2ZM20 7.9l-6.9 5.5a2.8 2.8 0 0 1-3.5 0L4 7.9V18h16V7.9Z"/></svg>',
    phone: '<svg viewBox="0 0 24 24"><path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1L6.6 10.8Z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24"><path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.25a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92ZM20.45 13.6c0-3.2-1.7-4.7-4-4.7-1.8 0-2.6 1-3.05 1.7V8.5H10v11.5h3.4v-6.4c0-1.7.9-2.4 2-2.4 1 0 1.7.7 1.7 2.4v6.4h3.4v-6.4Z"/></svg>',
    github: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.99 1.03-2.68-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.9-1.3 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>',
    leetcode: '<svg viewBox="0 0 24 24"><path d="M13.5 3 7.2 9.3a1.7 1.7 0 0 0 0 2.4l4.9 4.9a1.5 1.5 0 1 0 2.1-2.1l-3.85-3.85L15.6 5.1A1.5 1.5 0 0 0 13.5 3ZM8.6 13.9l-1.9 1.9a3 3 0 0 0 0 4.25l1.5 1.5a3 3 0 0 0 4.25 0l1.9-1.9a1.1 1.1 0 0 0-1.55-1.55l-1.9 1.9a.8.8 0 0 1-1.15 0l-1.5-1.5a.8.8 0 0 1 0-1.15l1.9-1.9A1.1 1.1 0 1 0 8.6 13.9ZM17 13h3.5a1.1 1.1 0 1 0 0-2.2H17a1.1 1.1 0 1 0 0 2.2Z"/></svg>'
  };

  const $main = document.getElementById("main");

  /* ---------- small DOM helpers ---------- */
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      for (const key in attrs) {
        if (key === "class") node.className = attrs[key];
        else if (key === "html") node.innerHTML = attrs[key];
        else if (key === "text") node.textContent = attrs[key];
        else node.setAttribute(key, attrs[key]);
      }
    }
    (children || []).forEach((c) => c && node.appendChild(c));
    return node;
  }

  function initials(name) {
    return name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join("");
  }

  /* ---------- lazy image loading ----------
     Images are only assigned a real src once they scroll near
     the viewport, so the page's HTML/CSS/JS is fully usable
     before any photo weight is fetched. A graceful fallback
     stays visible if the file is missing or never loads. */
  const lazyObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const img = entry.target;
        const src = img.dataset.src;
        observer.unobserve(img);
        if (!src) return;
        const probe = new Image();
        probe.onload = () => {
          img.src = src;
          requestAnimationFrame(() => img.classList.add("loaded"));
        };
        probe.onerror = () => {
          /* leave fallback visible */
        };
        probe.src = src;
      });
    },
    { rootMargin: "200px 0px" }
  );

  function lazyImage(src, alt, fallbackNode, wrapClass) {
    const wrap = el("div", { class: wrapClass });
    const img = el("img", { alt, class: "lazy-img" });
    img.dataset.src = src;
    wrap.appendChild(img);
    wrap.appendChild(fallbackNode);
    lazyObserver.observe(img);
    return wrap;
  }

  /* ============================================================
     SIDEBAR
     ============================================================ */
  function renderSidebar(data) {
    const p = data.personal;

    const fallback = el("div", { class: "avatar-fallback", text: initials(p.name) });
    const photoWrap = lazyImage(p.photo, p.name, fallback, "profile-photo-wrap");

    const identity = el("div", { class: "identity" }, [
      el("h1", { text: p.name }),
      el("p", { class: "headline", text: p.headline }),
      el(
        "div",
        { class: "status-line" + (p.available ? "" : " unavailable") },
        [
          el("span", { class: "status-dot" }),
          el("span", { text: p.available ? "Available for freelance work" : "Not currently available" })
        ]
      )
    ]);

    const metaList = el("div", { class: "meta-list" }, [
      el("div", { class: "meta-row" }, [
        el("span", { class: "meta-label", text: "Based" }),
        el("span", { text: p.location })
      ]),
      el("div", { class: "meta-row" }, [
        el("span", { class: "meta-label", text: "Rate" }),
        el("span", { text: p.rate })
      ])
    ]);

    const socialLinks = el(
      "div",
      { class: "social-links" },
      p.profiles
        .filter((pr) => pr.icon === "linkedin" || pr.icon === "github" || pr.icon === "leetcode")
        .map((pr) =>
          el("a", { href: pr.url, target: "_blank", rel: "noopener noreferrer", "data-detail": pr.value, html: (ICONS[pr.icon] || "") + `<span>${pr.label}</span>` })
        )
    );

    const contactLinks = el(
      "div",
      { class: "meta-list" },
      p.profiles
        .filter((pr) => pr.icon === "mail" || pr.icon === "phone")
        .map((pr) =>
          el("div", { class: "meta-row" }, [
            el("span", { class: "meta-label", text: pr.label }),
            el("a", { href: pr.url, text: pr.value })
          ])
        )
    );

    const badges = el(
      "div",
      { class: "sidebar-badges" },
      p.badges.map((b) => el("div", { class: "badge-row", text: b }))
    );

    const printBtn = el("button", { class: "print-btn", id: "printBtn", text: "↓ Save / print resume" });
    printBtn.addEventListener("click", () => window.print());

    const sidebar = document.getElementById("sidebar");
    [photoWrap, identity, contactLinks, metaList, socialLinks, badges, printBtn].forEach((n) =>
      sidebar.appendChild(n)
    );
  }

  /* ============================================================
     SECTION NAV
     ============================================================ */
  const SECTIONS = [
    ["about", "About"],
    ["experience", "Experience"],
    ["projects", "Projects"],
    ["skills", "Skills"],
    ["education", "Education"],
    ["certifications", "Certifications"],
    ["languages", "Languages"]
  ];

  function renderSectionNav() {
    const nav = document.getElementById("sectionNav");
    SECTIONS.forEach(([id, label], i) => {
      const a = el("a", { href: "#" + id, text: label });
      if (i === 0) a.classList.add("active");
      nav.appendChild(a);
    });
  }

  /* ============================================================
     ABOUT
     ============================================================ */
  function renderAbout(data) {
    const section = el("section", { id: "about", class: "section" }, [
      el("div", { class: "section-eyebrow", text: "01 — Summary" }),
      el("h2", { text: "About" }),
      el("p", { class: "summary-text", text: data.personal.summary }),
      el(
        "div",
        { class: "domain-tags" },
        data.domainExpertise.map((d) => el("span", { text: d }))
      ),
      el(
        "div",
        { class: "approach-row" },
        data.workingApproach.map((s) => el("span", { text: s }))
      )
    ]);
    $main.appendChild(section);
  }

  /* ============================================================
     EXPERIENCE
     ============================================================ */
  function renderExperience(data) {
    const timeline = el(
      "div",
      { class: "timeline" },
      data.experience.map((job) => {
        const head = el("div", { class: "timeline-head" }, [
          el("div", {}, [
            el("div", { class: "timeline-role", text: job.position }),
            el(
              "div",
              { class: "timeline-company" },
              [job.website ? el("a", { href: job.website, target: "_blank", rel: "noopener noreferrer", text: job.company }) : el("span", { text: job.company })]
            )
          ]),
          el("div", { class: "timeline-period", text: job.period })
        ]);

        const children = [head];
        if (job.domain) {
          children.push(el("span", { class: "timeline-domain", text: job.domain }));
        }
        children.push(
          el(
            "ul",
            { class: "timeline-list" },
            job.responsibilities.map((r) => el("li", { text: r }))
          )
        );

        return el("div", { class: "timeline-item" + (job.current ? " current" : "") }, children);
      })
    );

    const section = el("section", { id: "experience", class: "section" }, [
      el("div", { class: "section-eyebrow", text: "02 — Career" }),
      el("h2", { text: "Experience" }),
      timeline
    ]);
    $main.appendChild(section);
  }

  /* ============================================================
     PROJECTS
     ============================================================ */
  function renderProjects(data) {
    const grid = el(
      "div",
      { class: "projects-grid" },
      data.projects.map((proj) => {
        const fallback = el("div", { class: "project-media-fallback" }, [
          el("span", { class: "glyph", text: proj.confidential ? "Confidential" : proj.id })
        ]);
        const media = lazyImage(proj.image, proj.name + " screenshot", fallback, "project-media");

        const top = el("div", { class: "project-top" }, [
          el("div", {}, [
            el("div", { class: "project-name", text: proj.name }),
            el("div", { class: "project-tagline", text: proj.tagline })
          ]),
          proj.confidential ? el("span", { class: "confidential-tag", text: "Confidential" }) : null
        ]);

        const highlightsList = el(
          "ul",
          { class: "project-highlights" },
          proj.highlights.map((h) => el("li", { text: h }))
        );

        const toggle = el("button", { class: "project-toggle", text: "+ Show details" });
        toggle.addEventListener("click", () => {
          const open = highlightsList.classList.toggle("open");
          toggle.textContent = open ? "− Hide details" : "+ Show details";
        });

        const body = el("div", { class: "project-body" }, [
          top,
          el("div", { class: "project-type", text: proj.type }),
          el("p", { class: "project-desc", text: proj.description }),
          el(
            "div",
            { class: "tech-tags" },
            proj.techStack.map((t) => el("span", { text: t }))
          ),
          toggle,
          highlightsList
        ]);

        return el("div", { class: "project-card" }, [/*media,*/ body]);
      })
    );

    const section = el("section", { id: "projects", class: "section" }, [
      el("div", { class: "section-eyebrow", text: "03 — Selected Work" }),
      el("h2", { text: "Projects" }),
      grid
    ]);
    $main.appendChild(section);
  }

  /* ============================================================
     SKILLS
     ============================================================ */
  function renderSkills(data) {
    const grid = el(
      "div",
      { class: "skills-grid" },
      data.skills.map((group) =>
        el("div", { class: "skill-group" }, [
          el("div", { class: "skill-group-title", text: group.group }),
          el(
            "div",
            { class: "skill-tags" },
            group.items.map((item) => el("span", { text: item }))
          )
        ])
      )
    );

    const section = el("section", { id: "skills", class: "section" }, [
      el("div", { class: "section-eyebrow", text: "04 — Toolset" }),
      el("h2", { text: "Skills" }),
      grid
    ]);
    $main.appendChild(section);
  }

  /* ============================================================
     EDUCATION
     ============================================================ */
  function renderEducation(data) {
    const list = el(
      "div",
      {},
      data.education.map((e) =>
        el("div", { class: "record-row" }, [
          el("div", { class: "record-main" }, [
            el("div", { class: "record-title", text: e.degree }),
            el("div", { class: "record-sub", text: e.institution })
          ]),
          el("div", { class: "record-meta", text: e.period })
        ])
      )
    );

    const section = el("section", { id: "education", class: "section" }, [
      el("div", { class: "section-eyebrow", text: "05 — Education" }),
      el("h2", { text: "Education" }),
      list
    ]);
    $main.appendChild(section);
  }

  /* ============================================================
     CERTIFICATIONS
     ============================================================ */
  function renderCertifications(data) {
    const list = el(
      "div",
      {},
      data.certifications.map((c) =>
        el("div", { class: "record-row" }, [
          el("div", { class: "record-main" }, [
            c.url
              ? el("a", { class: "record-title", href: c.url, target: "_blank", rel: "noopener noreferrer", text: c.name })
              : el("div", { class: "record-title", text: c.name }),
            el("div", { class: "record-sub", text: c.provider })
          ]),
          el("div", { class: "record-meta", text: c.issued })
        ])
      )
    );

    const section = el("section", { id: "certifications", class: "section" }, [
      el("div", { class: "section-eyebrow", text: "06 — Certifications" }),
      el("h2", { text: "Certifications" }),
      list
    ]);
    $main.appendChild(section);
  }

  /* ============================================================
     LANGUAGES
     ============================================================ */
  const PROFICIENCY_LEVEL = {
    "Native or Bilingual Proficiency": 100,
    "Full Professional Proficiency": 85,
    "Professional Working Proficiency": 70,
    "Limited Working Proficiency": 45,
    "Elementary Proficiency": 25
  };

  function renderLanguages(data) {
    const list = el(
      "div",
      {},
      data.languages.map((l) =>
        el("div", { class: "record-row" }, [
          el("div", { class: "record-main" }, [el("div", { class: "record-title", text: l.language })]),
          el("div", { class: "record-meta" }, [
            el("div", { text: l.proficiency }),
            el("div", { class: "lang-bar-track" }, [
              el("div", { class: "lang-bar-fill", style: `width:${PROFICIENCY_LEVEL[l.proficiency] || 50}%` })
            ])
          ])
        ])
      )
    );

    const section = el("section", { id: "languages", class: "section" }, [
      el("div", { class: "section-eyebrow", text: "07 — Languages" }),
      el("h2", { text: "Languages" }),
      list
    ]);
    $main.appendChild(section);
  }

  /* ============================================================
     FOOTER
     ============================================================ */
  function renderFooter(data) {
    const footer = el("footer", { class: "site-footer" }, [
      el("span", { text: `© ${new Date().getFullYear()} ${data.personal.name}` }),
      el("a", { href: "#about", text: "Back to top ↑" })
    ]);
    $main.appendChild(footer);
  }

  /* ============================================================
     SCROLLSPY + BACK TO TOP
     ============================================================ */
  function initScrollEffects() {
    const navLinks = Array.from(document.querySelectorAll(".section-nav a"));
    const sections = SECTIONS.map(([id]) => document.getElementById(id)).filter(Boolean);

    const spy = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + entry.target.id));
        });
      },
      { rootMargin: "-20% 0px -70% 0px" }
    );
    sections.forEach((s) => spy.observe(s));

    const backToTop = document.getElementById("backToTop");
    window.addEventListener(
      "scroll",
      () => {
        backToTop.classList.toggle("visible", window.scrollY > 600);
      },
      { passive: true }
    );
    backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  /* ============================================================
     INIT
     ============================================================ */
  function init() {
    renderSidebar(resumeData);
    renderSectionNav();
    renderAbout(resumeData);
    renderExperience(resumeData);
    renderProjects(resumeData);
    renderSkills(resumeData);
    renderEducation(resumeData);
    renderCertifications(resumeData);
    renderLanguages(resumeData);
    renderFooter(resumeData);
    initScrollEffects();

    document.title = `${resumeData.personal.name} — ${resumeData.personal.headline}`;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
