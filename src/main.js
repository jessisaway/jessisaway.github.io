(function () {
  const { projects, categories, stack, contact } = window.PORTFOLIO_DATA;

  const categoryLabels = Object.fromEntries(
    categories.filter((c) => c.id !== "all").map((c) => [c.id, c.label])
  );

  function stackIconUrl(item) {
    if (item.icon) return item.icon;
    const slugAliases = {
      "microsoft-azure": "microsoftazure",
    };
    const slug = slugAliases[item.slug] || item.slug;
    const color = item.iconColor ? `/${item.iconColor}` : "";
    return `https://cdn.simpleicons.org/${slug}${color}`;
  }

  let activeFilter = "all";
  function renderFilters() {
    const container = document.querySelector(".filters");
    container.innerHTML = categories
      .map(
        (cat) => `
      <button
        class="filter-btn${cat.id === activeFilter ? " active" : ""}"
        data-filter="${cat.id}"
        role="tab"
        aria-selected="${cat.id === activeFilter}"
      >
        ${cat.label}
      </button>
    `
      )
      .join("");

    container.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    const filtered =
      activeFilter === "all"
        ? projects
        : projects.filter((p) => p.category === activeFilter);

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div class="about-card" style="grid-column: 1 / -1; text-align: center;">
          <p>Nenhum projeto nesta categoria ainda.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered
      .map(
        (project) => `
      <article
        class="project-card"
        data-id="${project.id}"
        tabindex="0"
        role="button"
        aria-label="Ver detalhes: ${project.title}"
      >
        <div class="project-card__header">
          <span class="project-card__category project-card__category--${project.color}">
            ${categoryLabels[project.category] || project.category}
          </span>
        </div>        <div class="project-card__body">
          <h3 class="project-card__title">${project.title}</h3>
          <p class="project-card__desc">${project.description}</p>
        </div>
        <div class="project-card__tags">
          ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
        </div>
      </article>
    `
      )
      .join("");

    grid.querySelectorAll(".project-card").forEach((card) => {
      const open = () => openModal(Number(card.dataset.id));
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  function openModal(id) {
    const project = projects.find((p) => p.id === id);
    if (!project) return;

    const modal = document.getElementById("project-modal");
    const body = document.getElementById("modal-body");

    const linksHtml = [
      project.links.github
        ? `<a href="${project.links.github}" class="modal-link modal-link--github" target="_blank" rel="noopener">GitHub</a>`
        : "",
      project.links.demo
        ? `<a href="${project.links.demo}" class="modal-link modal-link--demo" target="_blank" rel="noopener">Demo</a>`
        : "",
    ]
      .filter(Boolean)
      .join("");

    body.innerHTML = `
      <h3 class="modal-title">${project.title}</h3>
      <div class="modal-tags">
        ${project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
      </div>
      <p class="modal-desc">${project.description}</p>
      <div class="modal-details">
        <h4>Destaques</h4>
        <ul>
          ${project.details.map((d) => `<li>${d}</li>`).join("")}
        </ul>
      </div>
      ${linksHtml ? `<div class="modal-links">${linksHtml}</div>` : ""}
    `;

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const modal = document.getElementById("project-modal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderStack() {
    const grid = document.getElementById("stack-grid");
    const marqueeItems = [...stack, ...stack];

    grid.innerHTML = marqueeItems
      .map(
        (item, index) => `
      <div class="stack-item"${index >= stack.length ? ' aria-hidden="true"' : ""}>
        <img
          class="stack-icon"
          src="${stackIconUrl(item)}"
          alt="${item.name}"
          width="32"
          height="32"
          loading="lazy"
        />
        <span class="stack-name">${item.name}</span>
      </div>    `
      )
      .join("");
  }

  function renderContact() {
    const container = document.getElementById("contact-links");
    container.innerHTML = `
      <a href="mailto:${contact.email}" class="contact-link">${contact.email}</a>      <a href="${contact.github}" class="contact-link" target="_blank" rel="noopener">GitHub</a>
      <a href="${contact.linkedin}" class="contact-link" target="_blank" rel="noopener">LinkedIn</a>
    `;
  }

  function initMobileMenu() {
    const toggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".nav");

    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen);
    });

    nav.querySelectorAll(".nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initModal() {
    document.querySelectorAll("[data-close-modal]").forEach((el) => {
      el.addEventListener("click", closeModal);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
  renderFilters();
  renderProjects();
  renderStack();
  renderContact();
  initMobileMenu();
  initModal();
})();
