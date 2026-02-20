// ===========================
//  event-details.js
//  Events grid page logic
//  Depends on: events-data.js (EVENTS array)
// ===========================

const STATUS_LABEL = {
  open: "Open",
  registered: "Registered",
  upcoming: "Upcoming",
  full: "Full"
};

let currentFilter = "all";
let currentSearch = "";

function seatsPercent(e) {
  return Math.round((e.seats.filled / e.seats.total) * 100);
}

function renderCard(e) {
  const pct  = seatsPercent(e);
  const left = e.seats.total - e.seats.filled;

  return `
    <div class="event-card" data-id="${e.id}" role="button" tabindex="0" aria-label="View details for ${e.name}">
      <img class="event-banner" src="${e.banner}" alt="${e.name}" loading="lazy" />

      <div class="event-body">
        <div class="event-title-row">
          <div class="event-name">${e.name}</div>
          <span class="status-badge ${e.status}">${STATUS_LABEL[e.status]}</span>
        </div>

        <div class="event-meta">
          <div class="meta-row">
            <span class="meta-icon">📅</span>
            <span class="meta-label">${e.date}</span>&nbsp;·&nbsp;<span>${e.time}</span>
          </div>
          <div class="meta-row">
            <span class="meta-icon">🏛️</span>
            <span>${e.venue}</span>
          </div>
          <div class="meta-row">
            <span class="meta-icon">🏷️</span>
            <span>${e.club}</span>
          </div>
        </div>

        <div class="seats-bar-wrap">
          <div class="seats-bar-bg">
            <div class="seats-bar-fill" style="width:${pct}%"></div>
          </div>
        </div>
      </div>

      <div class="event-footer">
        <div class="seats-info">
          <span>${left > 0 ? left + " seats left" : "No seats left"}</span>
          &nbsp;/ ${e.seats.total} total
        </div>
        <span class="view-link">View details →</span>
      </div>
    </div>
  `;
}

function getFiltered() {
  return EVENTS.filter(e => {
    const matchFilter = currentFilter === "all" || e.status === currentFilter;
    const q = currentSearch.toLowerCase();
    const matchSearch =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.club.toLowerCase().includes(q) ||
      e.venue.toLowerCase().includes(q) ||
      e.tags.some(t => t.toLowerCase().includes(q));
    return matchFilter && matchSearch;
  });
}

function renderGrid() {
  const grid = document.getElementById("eventsGrid");
  const filtered = getFiltered();

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results">No events found. Try a different filter or search.</div>`;
    return;
  }

  grid.innerHTML = filtered.map(renderCard).join("");

  grid.querySelectorAll(".event-card").forEach(card => {
    const open = () => {
      const id = card.dataset.id;
      sessionStorage.setItem("selectedEventId", id);
      window.location.href = `event-single.html?id=${id}`;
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

// Initial render on page load
renderGrid();