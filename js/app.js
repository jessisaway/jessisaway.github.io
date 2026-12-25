/* ==========================================================================
   Portfólio Interativo - Jessi (@jessisaway)
   Colagem Polaroid, Filmstrip 35mm, Carimbos Circulares, Tema, Filtros & Modal
   ========================================================================== */

(function () {
  "use strict";

  var THEME_KEY = "jessi-portfolio-theme";
  var GH_CACHE_KEY = "jessi-gh-repos-cache-v2";
  var GH_CACHE_TTL_MS = 30 * 60 * 1000;
  var data = window.PORTFOLIO_DATA;
  var activeCategory = "all";
  var activeFlagshipIdx = 0;
  var activeLighthouseIdx = 0;
  var repoMetaMap = {};
  var lastFocusedEl = null;

  var SUN_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<circle cx="12" cy="12" r="4"></circle>' +
    '<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>' +
    "</svg>";

  var MOON_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M21 12.79A9 9 0 1 1 11.21 3a7 7 0 0 0 9.79 9.79z"></path>' +
    "</svg>";

  var PAPERCLIP_SVG =
    '<svg class="paperclip-sticker" viewBox="0 0 32 60" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<path d="M22 14v30a8 8 0 0 1-16 0V12a5 5 0 0 1 10 0v28a2 2 0 0 1-4 0V16"/>' +
    "</svg>";

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  /* ---------- Tema Light / Blackout Journal ---------- */
  function applyTheme(theme) {
    var root = document.documentElement;
    var btn = document.getElementById("theme-toggle");
    var icon = document.getElementById("theme-icon");
    var label = document.getElementById("theme-label");
    var isDark = theme === "dark";

    if (isDark) {
      root.setAttribute("data-theme", "dark");
    } else {
      root.removeAttribute("data-theme");
    }

    if (btn) {
      btn.setAttribute("aria-pressed", String(isDark));
      btn.setAttribute(
        "aria-label",
        isDark
          ? "Alternar para modo claro (Papel Creme)"
          : "Alternar para modo escuro (Blackout Journal)"
      );
    }
    if (icon) icon.innerHTML = isDark ? SUN_ICON : MOON_ICON;
    if (label) label.textContent = isDark ? "Papel Creme" : "Blackout";
  }

  function initTheme() {
    var current =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "dark"
        : "light";
    applyTheme(current);

    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      applyTheme(next);
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch (e) {}
    });
  }

  /* ---------- Carimbos Circulares por Letra ---------- */
  function renderStampWords() {
    document.querySelectorAll("[data-stamp-word]").forEach(function (el) {
      var word = el.getAttribute("data-stamp-word") || "";
      el.innerHTML = word
        .split("")
        .map(function (ch) {
          return '<span class="stamp-letter">' + escapeHtml(ch) + "</span>";
        })
        .join("");
    });
  }

  /* ---------- Colagem Multi-Polaroid (Sobre Mim) ---------- */
  function renderCollage() {
    var container = document.getElementById("collage-polaroids");
    if (!container || !data) return;

    var p = data.profile;
    var c = data.collagePhotos;

    container.innerHTML =
      // Foto principal de perfil com clipe metálico e fita azul
      '<figure class="polaroid collage-polaroid collage-polaroid--main">' +
      '<div class="washi-tape" aria-hidden="true"></div>' +
      PAPERCLIP_SVG +
      '<div class="polaroid-media polaroid-media--square polaroid-media--portrait">' +
      '<img src="' +
      escapeHtml(p.avatar) +
      '" alt="Foto de perfil de ' +
      escapeHtml(p.name) +
      '" />' +
      "</div>" +
      '<figcaption class="polaroid-caption">' +
      escapeHtml(p.avatarCaption) +
      "</figcaption>" +
      "</figure>" +
      // Polaroid superior: caderno pontilhado + café
      '<figure class="polaroid collage-polaroid collage-polaroid--top">' +
      '<div class="washi-tape washi-tape--mustard" aria-hidden="true"></div>' +
      '<div class="polaroid-media polaroid-media--4x3">' +
      '<img src="' +
      escapeHtml(c.top.src) +
      '" alt="' +
      escapeHtml(c.top.alt) +
      '" />' +
      "</div>" +
      '<figcaption class="polaroid-caption">' +
      escapeHtml(c.top.caption) +
      "</figcaption>" +
      "</figure>" +
      // Polaroid inferior: desk analítico
      '<figure class="polaroid collage-polaroid collage-polaroid--bottom">' +
      '<div class="washi-tape washi-tape--right" aria-hidden="true"></div>' +
      '<div class="polaroid-media polaroid-media--4x3">' +
      '<img src="' +
      escapeHtml(c.bottom.src) +
      '" alt="' +
      escapeHtml(c.bottom.alt) +
      '" />' +
      "</div>" +
      '<figcaption class="polaroid-caption">' +
      escapeHtml(c.bottom.caption) +
      "</figcaption>" +
      "</figure>";
  }

  /* ---------- Destaques ---------- */
  function renderHighlights() {
    var bar = document.getElementById("highlights-bar");
    if (!bar || !data || !data.highlights) return;

    bar.innerHTML = data.highlights
      .map(function (h) {
        return (
          '<div class="highlight-pill">' +
          '<span class="highlight-pill-value">' +
          escapeHtml(h.value) +
          "</span>" +
          '<span class="highlight-pill-label">' +
          escapeHtml(h.label) +
          "</span>" +
          "</div>"
        );
      })
      .join("");
  }

  /* ---------- Fallback automático de imagens ---------- */
  function attachImageFallbacks(container) {
    container.querySelectorAll("img[data-fallback-src]").forEach(function (img) {
      img.addEventListener(
        "error",
        function () {
          var fb = img.getAttribute("data-fallback-src");
          if (fb && img.getAttribute("src") !== fb) {
            img.src = fb;
          }
        },
        { once: true }
      );
    });
  }

  /* ---------- Filtros & Projetos do GitHub ---------- */
  function renderFilters() {
    var bar = document.getElementById("filter-bar");
    if (!bar || !data) return;

    bar.innerHTML = data.categories
      .map(function (cat) {
        var count =
          cat.id === "all"
            ? data.projects.length
            : data.projects.filter(function (p) {
                return p.category === cat.id;
              }).length;
        var isActive = cat.id === activeCategory;
        return (
          '<button type="button" role="tab" class="filter-tab' +
          (isActive ? " active" : "") +
          '" aria-selected="' +
          String(isActive) +
          '" data-category="' +
          escapeHtml(cat.id) +
          '">' +
          "<span>" +
          escapeHtml(cat.label) +
          "</span>" +
          '<span class="filter-count">(' +
          count +
          ")</span>" +
          "</button>"
        );
      })
      .join("");

    bar.querySelectorAll(".filter-tab").forEach(function (btn) {
      btn.addEventListener("click", function () {
        activeCategory = btn.getAttribute("data-category");
        renderFilters();
        renderProjects();
      });
    });
  }

  function formatRepoMeta(repoName) {
    var meta = repoMetaMap[repoName];
    if (!meta) return "github.com/jessisaway";
    var parts = [];
    if (meta.updatedLabel) parts.push("Atualizado " + meta.updatedLabel);
    if (meta.stars > 0) parts.push("★ " + meta.stars);
    return parts.length ? parts.join(" · ") : "github.com/jessisaway";
  }

  function renderFlagshipCard(project) {
    var metricsHtml = project.metrics
      .map(function (m) {
        return '<li class="project-metric-pill">' + escapeHtml(m) + "</li>";
      })
      .join("");

    var stackHtml = project.stack
      .map(function (s) {
        return '<li class="stack-tag">' + escapeHtml(s) + "</li>";
      })
      .join("");

    var demoLink = project.demoUrl
      ? '<a class="btn btn-secondary btn-sm" href="' +
        escapeHtml(project.demoUrl) +
        '" target="_blank" rel="noopener noreferrer">' +
        escapeHtml(project.demoLabel || "Demo") +
        " ↗</a>"
      : "";

    var hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;
    var activeItem = hasGallery
      ? project.gallery[Math.min(activeFlagshipIdx, project.gallery.length - 1)]
      : null;
    var mainSrc = activeItem ? activeItem.src : project.imageUrl;
    var mainCaption = activeItem ? activeItem.caption : project.caption;
    var mediaClass = hasGallery
      ? "polaroid-media polaroid-media--16x9 flagship-main-trigger"
      : "polaroid-media";

    var thumbsHtml = hasGallery
      ? '<div class="flagship-gallery-thumbs" role="group" aria-label="Telas do dashboard Olist Analytics">' +
        project.gallery
          .map(function (item, idx) {
            var isAct = idx === activeFlagshipIdx;
            return (
              '<button type="button" class="gallery-thumb-btn' +
              (isAct ? " active" : "") +
              '" data-gallery-idx="' +
              idx +
              '" aria-pressed="' +
              String(isAct) +
              '">' +
              '<img src="' +
              escapeHtml(item.src) +
              '" alt="' +
              escapeHtml(item.label) +
              '" loading="lazy" />' +
              '<span class="gallery-thumb-label">' +
              escapeHtml(item.label) +
              "</span>" +
              "</button>"
            );
          })
          .join("") +
        "</div>"
      : "";

    return (
      '<article class="flagship-card">' +
      '<div class="flagship-visual">' +
      '<div class="gingham-patch flagship-gingham" aria-hidden="true"></div>' +
      '<figure class="polaroid polaroid-tilt-left" style="margin:0;">' +
      '<div class="washi-tape" aria-hidden="true"></div>' +
      '<div class="' +
      mediaClass +
      '"' +
      (hasGallery
        ? ' id="flagship-main-trigger" role="button" tabindex="0" aria-label="Ampliar tela na ficha técnica"'
        : "") +
      ">" +
      '<img id="flagship-main-img" src="' +
      escapeHtml(mainSrc) +
      '" alt="Tela do projeto ' +
      escapeHtml(project.title) +
      (activeItem ? " - " + escapeHtml(activeItem.label) : "") +
      '" data-fallback-src="' +
      escapeHtml(project.fallbackSrc || "") +
      '" loading="lazy" />' +
      "</div>" +
      '<figcaption id="flagship-main-caption" class="polaroid-caption">' +
      escapeHtml(mainCaption) +
      "</figcaption>" +
      "</figure>" +
      thumbsHtml +
      "</div>" +
      "<div>" +
      '<div class="flagship-badge-row">' +
      '<span class="dymo-label">★ Projeto Principal</span>' +
      '<span class="project-index">' +
      escapeHtml(project.index) +
      " · " +
      escapeHtml(project.categoryLabel) +
      "</span>" +
      "</div>" +
      '<h3 class="project-title">' +
      escapeHtml(project.title) +
      "</h3>" +
      '<p class="project-summary">' +
      escapeHtml(project.summary) +
      "</p>" +
      '<ul class="project-metrics">' +
      metricsHtml +
      "</ul>" +
      '<ul class="stack-tags">' +
      stackHtml +
      "</ul>" +
      '<div class="project-footer">' +
      '<div class="project-links">' +
      '<button type="button" class="btn btn-primary btn-sm" data-open-modal="' +
      escapeHtml(project.id) +
      '">Ficha Técnica</button>' +
      '<a class="btn btn-secondary btn-sm" href="' +
      escapeHtml(project.repoUrl) +
      '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
      demoLink +
      "</div>" +
      '<span class="repo-meta" data-repo-meta="' +
      escapeHtml(project.repoName) +
      '">' +
      escapeHtml(formatRepoMeta(project.repoName)) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderProjectCard(project, idx) {
    var tiltClass = idx % 2 === 0 ? "polaroid-tilt-right" : "polaroid-tilt-left";
    var tapeClass =
      idx % 2 === 0 ? "washi-tape" : "washi-tape washi-tape--mustard";

    var metricsHtml = project.metrics
      .map(function (m) {
        return '<li class="project-metric-pill">' + escapeHtml(m) + "</li>";
      })
      .join("");

    var stackHtml = project.stack
      .slice(0, 5)
      .map(function (s) {
        return '<li class="stack-tag">' + escapeHtml(s) + "</li>";
      })
      .join("");

    return (
      '<article class="project-card">' +
      '<figure class="polaroid ' +
      tiltClass +
      '" style="margin:0 0 18px;">' +
      '<div class="' +
      tapeClass +
      '" aria-hidden="true"></div>' +
      '<div class="polaroid-media">' +
      '<img src="' +
      escapeHtml(project.imageUrl) +
      '" alt="Preview do projeto ' +
      escapeHtml(project.title) +
      '" data-fallback-src="' +
      escapeHtml(project.fallbackSrc || "") +
      '" loading="lazy" />' +
      "</div>" +
      '<figcaption class="polaroid-caption">' +
      escapeHtml(project.caption) +
      "</figcaption>" +
      "</figure>" +
      '<div class="project-card-body">' +
      '<div class="flagship-badge-row" style="margin-bottom:8px;">' +
      '<span class="project-index">' +
      escapeHtml(project.index) +
      " · " +
      escapeHtml(project.categoryLabel) +
      "</span>" +
      "</div>" +
      '<h3 class="project-title">' +
      escapeHtml(project.title) +
      "</h3>" +
      '<p class="project-summary">' +
      escapeHtml(project.summary) +
      "</p>" +
      '<ul class="project-metrics">' +
      metricsHtml +
      "</ul>" +
      '<ul class="stack-tags">' +
      stackHtml +
      "</ul>" +
      '<div class="project-footer">' +
      '<div class="project-links">' +
      '<button type="button" class="btn btn-primary btn-sm" data-open-modal="' +
      escapeHtml(project.id) +
      '">Ficha Técnica</button>' +
      '<a class="btn btn-secondary btn-sm" href="' +
      escapeHtml(project.repoUrl) +
      '" target="_blank" rel="noopener noreferrer">GitHub ↗</a>' +
      "</div>" +
      '<span class="repo-meta" data-repo-meta="' +
      escapeHtml(project.repoName) +
      '">' +
      escapeHtml(formatRepoMeta(project.repoName)) +
      "</span>" +
      "</div>" +
      "</div>" +
      "</article>"
    );
  }

  function renderProjects() {
    var flagshipContainer = document.getElementById("flagship-container");
    var grid = document.getElementById("projects-grid");
    if (!flagshipContainer || !grid || !data) return;

    var filtered =
      activeCategory === "all"
        ? data.projects
        : data.projects.filter(function (p) {
            return p.category === activeCategory;
          });

    var flagship =
      activeCategory === "all"
        ? filtered.find(function (p) {
            return p.featured;
          })
        : null;

    var gridItems = flagship
      ? filtered.filter(function (p) {
          return p.id !== flagship.id;
        })
      : filtered;

    flagshipContainer.innerHTML = flagship ? renderFlagshipCard(flagship) : "";
    grid.innerHTML = gridItems.length
      ? gridItems.map(renderProjectCard).join("")
      : '<div class="empty-state">Nenhum projeto encontrado nesta categoria.</div>';

    attachImageFallbacks(flagshipContainer);
    attachImageFallbacks(grid);

    if (flagship && Array.isArray(flagship.gallery) && flagship.gallery.length) {
      var mainImg = document.getElementById("flagship-main-img");
      var mainCap = document.getElementById("flagship-main-caption");
      var mainTrigger = document.getElementById("flagship-main-trigger");
      var thumbBtns = flagshipContainer.querySelectorAll(".gallery-thumb-btn");

      thumbBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-gallery-idx")) || 0;
          var item = flagship.gallery[idx];
          if (!item) return;
          activeFlagshipIdx = idx;
          if (mainImg) {
            mainImg.src = item.src;
            mainImg.alt = "Tela do projeto " + flagship.title + " - " + item.label;
          }
          if (mainCap) mainCap.textContent = item.caption;
          thumbBtns.forEach(function (b) {
            var isAct = b === btn;
            b.classList.toggle("active", isAct);
            b.setAttribute("aria-pressed", String(isAct));
          });
        });
      });

      if (mainTrigger) {
        mainTrigger.addEventListener("click", function () {
          openProjectModal(flagship.id, mainTrigger, activeFlagshipIdx);
        });
        mainTrigger.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProjectModal(flagship.id, mainTrigger, activeFlagshipIdx);
          }
        });
      }
    }

    document.querySelectorAll("[data-open-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var id = btn.getAttribute("data-open-modal");
        var startIdx = flagship && id === flagship.id ? activeFlagshipIdx : 0;
        openProjectModal(id, btn, startIdx);
      });
    });
  }

  function renderExperienceCallout() {
    var el = document.getElementById("experience-callout");
    if (!el || !data || !data.experienceHighlight) return;
    var exp = data.experienceHighlight;
    var hasGallery = Array.isArray(exp.gallery) && exp.gallery.length > 0;
    var hasMultiple = hasGallery && exp.gallery.length > 1;
    var activeItem = hasGallery
      ? exp.gallery[Math.min(activeLighthouseIdx, exp.gallery.length - 1)]
      : null;

    var metricsHtml = (exp.metrics || [])
      .map(function (m) {
        return '<li class="project-metric-pill">' + escapeHtml(m) + "</li>";
      })
      .join("");

    var stackHtml = (exp.stack || [])
      .map(function (s) {
        return '<li class="stack-tag">' + escapeHtml(s) + "</li>";
      })
      .join("");

    var thumbsHtml = hasMultiple
      ? '<div class="flagship-gallery-thumbs gallery-thumbs--4" role="group" aria-label="Telas do case Programa Lighthouse">' +
        exp.gallery
          .map(function (item, idx) {
            var isAct = idx === activeLighthouseIdx;
            return (
              '<button type="button" class="gallery-thumb-btn lighthouse-thumb-btn' +
              (isAct ? " active" : "") +
              '" data-lh-idx="' +
              idx +
              '" aria-pressed="' +
              String(isAct) +
              '">' +
              '<img src="' +
              escapeHtml(item.src) +
              '" alt="' +
              escapeHtml(item.label) +
              '" loading="lazy" />' +
              '<span class="gallery-thumb-label">' +
              escapeHtml(item.label) +
              "</span>" +
              "</button>"
            );
          })
          .join("") +
        "</div>"
      : "";

    var visualHtml = activeItem
      ? '<div class="flagship-visual">' +
        '<figure class="polaroid polaroid-tilt-right" style="margin:0;">' +
        '<div class="washi-tape washi-tape--mustard" aria-hidden="true"></div>' +
        '<div id="lighthouse-main-trigger" class="polaroid-media polaroid-media--diagram flagship-main-trigger" role="button" tabindex="0" aria-label="Ampliar arquitetura do case Lighthouse na ficha técnica">' +
        '<img id="lighthouse-main-img" src="' +
        escapeHtml(activeItem.src) +
        '" alt="' +
        escapeHtml(exp.title) +
        " - " +
        escapeHtml(activeItem.label) +
        '" loading="lazy" />' +
        "</div>" +
        '<figcaption id="lighthouse-main-caption" class="polaroid-caption">' +
        escapeHtml(activeItem.caption) +
        "</figcaption>" +
        "</figure>" +
        thumbsHtml +
        "</div>"
      : "";

    el.innerHTML =
      visualHtml +
      "<div>" +
      '<div class="flagship-badge-row">' +
      '<span class="dymo-label">' +
      escapeHtml(exp.tag) +
      "</span>" +
      '<span class="project-index">' +
      escapeHtml(exp.index || "CASE") +
      " · " +
      escapeHtml(exp.categoryLabel || "") +
      "</span>" +
      "</div>" +
      "<h3>" +
      escapeHtml(exp.title) +
      "</h3>" +
      "<p>" +
      escapeHtml(exp.description) +
      "</p>" +
      '<ul class="project-metrics">' +
      metricsHtml +
      "</ul>" +
      '<ul class="stack-tags">' +
      stackHtml +
      "</ul>" +
      '<div class="project-footer">' +
      '<div class="project-links">' +
      '<button type="button" class="btn btn-primary btn-sm" id="lighthouse-modal-btn">Ficha Técnica</button>' +
      "</div>" +
      '<span class="repo-meta">Programa corporativo · repo privado</span>' +
      "</div>" +
      "</div>";

    if (hasMultiple) {
      var lhImg = document.getElementById("lighthouse-main-img");
      var lhCap = document.getElementById("lighthouse-main-caption");
      var lhBtns = el.querySelectorAll(".lighthouse-thumb-btn");

      lhBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
          var idx = Number(btn.getAttribute("data-lh-idx")) || 0;
          var item = exp.gallery[idx];
          if (!item) return;
          activeLighthouseIdx = idx;
          if (lhImg) {
            lhImg.src = item.src;
            lhImg.alt = exp.title + " - " + item.label;
          }
          if (lhCap) lhCap.textContent = item.caption;
          lhBtns.forEach(function (b) {
            var isAct = b === btn;
            b.classList.toggle("active", isAct);
            b.setAttribute("aria-pressed", String(isAct));
          });
        });
      });
    }

    if (hasGallery) {
      var lhTrigger = document.getElementById("lighthouse-main-trigger");
      if (lhTrigger) {
        lhTrigger.addEventListener("click", function () {
          openProjectModal(exp.id, lhTrigger, activeLighthouseIdx);
        });
        lhTrigger.addEventListener("keydown", function (e) {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openProjectModal(exp.id, lhTrigger, activeLighthouseIdx);
          }
        });
      }
    }

    var modalBtn = document.getElementById("lighthouse-modal-btn");
    if (modalBtn) {
      modalBtn.addEventListener("click", function () {
        openProjectModal(exp.id, modalBtn, activeLighthouseIdx);
      });
    }
  }

  /* ---------- Stack, Tickets & BuJo Checklist ---------- */
  function renderStack() {
    var el = document.getElementById("stack-grid");
    if (!el || !data) return;

    el.innerHTML = data.stackGroups
      .map(function (group) {
        var itemsHtml = group.items
          .map(function (item) {
            return (
              '<li><span class="stack-bullet" aria-hidden="true"></span>' +
              escapeHtml(item) +
              "</li>"
            );
          })
          .join("");
        return (
          '<article class="stack-column">' +
          '<div class="stack-column-header">' +
          '<h3 class="stack-column-title">' +
          escapeHtml(group.title) +
          "</h3>" +
          '<span class="stack-column-num">' +
          escapeHtml(group.index) +
          "</span>" +
          "</div>" +
          '<ul class="stack-list">' +
          itemsHtml +
          "</ul>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderTicketList(containerId, items) {
    var el = document.getElementById(containerId);
    if (!el || !Array.isArray(items)) return;

    el.innerHTML = items
      .map(function (item) {
        return (
          '<article class="ticket-card">' +
          '<div class="ticket-stub">' +
          '<span class="ticket-year">' +
          escapeHtml(item.period) +
          "</span>" +
          '<span class="ticket-stamp-tag">' +
          escapeHtml(item.tag) +
          "</span>" +
          "</div>" +
          '<div class="ticket-body">' +
          '<h3 class="ticket-role">' +
          escapeHtml(item.role) +
          "</h3>" +
          '<p class="ticket-org">' +
          escapeHtml(item.org) +
          "</p>" +
          '<p class="ticket-desc">' +
          escapeHtml(item.description) +
          "</p>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  function renderTimeline() {
    if (!data) return;
    renderTicketList("timeline-list", data.timeline);
    renderTicketList("education-list", data.education);
  }

  function renderChecklist() {
    var el = document.getElementById("bujo-checklist");
    if (!el || !data) return;

    var glyphs = { done: "✓", in_progress: "▸", planned: "○" };

    el.innerHTML = data.studyingNow
      .map(function (item) {
        var g = glyphs[item.status] || "○";
        return (
          '<li class="bujo-item bujo-item--' +
          escapeHtml(item.status) +
          '">' +
          '<span class="bujo-glyph" aria-hidden="true">' +
          g +
          "</span>" +
          "<div>" +
          '<span class="bujo-item-title">' +
          escapeHtml(item.text) +
          "</span>" +
          '<span class="bujo-item-tag">' +
          escapeHtml(item.tag) +
          "</span>" +
          "</div>" +
          "</li>"
        );
      })
      .join("");
  }

  function renderCertifications() {
    var el = document.getElementById("certs-list");
    if (!el || !data || !Array.isArray(data.certifications)) return;

    el.innerHTML = data.certifications
      .map(function (c) {
        var linkHtml = c.url
          ? '<a class="cert-link" href="' +
            escapeHtml(c.url) +
            '" target="_blank" rel="noopener noreferrer">Credencial ↗</a>'
          : "";
        return (
          '<li class="cert-item">' +
          '<div class="cert-top">' +
          '<span class="cert-title">' +
          escapeHtml(c.title) +
          "</span>" +
          '<span class="cert-meta">' +
          escapeHtml(c.issuer) +
          " · " +
          escapeHtml(c.date) +
          "</span>" +
          "</div>" +
          '<p class="cert-detail">' +
          escapeHtml(c.detail) +
          "</p>" +
          linkHtml +
          "</li>"
        );
      })
      .join("");
  }

  /* ---------- Modal Ficha Técnica ---------- */
  function openProjectModal(projectId, triggerEl, initialGalleryIdx) {
    var project = data.projects.find(function (p) {
      return p.id === projectId;
    });
    if (
      !project &&
      data.experienceHighlight &&
      data.experienceHighlight.id === projectId
    ) {
      project = data.experienceHighlight;
    }
    var backdrop = document.getElementById("project-modal");
    var categoryEl = document.getElementById("modal-category");
    var titleEl = document.getElementById("modal-title");
    var bodyEl = document.getElementById("modal-body");
    var actionsEl = document.getElementById("modal-actions");
    var closeBtn = document.getElementById("modal-close");

    if (!project || !backdrop) return;
    lastFocusedEl = triggerEl || document.activeElement;

    categoryEl.textContent = project.index + " · " + project.categoryLabel;
    titleEl.textContent = project.title;

    var hasGallery = Array.isArray(project.gallery) && project.gallery.length > 0;
    var hasMultipleGallery = hasGallery && project.gallery.length > 1;
    var gIdx = hasGallery
      ? Math.max(0, Math.min(Number(initialGalleryIdx) || 0, project.gallery.length - 1))
      : 0;

    var modalTabsHtml = hasMultipleGallery
      ? '<div class="modal-gallery-tabs" role="group" aria-label="Alternar telas do dashboard">' +
        project.gallery
          .map(function (item, idx) {
            return (
              '<button type="button" class="modal-gallery-tab' +
              (idx === gIdx ? " active" : "") +
              '" data-modal-gallery-idx="' +
              idx +
              '">' +
              escapeHtml(item.label) +
              "</button>"
            );
          })
          .join("") +
        "</div>"
      : "";

    var galleryHeading = hasMultipleGallery
      ? "Telas do Dashboard"
      : project.gallery && project.gallery[gIdx]
      ? project.gallery[gIdx].label
      : "Imagem";

    var galleryHtml = hasGallery
      ? '<div class="modal-section">' +
        "<h4>" +
        escapeHtml(galleryHeading) +
        "</h4>" +
        '<div class="modal-gallery">' +
        modalTabsHtml +
        '<div class="modal-gallery-stage">' +
        '<img id="modal-gallery-img" src="' +
        escapeHtml(project.gallery[gIdx].src) +
        '" alt="' +
        escapeHtml(project.gallery[gIdx].label) +
        '" />' +
        '<div id="modal-gallery-caption" class="modal-gallery-caption">' +
        escapeHtml(project.gallery[gIdx].caption) +
        "</div>" +
        "</div>" +
        "</div>" +
        "</div>"
      : "";

    var pipelineHtml = project.architecture
      .map(function (step, i) {
        var arrow =
          i < project.architecture.length - 1
            ? '<span class="pipeline-arrow" aria-hidden="true">→</span>'
            : "";
        return '<li class="pipeline-step">' + escapeHtml(step) + "</li>" + arrow;
      })
      .join("");

    var metricsHtml = project.metrics
      .map(function (m) {
        return '<li class="project-metric-pill">' + escapeHtml(m) + "</li>";
      })
      .join("");

    var stackHtml = project.stack
      .map(function (s) {
        return '<li class="stack-tag">' + escapeHtml(s) + "</li>";
      })
      .join("");

    bodyEl.innerHTML =
      galleryHtml +
      '<div class="modal-section"><h4>Problema</h4><p>' +
      escapeHtml(project.problem) +
      "</p></div>" +
      '<div class="modal-section"><h4>Solução &amp; Metodologia</h4><p>' +
      escapeHtml(project.solution) +
      "</p></div>" +
      '<div class="modal-section"><h4>Fluxo / Arquitetura</h4><ul class="pipeline-steps">' +
      pipelineHtml +
      "</ul></div>" +
      '<div class="modal-section"><h4>Evidências &amp; Métricas</h4><ul class="project-metrics" style="margin-bottom:0;">' +
      metricsHtml +
      "</ul></div>" +
      '<div class="modal-section" style="margin-bottom:0;"><h4>Stack</h4><ul class="stack-tags" style="margin-bottom:0;">' +
      stackHtml +
      "</ul></div>";

    if (hasGallery) {
      var mImg = document.getElementById("modal-gallery-img");
      var mCap = document.getElementById("modal-gallery-caption");
      var mTabs = bodyEl.querySelectorAll(".modal-gallery-tab");
      mTabs.forEach(function (tab) {
        tab.addEventListener("click", function () {
          var idx = Number(tab.getAttribute("data-modal-gallery-idx")) || 0;
          var item = project.gallery[idx];
          if (!item) return;
          if (mImg) {
            mImg.src = item.src;
            mImg.alt = item.label;
          }
          if (mCap) mCap.textContent = item.caption;
          mTabs.forEach(function (t) {
            t.classList.toggle("active", t === tab);
          });
        });
      });
    }

    if (project.repoUrl) {
      var demoBtn = project.demoUrl
        ? '<a class="btn btn-secondary btn-sm" href="' +
          escapeHtml(project.demoUrl) +
          '" target="_blank" rel="noopener noreferrer">' +
          escapeHtml(project.demoLabel || "Demo") +
          " ↗</a>"
        : "";

      actionsEl.innerHTML =
        '<a class="btn btn-primary btn-sm" href="' +
        escapeHtml(project.repoUrl) +
        '" target="_blank" rel="noopener noreferrer">Ver Repositório no GitHub ↗</a>' +
        demoBtn;
    } else {
      actionsEl.innerHTML =
        '<span class="modal-private-note">Projeto desenvolvido em programa corporativo (repositório privado).</span>';
    }

    backdrop.classList.add("open");
    backdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (closeBtn) closeBtn.focus();
  }

  function closeProjectModal() {
    var backdrop = document.getElementById("project-modal");
    if (!backdrop || !backdrop.classList.contains("open")) return;
    backdrop.classList.remove("open");
    backdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function initModal() {
    var backdrop = document.getElementById("project-modal");
    var closeBtn = document.getElementById("modal-close");
    if (!backdrop) return;

    if (closeBtn) closeBtn.addEventListener("click", closeProjectModal);
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeProjectModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closeProjectModal();
    });
  }

  /* ---------- Copiar E-mail ---------- */
  function showToast(msg) {
    var toast = document.getElementById("copy-toast");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2200);
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("E-mail copiado!");
    } catch (e) {
      showToast("Copie manualmente: " + text);
    }
    document.body.removeChild(ta);
  }

  function initCopyEmail() {
    var btn = document.getElementById("copy-email-btn");
    var emailEl = document.getElementById("contact-email");
    if (!btn || !emailEl) return;

    btn.addEventListener("click", function () {
      var email = emailEl.textContent.trim();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(email)
          .then(function () {
            showToast("E-mail copiado!");
          })
          .catch(function () {
            fallbackCopy(email);
          });
      } else {
        fallbackCopy(email);
      }
    });
  }

  /* ---------- Menu Mobile ---------- */
  function initMobileMenu() {
    var toggle = document.getElementById("menu-toggle");
    var links = document.getElementById("nav-links");
    if (!toggle || !links) return;

    toggle.addEventListener("click", function () {
      var isOpen = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    });

    links.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        links.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Sync Opcional com API do GitHub ---------- */
  function applyRepoMetadata() {
    document.querySelectorAll("[data-repo-meta]").forEach(function (el) {
      el.textContent = formatRepoMeta(el.getAttribute("data-repo-meta"));
    });
  }

  function syncGitHubRepos() {
    try {
      var cachedRaw = sessionStorage.getItem(GH_CACHE_KEY);
      if (cachedRaw) {
        var cached = JSON.parse(cachedRaw);
        if (Date.now() - cached.timestamp < GH_CACHE_TTL_MS && cached.map) {
          repoMetaMap = cached.map;
          applyRepoMetadata();
          return;
        }
      }
    } catch (e) {}

    fetch("https://api.github.com/users/jessisaway/repos?per_page=30")
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        return res.json();
      })
      .then(function (repos) {
        if (!Array.isArray(repos)) return;
        var map = {};
        repos.forEach(function (r) {
          if (!r || !r.name) return;
          var dt = r.pushed_at || r.updated_at;
          var updatedLabel = "";
          if (dt) {
            var d = new Date(dt);
            updatedLabel =
              String(d.getMonth() + 1).padStart(2, "0") + "/" + d.getFullYear();
          }
          map[r.name] = {
            stars: Number(r.stargazers_count) || 0,
            updatedLabel: updatedLabel,
          };
        });
        repoMetaMap = map;
        applyRepoMetadata();
        try {
          sessionStorage.setItem(
            GH_CACHE_KEY,
            JSON.stringify({ timestamp: Date.now(), map: map })
          );
        } catch (e) {}
      })
      .catch(function () {});
  }

  /* ---------- Reveal ao Rolar ---------- */
  function initReveal() {
    var els = document.querySelectorAll(".reveal");
    if (
      !("IntersectionObserver" in window) ||
      (window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches)
    ) {
      els.forEach(function (el) {
        el.classList.add("visible");
      });
      return;
    }

    var obs = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );

    els.forEach(function (el) {
      obs.observe(el);
    });
  }

  /* ---------- Init ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    initTheme();
    renderStampWords();
    renderCollage();
    renderHighlights();
    renderTimeline();
    renderChecklist();
    renderCertifications();
    renderFilters();
    renderProjects();
    renderExperienceCallout();
    renderStack();
    initModal();
    initCopyEmail();
    initMobileMenu();
    initReveal();
    syncGitHubRepos();
  });
})();
