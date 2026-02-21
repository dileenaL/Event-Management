// ===========================
//  clubs.js
//  Clubs grid page logic
//  Depends on: clubs-data.js
// ===========================

let currentFilter = "all";
let currentSearch = "";

function renderCard(c) {
  const joinedBadge = c.joinStatus
    ? `<span class="club-joined-badge">✅ Joined</span>`
    : "";

  return `
    <div class="club-card" data-id="${c.id}" role="button" tabindex="0" aria-label="View ${c.name}">
      <div class="club-banner" style="background: linear-gradient(135deg, ${c.color}22, ${c.color}44);">
        <div class="club-logo-big">${c.logo}</div>
        <div class="club-category-tag" style="background:${c.color}22; color:${c.color}; border-color:${c.color}44;">
          ${c.category}
        </div>
      </div>

      <div class="club-body">
        <div class="club-name-row">
          <div class="club-name">${c.name}</div>
          ${joinedBadge}
        </div>
        <div class="club-tagline">${c.tagline}</div>
        <p class="club-desc">${c.description.slice(0, 110)}...</p>

        <div class="club-meta-row">
          <div class="club-meta-item">👥 <span>${c.members} members</span></div>
          <div class="club-meta-item">📅 <span>Est. ${c.founded}</span></div>
        </div>
      </div>

      <div class="club-footer">
        <div class="club-people">
          <div class="mini-av" style="background:${c.color}">${c.chairperson.avatar}</div>
          <div class="mini-av" style="background:${c.color}99">${c.viceChair.avatar}</div>
          <div class="club-people-label">Chair & Vice</div>
        </div>
        <span class="view-link">View details →</span>
      </div>
    </div>
  `;
}

function getFiltered() {
  return CLUBS.filter(c => {
    const matchFilter = currentFilter === "all" || c.category === currentFilter;
    const q = currentSearch.toLowerCase();
    const matchSearch = !q ||
      c.name.toLowerCase().includes(q) ||
      c.tagline.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q);
    return matchFilter && matchSearch;
  });
}

function renderGrid() {
  const grid = document.getElementById("clubsGrid");
  const filtered = getFiltered();

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results">No clubs found. Try a different filter or search.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(renderCard).join("");

  grid.querySelectorAll(".club-card").forEach(card => {
    const open = () => {
      sessionStorage.setItem("selectedClubId", card.dataset.id);
      window.location.href = `club-single.html?id=${card.dataset.id}`;
    };
    card.addEventListener("click", open);
    card.addEventListener("keydown", ev => {
      if (ev.key === "Enter" || ev.key === " ") open();
    });
  });
}

// Filter buttons
document.getElementById("filterBar")?.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderGrid();
  });
});

// Search
document.getElementById("searchBox")?.addEventListener("input", e => {
  currentSearch = e.target.value;
  renderGrid();
});

// Logout
document.getElementById("logoutBtn")?.addEventListener("click", () => {
  if (confirm("Do you want to logout?")) {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    window.location.href = "stsignin.html";
  }
});

renderGrid();