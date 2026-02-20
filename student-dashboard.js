const $ = (q) => document.querySelector(q);

const sidebar = $("#sidebar");
const toggleBtn = $("#sidebarToggle");
const openProfileBtn = $("#openProfileBtn");
const closeProfileBtn = $("#closeProfileBtn");
const profileDrawer = $("#profileDrawer");
const overlay = $("#overlay");
const logoutBtn = $("#logoutBtn");
const browseBtn = $("#browseBtn");

// ✅ Sidebar collapse toggle
toggleBtn?.addEventListener("click", () => {
  sidebar.classList.toggle("collapsed");
});

// ✅ Drawer open/close
function openDrawer() {
  profileDrawer.classList.add("open");
  overlay.classList.add("show");
  profileDrawer.setAttribute("aria-hidden", "false");
}
function closeDrawer() {
  profileDrawer.classList.remove("open");
  overlay.classList.remove("show");
  profileDrawer.setAttribute("aria-hidden", "true");
}

openProfileBtn?.addEventListener("click", openDrawer);
closeProfileBtn?.addEventListener("click", closeDrawer);
overlay?.addEventListener("click", closeDrawer);

// ✅ Logout
logoutBtn?.addEventListener("click", () => {
  const ok = confirm("Do you want to logout?");
  if (ok) {
    localStorage.removeItem("authToken");
    localStorage.removeItem("userRole");
    window.location.href = "stsignin.html";
  }
});

// ✅ Browse
browseBtn?.addEventListener("click", () => {
  const q = $("#searchBox").value.trim();
  alert(q ? `Searching: ${q}` : "Browsing events & clubs (demo).");
});

// ✅ Auto-active nav based on filename
(function setActiveNav() {
  const path = window.location.pathname.split("/").pop() || "student-dashboard.html";
  document.querySelectorAll(".nav a.nav-item").forEach(a => a.classList.remove("active"));
  const active = document.querySelector(`.nav a.nav-item[data-nav="${path}"]`);
  if (active) active.classList.add("active");
})();