// Buttons
let registerButtons = document.querySelectorAll(".btn-register");
let bookmarkButtons = document.querySelectorAll(".btn-bookmark");

// Overlays and forms
let registerOverlay = document.getElementById("register-overlay");
let bookmarkOverlay = document.getElementById("bookmark-overlay");

let registerConfirmOverlay = document.getElementById("register-confirm-overlay");
let bookmarkConfirmOverlay = document.getElementById("bookmark-confirm-overlay");

let registerForm = document.getElementById("register-form");
let bookmarkForm = document.getElementById("bookmark-form");

let registerBack = document.getElementById("register-back");
let bookmarkBack = document.getElementById("bookmark-back");

function showOverlay(overlay) {
  if (overlay) {
    overlay.classList.remove("hidden");
  }
}

function hideOverlay(overlay) {
  if (overlay) {
    overlay.classList.add("hidden");
  }
}

/* --- Open input overlay --- */

registerButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    showOverlay(registerOverlay);
  });
});

bookmarkButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    showOverlay(bookmarkOverlay);
  });
});

/* --- Go to confirmation overlays --- */

if (registerForm) {
  registerForm.addEventListener("submit", function (event) {
    event.preventDefault();
    hideOverlay(registerOverlay);
    showOverlay(registerConfirmOverlay);
  });
}

if (bookmarkForm) {
  bookmarkForm.addEventListener("submit", function (event) {
    event.preventDefault();
    hideOverlay(bookmarkOverlay);
    showOverlay(bookmarkConfirmOverlay);
  });
}

/* --- Close confirmation button --- */

if (registerBack) {
  registerBack.addEventListener("click", function () {
    hideOverlay(registerConfirmOverlay);
  });
}

if (bookmarkBack) {
  bookmarkBack.addEventListener("click", function () {
    hideOverlay(bookmarkConfirmOverlay);
  });
}

/* --- Close when clicking outside Overlay --- */

[registerOverlay, bookmarkOverlay, registerConfirmOverlay, bookmarkConfirmOverlay]
  .forEach(function (overlay) {
    if (!overlay) return;
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) {
        hideOverlay(overlay);
      }
    });
  });

/* --- Close with Esc key --- */

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    hideOverlay(registerOverlay);
    hideOverlay(bookmarkOverlay);
    hideOverlay(registerConfirmOverlay);
    hideOverlay(bookmarkConfirmOverlay);
  }
});
