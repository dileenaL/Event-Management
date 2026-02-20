// ===========================
//  account-settings.js
// ===========================

// ── Toast ─────────────────────────────────────────────────────────────────
function showToast(msg, type) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = msg;
  toast.className = "toast show" + (type ? " " + type : "");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.className = "toast"; }, 3000);
}

// ── Tab switching ─────────────────────────────────────────────────────────
// This runs immediately — does NOT wait for DOMContentLoaded
// because the script is at the bottom of <body> so DOM is ready.
(function initTabs() {
  const tabs   = document.querySelectorAll(".stab");
  const panels = document.querySelectorAll(".spanel");

  tabs.forEach(function(btn) {
    btn.addEventListener("click", function() {
      // Remove active from all tabs
      tabs.forEach(function(t) { t.classList.remove("active"); });
      // Remove active from all panels
      panels.forEach(function(p) { p.classList.remove("active"); });

      // Activate clicked tab
      btn.classList.add("active");

      // Activate matching panel
      var panelId = "tab-" + btn.getAttribute("data-tab");
      var panel = document.getElementById(panelId);
      if (panel) panel.classList.add("active");
    });
  });
})();

// ── Profile form ──────────────────────────────────────────────────────────
(function() {
  var form = document.getElementById("profileForm");
  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      showToast("✅ Profile updated successfully!", "success");
    });
  }

  var resetBtn = document.getElementById("resetProfileBtn");
  if (resetBtn) {
    resetBtn.addEventListener("click", function() {
      document.getElementById("firstName").value   = "Arjun";
      document.getElementById("lastName").value    = "Kumar";
      document.getElementById("profileEmail").value = "arjun@example.com";
      document.getElementById("profilePhone").value = "+91 90000 00000";
      document.getElementById("profileBio").value  = "Passionate about tech events, hackathons, and building projects. Interested in UI/UX and web development.";
      showToast("↩️ Profile reset to defaults.");
    });
  }
})();

// ── Photo upload ──────────────────────────────────────────────────────────
(function() {
  function triggerUpload() {
    var input = document.getElementById("avatarInput");
    if (input) input.click();
  }

  var changeBtn = document.getElementById("changePhotoBtn");
  var editBtn   = document.getElementById("avatarEditBtn");
  if (changeBtn) changeBtn.addEventListener("click", triggerUpload);
  if (editBtn)   editBtn.addEventListener("click", triggerUpload);

  var avatarInput = document.getElementById("avatarInput");
  if (avatarInput) {
    avatarInput.addEventListener("change", function(e) {
      var file = e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function(ev) {
        document.getElementById("avatarImg").src = ev.target.result;
        showToast("📸 Photo updated!", "success");
      };
      reader.readAsDataURL(file);
    });
  }
})();

// ── Academic form ─────────────────────────────────────────────────────────
(function() {
  var form = document.getElementById("academicForm");
  if (form) {
    form.addEventListener("submit", function(e) {
      e.preventDefault();
      showToast("✅ Academic info saved!", "success");
    });
  }
})();

// ── Password validation ───────────────────────────────────────────────────
(function() {
  var newPwdEl = document.getElementById("newPwd");
  if (!newPwdEl) return;

  function setRule(id, passes) {
    var el = document.getElementById(id);
    if (!el) return;
    var text = el.textContent.slice(2); // strip leading symbol + space
    el.textContent = (passes ? "✓ " : "✗ ") + text;
    if (passes) { el.classList.add("pass"); }
    else        { el.classList.remove("pass"); }
  }

  newPwdEl.addEventListener("input", function() {
    var v = newPwdEl.value;
    setRule("rule-len",   v.length >= 8);
    setRule("rule-upper", /[A-Z]/.test(v));
    setRule("rule-num",   /[0-9]/.test(v));
  });

  var secForm = document.getElementById("securityForm");
  if (secForm) {
    secForm.addEventListener("submit", function(e) {
      e.preventDefault();
      var cur  = document.getElementById("currentPwd").value;
      var nw   = document.getElementById("newPwd").value;
      var conf = document.getElementById("confirmPwd").value;

      if (!cur)          return showToast("Enter your current password.", "error");
      if (nw.length < 8) return showToast("Password must be at least 8 characters.", "error");
      if (nw !== conf)   return showToast("Passwords do not match.", "error");

      showToast("🔒 Password updated successfully!", "success");
      secForm.reset();
      ["rule-len","rule-upper","rule-num"].forEach(function(id) {
        var el = document.getElementById(id);
        if (el) {
          el.classList.remove("pass");
          el.textContent = "✗ " + el.textContent.slice(2);
        }
      });
    });
  }

  var signOutBtn = document.getElementById("signOutAllBtn");
  if (signOutBtn) {
    signOutBtn.addEventListener("click", function() {
      if (confirm("Sign out from all devices?")) {
        showToast("👋 Signed out from all devices.");
      }
    });
  }
})();

// ── Theme selector ────────────────────────────────────────────────────────
(function() {
  document.querySelectorAll(".theme-card").forEach(function(card) {
    card.addEventListener("click", function() {
      document.querySelectorAll(".theme-card").forEach(function(c) {
        c.classList.remove("selected");
      });
      card.classList.add("selected");
      showToast("🎨 Theme set to " + card.getAttribute("data-theme") + ".");
    });
  });
})();

// ── Accent color picker ───────────────────────────────────────────────────
(function() {
  document.querySelectorAll(".color-dot").forEach(function(dot) {
    dot.addEventListener("click", function() {
      document.querySelectorAll(".color-dot").forEach(function(d) {
        d.classList.remove("active");
      });
      dot.classList.add("active");
      document.documentElement.style.setProperty("--primary", dot.getAttribute("data-color"));
      showToast("🎨 Accent color updated!", "success");
    });
  });
})();

// ── Logout ────────────────────────────────────────────────────────────────
(function() {
  var logoutBtn = document.getElementById("logoutBtn");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", function() {
      if (confirm("Do you want to logout?")) {
        localStorage.removeItem("authToken");
        localStorage.removeItem("userRole");
        window.location.href = "stsignin.html";
      }
    });
  }
})();