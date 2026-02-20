// ===========================
// certificate-generated.js
// ===========================
const $ = (q) => document.querySelector(q);

const sidebar = $("#sidebar");
const menuBtn = $("#menuBtn");
const logoutBtn = $("#logoutBtn");

const searchBox = $("#searchBox");
const filterStatus = $("#filterStatus");

const grid = $("#grid");
const emptyState = $("#emptyState");

const overlay = $("#overlay");
const modal = $("#modal");
const closeModalBtn = $("#closeModalBtn");
const previewImg = $("#previewImg");
const modalTitle = $("#modalTitle");
const modalSub = $("#modalSub");
const downloadBtn = $("#downloadBtn");
const copyIdBtn = $("#copyIdBtn");

// Demo certificate data
const certificates = [
  {
    id: "CERT-2026-0019",
    event: "Web Workshop",
    date: "10 Feb 2026",
    status: "available",
    img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1400&auto=format&fit=crop&q=60"
  },
  {
    id: "CERT-2026-0024",
    event: "AI Bootcamp",
    date: "22 Jan 2026",
    status: "available",
    img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=1400&auto=format&fit=crop&q=60"
  },
  {
    id: "CERT-2026-0031",
    event: "Robo Race 2026",
    date: "18 Apr 2026",
    status: "processing",
    img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=1400&auto=format&fit=crop&q=60"
  }
];

function pill(status){
  const label = status === "available" ? "Available" : "Processing";
  return `<span class="pill ${status}">${label}</span>`;
}

function cardTemplate(c){
  return `
    <div class="card">
      <div class="thumb">
        <img src="${c.img}" alt="Certificate thumbnail"/>
      </div>
      <div class="card-body">
        <div class="card-title">${c.event}</div>
        <div class="card-sub">${c.date}</div>

        <div class="meta">
          ${pill(c.status)}
          <span class="pill id">${c.id}</span>
        </div>
      </div>

      <div class="card-actions">
        <button class="btn ghost" type="button" data-preview="${c.id}">Preview</button>
        <button class="btn primary" type="button" data-download="${c.id}" ${c.status!=="available" ? "disabled" : ""}>
          Download
        </button>
      </div>
    </div>
  `;
}

function render(){
  const q = (searchBox.value || "").trim().toLowerCase();
  const f = filterStatus.value;

  const filtered = certificates.filter(c => {
    const matchQ = c.event.toLowerCase().includes(q) || c.id.toLowerCase().includes(q);
    const matchF = (f === "all") ? true : c.status === f;
    return matchQ && matchF;
  });

  grid.innerHTML = filtered.map(cardTemplate).join("");
  emptyState.hidden = filtered.length !== 0;

  // Wire buttons
  grid.querySelectorAll("[data-preview]").forEach(btn => {
    btn.addEventListener("click", () => openPreview(btn.dataset.preview));
  });

  grid.querySelectorAll("[data-download]").forEach(btn => {
    btn.addEventListener("click", () => quickDownload(btn.dataset.download));
  });
}

function openPreview(certId){
  const cert = certificates.find(c => c.id === certId);
  if (!cert) return;

  modalTitle.textContent = cert.event;
  modalSub.textContent = `${cert.id} • ${cert.date}`;
  previewImg.src = cert.img;

  if (cert.status === "available") {
    downloadBtn.classList.remove("ghost");
    downloadBtn.classList.add("primary");
    downloadBtn.textContent = "Download";
    downloadBtn.removeAttribute("aria-disabled");
    downloadBtn.style.pointerEvents = "auto";
    downloadBtn.href = cert.img; // demo (replace with actual PDF URL)
  } else {
    downloadBtn.classList.remove("primary");
    downloadBtn.classList.add("ghost");
    downloadBtn.textContent = "Processing...";
    downloadBtn.setAttribute("aria-disabled", "true");
    downloadBtn.style.pointerEvents = "none";
    downloadBtn.href = "#";
  }

  copyIdBtn.dataset.copy = cert.id;

  overlay.classList.add("show");
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
}

function closePreview(){
  overlay.classList.remove("show");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
}

function quickDownload(certId){
  const cert = certificates.find(c => c.id === certId);
  if (!cert) return;

  if (cert.status !== "available") {
    alert("Certificate is still processing.");
    return;
  }

  // Demo: open the image in new tab as "download"
  window.open(cert.img, "_blank");
}

copyIdBtn.addEventListener("click", async () => {
  const id = copyIdBtn.dataset.copy;
  if (!id) return;
  try{
    await navigator.clipboard.writeText(id);
    alert("Certificate ID copied!");
  }catch{
    alert("Copy failed. Please copy manually: " + id);
  }
});

overlay.addEventListener("click", closePreview);
closeModalBtn.addEventListener("click", closePreview);

searchBox.addEventListener("input", render);
filterStatus.addEventListener("change", render);

// Mobile sidebar
menuBtn?.addEventListener("click", () => {
  sidebar.classList.toggle("show");
});

// Logout demo
logoutBtn?.addEventListener("click", () => {
  const ok = confirm("Do you want to logout?");
  if (ok) alert("Logged out (demo). Redirect to login page here.");
});

// ✅ Auto-active nav based on filename
(function setActiveNav(){
  const path = window.location.pathname.split("/").pop() || "student-dashboard.html";
  document.querySelectorAll(".nav a.nav-item").forEach(a => a.classList.remove("active"));
  const active = document.querySelector(`.nav a.nav-item[data-nav="${path}"]`);
  if (active) active.classList.add("active");
})();

render();
