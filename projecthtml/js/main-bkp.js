document.addEventListener("DOMContentLoaded", () => {

/**************password-eye-slash***************/
// Function to toggle password visibility
const togglePasswordField = (passwordFieldId, toggleIconId) => {
    const passwordField = document.getElementById(passwordFieldId);
    const toggleIcon = document.getElementById(toggleIconId);

    if (toggleIcon && passwordField) {
        toggleIcon.addEventListener('click', () => {
            if (passwordField.type === 'password') {
                passwordField.type = 'text';
                toggleIcon.classList.remove('fa-eye');
                toggleIcon.classList.add('fa-eye-slash');
            } else {
                passwordField.type = 'password';
                toggleIcon.classList.remove('fa-eye-slash');
                toggleIcon.classList.add('fa-eye');
            }
        });
    }
};

// Apply toggle to both password and confirm password fields
togglePasswordField('password-field', 'toggle-icon');
togglePasswordField('confirm-password-field', 'confirm-toggle-icon');

/**************bg-color***************/

  document.querySelectorAll("[data-bg-color]").forEach(el => {
    const bgColor = el.dataset.bgColor; // get value of data-bg-color
    el.style.backgroundColor = bgColor;
  });




/**************form-functionality***************/
 const inputs = document.querySelectorAll(".signup_form_style_two .form-control:not([type='submit'])");

  // Input event
  inputs.forEach(input => {
    input.addEventListener("input", function () {
      const topText = this.closest(".form-group")?.querySelector(".top_text");
      const hasValue = this.value.trim() !== "";

      this.classList.toggle("animated", hasValue);
      if (topText) topText.classList.toggle("animated", hasValue);
    });

    // Focus
    input.addEventListener("focus", function () {
      const topText = this.closest(".form-group")?.querySelector(".top_text");
      if (topText) topText.classList.add("animated");
    });

    // Blur
    input.addEventListener("blur", function () {
      const topText = this.closest(".form-group")?.querySelector(".top_text");
      if (topText && !this.value.trim()) {
        topText.classList.remove("animated");
      }
    });
  });

  // WOW.js body scroll animation
  function bodyScroll() {
    const bodyAnimation = document.body.dataset.scrollAnimation === "true";
    if (bodyAnimation) {
      new WOW().init();
    }
  }

  bodyScroll();

/**************form-steps***************/
  function bootstrapTabControl() {
  const items = [...document.querySelectorAll(".nav-link")];
  const panes = [...document.querySelectorAll(".tab-pane")];

  // Mark initially active tab as complete
  document.querySelector(".form_tab .nav-link.active")?.classList.add("complete");

  // Helper to get active index
  const getActiveIndex = () => items.findIndex(item => item.classList.contains("active"));

  // Next button
  document.querySelectorAll(".next_tab").forEach(nextBtn => {
    nextBtn.addEventListener("click", () => {
      const i = getActiveIndex();
      if (i >= 0 && i < items.length - 1) {
        if (items[i + 1] && panes[i + 1]) {
          items[i].classList.remove("active");
          items[i + 1].classList.add("active", "complete");

          panes[i].classList.remove("show", "active");
          panes[i + 1].classList.add("show", "active");
        }
      }
    });
  });

  // Previous button
  document.querySelectorAll(".prev_tab").forEach(prevBtn => {
    prevBtn.addEventListener("click", () => {
      const i = getActiveIndex();
      if (i > 0) {
        if (items[i - 1] && panes[i - 1]) {
          items[i].classList.remove("active", "complete");
          items[i - 1].classList.add("active");

          panes[i].classList.remove("show", "active", "complete");
          panes[i - 1].classList.add("show", "active");
        }
      }
    });
  });
}

bootstrapTabControl();


   const niceSelects = document.querySelectorAll(".niceselect");

  if (niceSelects.length > 0) {
    niceSelects.forEach(select => {
      if (typeof window.jQuery !== "undefined" && typeof jQuery(select).niceSelect === "function") {
        jQuery(select).niceSelect(); 
      }
    });
  }

});

