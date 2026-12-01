(function () {
  "use strict";

  async function loadJson(url) {
    const response = await fetch(url, { cache: "no-store" });
    if (!response.ok) throw new Error("Failed to load " + url);
    return response.json();
  }

  function el(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {
    const node = el(id);
    if (node) node.textContent = value || "";
  }

  function renderBio(paragraphs) {
    const root = el("bio");
    root.innerHTML = "";
    (paragraphs || []).forEach(function (text) {
      const p = document.createElement("p");
      p.textContent = text;
      root.appendChild(p);
    });
  }

  function renderInterests(items) {
    const root = el("interests");
    root.innerHTML = "";
    (items || []).forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      root.appendChild(li);
    });
  }

  function renderSocial(items) {
    const root = el("social");
    root.innerHTML = "";
    (items || []).forEach(function (item) {
      const a = document.createElement("a");
      a.href = item.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.textContent = item.label;
      root.appendChild(a);
    });
  }

  function renderAbout(about) {
    if (!about) return;
    setText("about-lead", about.lead || "");
    const body = el("about-body");
    body.innerHTML = "";
    (about.paragraphs || []).forEach(function (text) {
      const p = document.createElement("p");
      p.textContent = text;
      body.appendChild(p);
    });
  }

  function renderLinks(container, links) {
    if (!links || !links.length) return;
    const row = document.createElement("div");
    row.className = "links";
    links.forEach(function (link) {
      const a = document.createElement("a");
      a.href = link.url;
      a.textContent = link.label;
      if (/^https?:/i.test(link.url)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }
      row.appendChild(a);
    });
    container.appendChild(row);
  }

  function renderExperience(items) {
    const root = el("experience-list");
    root.innerHTML = "";
    (items || []).forEach(function (item) {
      const article = document.createElement("article");
      article.className = "entry";

      const top = document.createElement("div");
      top.className = "entry-top";

      const title = document.createElement("h3");
      title.textContent = item.role;
      top.appendChild(title);

      const dates = document.createElement("span");
      dates.className = "meta";
      dates.textContent = item.dates;
      top.appendChild(dates);
      article.appendChild(top);

      const org = document.createElement("p");
      org.className = "org";
      org.textContent = item.org + (item.location ? " · " + item.location : "");
      article.appendChild(org);

      if (item.summary) {
        const summary = document.createElement("p");
        summary.textContent = item.summary;
        article.appendChild(summary);
      }

      if (item.bullets && item.bullets.length) {
        const ul = document.createElement("ul");
        item.bullets.forEach(function (bullet) {
          const li = document.createElement("li");
          li.textContent = bullet;
          ul.appendChild(li);
        });
        article.appendChild(ul);
      }

      renderLinks(article, item.links);
      root.appendChild(article);
    });
  }

  function renderStack(targetId, items, options) {
    const root = el(targetId);
    if (!root) return;
    root.innerHTML = "";
    const opts = options || {};

    (items || []).forEach(function (item, index) {
      const article = document.createElement("article");
      article.className = "entry" + (opts.featuredFirst && index === 0 ? " entry-featured" : "");

      if (item.id) article.id = item.id;

      const top = document.createElement("div");
      top.className = "entry-top";
      const title = document.createElement("h3");
      title.textContent = item.title;
      top.appendChild(title);
      if (item.meta) {
        const meta = document.createElement("span");
        meta.className = "meta";
        meta.textContent = item.meta;
        top.appendChild(meta);
      }
      article.appendChild(top);

      if (item.subtitle) {
        const sub = document.createElement("p");
        sub.className = "org";
        sub.textContent = item.subtitle;
        article.appendChild(sub);
      }

      if (item.summary) {
        const p = document.createElement("p");
        p.textContent = item.summary;
        article.appendChild(p);
      }

      if (item.bullets && item.bullets.length) {
        const ul = document.createElement("ul");
        item.bullets.forEach(function (bullet) {
          const li = document.createElement("li");
          li.textContent = bullet;
          ul.appendChild(li);
        });
        article.appendChild(ul);
      }

      renderLinks(article, item.links);
      root.appendChild(article);
    });
  }

  function renderProjects(items) {
    const root = el("projects-list");
    root.innerHTML = "";

    const groups = [];
    const byGroup = {};

    (items || []).forEach(function (item) {
      const group = item.group || "Projects";
      if (!byGroup[group]) {
        byGroup[group] = [];
        groups.push(group);
      }
      byGroup[group].push(item);
    });

    groups.forEach(function (group) {
      const section = document.createElement("div");
      section.className = "project-group";

      const heading = document.createElement("h3");
      heading.className = "project-group-title";
      heading.textContent = group;
      section.appendChild(heading);

      const grid = document.createElement("div");
      grid.className = "project-grid";

      byGroup[group].forEach(function (item) {
        const article = document.createElement("article");
        article.className = "project";

        const tag = document.createElement("span");
        tag.className = "tag";
        tag.textContent = item.tag;
        article.appendChild(tag);

        const title = document.createElement("h3");
        title.textContent = item.title;
        article.appendChild(title);

        const summary = document.createElement("p");
        summary.textContent = item.summary;
        article.appendChild(summary);

        renderLinks(article, item.links);
        grid.appendChild(article);
      });

      section.appendChild(grid);
      root.appendChild(section);
    });
  }

  function renderAwards(items) {
    const root = el("awards-list");
    root.innerHTML = "";
    (items || []).forEach(function (item) {
      const li = document.createElement("li");
      li.textContent = item;
      root.appendChild(li);
    });
  }

  function watchReveal() {
    const nodes = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      nodes.forEach(function (node) { node.classList.add("is-visible"); });
      return;
    }
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    nodes.forEach(function (node) { observer.observe(node); });
  }

  function watchHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  async function init() {
    setText("year", String(new Date().getFullYear()));
    watchHeader();
    watchReveal();

    try {
      const data = await loadJson("data/site.json");

      setText("name", data.name);
      setText("headline", data.headline);
      setText("tagline", data.tagline || "");
      setText("location", data.location);
      el("portrait").alt = "Portrait of " + data.name;

      const tagline = el("tagline");
      if (tagline) {
        tagline.hidden = !data.tagline;
      }

      renderBio(data.bio);
      renderInterests(data.interests);
      renderSocial(data.social);

      const email = el("email-link");
      if (email) {
        email.href = "mailto:" + data.email;
        email.textContent = data.email;
      }

      const cv = el("cv-link");
      if (cv) cv.href = data.cvUrl;

      const preprint = el("preprint-link");
      if (preprint && data.preprintUrl) {
        preprint.href = data.preprintUrl;
      }

      renderAbout(data.about);
      renderStack("research-list", data.currentResearch, { featuredFirst: true });
      renderStack("publications-list", data.publications);
      renderProjects(data.projects);
      renderStack("writing-list", data.writing);
      renderExperience(data.experience);
      renderStack("education-list", data.education);
      renderAwards(data.awards);
    } catch (error) {
      console.error(error);
      const bio = el("bio");
      if (bio) {
        bio.innerHTML = "<p>Could not load site data. Check data/site.json.</p>";
      }
    }
  }

  init();
})();
