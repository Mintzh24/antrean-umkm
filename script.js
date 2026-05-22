// JavaScript untuk Kontrol Popup
window.openAboutPopupFunc = function() {
  const aboutPopup = document.getElementById("aboutPopup");
  if (aboutPopup) {
    aboutPopup.classList.add("active");
    document.body.style.overflow = "hidden";
  }
};

window.openPrivacyPopupFunc = function() {
  const privacyPopup = document.getElementById("privacyPopup");
  if (privacyPopup) {
    privacyPopup.classList.add("active");
    document.body.style.overflow = "hidden";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  const aboutPopup = document.getElementById("aboutPopup");
  const privacyPopup = document.getElementById("privacyPopup");
  
  const closeAboutPopup = document.getElementById("closeAboutPopup");
  const closePrivacyPopup = document.getElementById("closePrivacyPopup");

  if (closeAboutPopup) {
    closeAboutPopup.addEventListener("click", () => {
      aboutPopup.classList.remove("active");
      checkRemainingPopups();
    });
  }

  if (closePrivacyPopup) {
    closePrivacyPopup.addEventListener("click", () => {
      privacyPopup.classList.remove("active");
      checkRemainingPopups();
    });
  }

  // Menutup popup jika mengklik area gelap di luar kotak putih
  window.addEventListener("click", (e) => {
    if (e.target === aboutPopup) {
      aboutPopup.classList.remove("active");
      checkRemainingPopups();
    }
    if (e.target === privacyPopup) {
      privacyPopup.classList.remove("active");
      checkRemainingPopups();
    }
  });
});

// Menutup popup dengan tombol ESC di keyboard
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const aboutPopup = document.getElementById("aboutPopup");
    const privacyPopup = document.getElementById("privacyPopup");
    
    if (aboutPopup) aboutPopup.classList.remove("active");
    if (privacyPopup) privacyPopup.classList.remove("active");
    checkRemainingPopups();
  }
});

// Mengecek apakah masih ada popup yang terbuka sebelum mengembalikan scroll layar utama
function checkRemainingPopups() {
  const aboutActive = document.getElementById("aboutPopup")?.classList.contains("active");
  const privacyActive = document.getElementById("privacyPopup")?.classList.contains("active");
  
  if (!aboutActive && !privacyActive) {
    document.body.style.overflow = "auto";
  }
}