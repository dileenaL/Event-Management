// ===========================
//  event-single.js
//  Single event detail page logic
//  Depends on: events-data.js (EVENTS array)
// ===========================

const STATUS_LABEL = {
  open: "Open",
  registered: "Registered",
  upcoming: "Upcoming",
  full: "Full"
};

// ── Find which event to show ──────────────────────────────────────────────
// Priority: URL param ?id=X  →  sessionStorage  →  first event
const urlParams  = new URLSearchParams(window.location.search);
const urlId      = urlParams.get("id");
const ssId       = sessionStorage.getItem("selectedEventId");
const selectedId = parseInt(urlId || ssId || "1", 10);

const event   = EVENTS.find(e => e.id === selectedId);
const content = document.getElementById("pageContent");

// ── Render ────────────────────────────────────────────────────────────────
if (!event) {
  content.innerHTML = `
    <div class="not-found">
      <div style="font-size:48px; margin-bottom:14px;">🔎</div>
      <div style="font-size:20px; font-weight:900; color:#111827; margin-bottom:8px;">Event not found</div>
      <div style="color:#6b7280; margin-bottom:20px;">The event you're looking for doesn't exist.</div>
      <a href="event-details.html" class="back-btn">← Back to Events</a>
    </div>`;
} else {

  document.title = `${event.name} | EVEXA`;
  document.getElementById("topbarTitle").textContent = event.name;

  const pct  = Math.round((event.seats.filled / event.seats.total) * 100);
  const left = event.seats.total - event.seats.filled;

  // CTA button based on status
  let ctaBtn = "";
  if (event.status === "registered") {
    ctaBtn = `<button class="btn-register btn-registered" disabled>✅ Already Registered</button>`;
  } else if (event.status === "full") {
    ctaBtn = `<button class="btn-register" disabled>⛔ Registration Full</button>`;
  } else if (event.status === "upcoming") {
    ctaBtn = `<button class="btn-register" disabled>🕐 Registration Not Open Yet</button>`;
  } else {
    ctaBtn = `<button class="btn-register" id="registerNowBtn">Register Now →</button>`;
  }

  content.innerHTML = `
    <a class="back-btn" href="event-details.html">← Back to Events</a>

    <img class="event-hero" src="${event.banner}" alt="${event.name}" />

    <div class="detail-layout">

      <!-- Left column -->
      <div class="detail-main">

        <div class="detail-section">
          <div class="detail-title-row">
            <div class="detail-title">${event.name}</div>
            <span class="status-badge ${event.status}">${STATUS_LABEL[event.status]}</span>
          </div>
          <div class="tag-row">
            ${event.tags.map(t => `<span class="tag">${t}</span>`).join("")}
          </div>
        </div>

        <div class="detail-section">
          <div class="detail-section-title">About this Event</div>
          <p class="detail-desc">${event.description}</p>
        </div>

        <div class="detail-section">
          <div class="detail-section-title">Event Details</div>
          <div class="info-list">
            <div class="info-item">
              <div class="info-icon-box">📅</div>
              <div>
                <div class="info-item-label">Date &amp; Time</div>
                <div class="info-item-value">${event.date} &middot; ${event.time}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon-box">🏛️</div>
              <div>
                <div class="info-item-label">Venue</div>
                <div class="info-item-value">${event.venue}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon-box">🏷️</div>
              <div>
                <div class="info-item-label">Organised by</div>
                <div class="info-item-value">${event.club}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon-box">💰</div>
              <div>
                <div class="info-item-label">Registration Fee</div>
                <div class="info-item-value">${event.fee}</div>
              </div>
            </div>
            <div class="info-item">
              <div class="info-icon-box">📧</div>
              <div>
                <div class="info-item-label">Contact</div>
                <div class="info-item-value">${event.contact}</div>
              </div>
            </div>
          </div>
        </div>

      </div>

      <!-- Right sidebar -->
      <div class="detail-sidebar">

        <div class="reg-card">
          <div class="reg-card-title">Registration</div>
          <div class="seats-label">
            <span>${left > 0 ? left + " seats left" : "No seats left"}</span>
            <span>${event.seats.filled} / ${event.seats.total}</span>
          </div>
          <div class="seats-bar-bg">
            <div class="seats-bar-fill" style="width:${pct}%"></div>
          </div>
          ${ctaBtn}
          <div class="reg-note">Registration closes 24 hrs before the event</div>
        </div>

        <div class="reg-card">
          <div class="reg-card-title">🏆 Prizes &amp; Recognition</div>
          <div class="prize-row">
            <span class="prize-icon">🥇</span>
            <span>${event.prizes}</span>
          </div>
          <div class="prize-row">
            <span class="prize-icon">📜</span>
            <span>Participation Certificate for all</span>
          </div>
        </div>

      </div>
    </div>
  `;

  // Register button handler
  document.getElementById("registerNowBtn")?.addEventListener("click", () => {
    const btn = document.getElementById("registerNowBtn");
    btn.textContent = "✅ Registered!";
    btn.classList.add("btn-registered");
    btn.disabled = true;
  });
}

// Logout
document.getElementById("logoutBtn")?.addEventListener("click", () => {
  if (confirm("Do you want to logout?")) {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    window.location.href = "stsignin.html";
  }
});