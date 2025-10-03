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


/**************date-of-birth***************/
  const elem = document.getElementById('dob');
  if (elem) {
    new Datepicker(elem, {
      autohide: true,
      format: 'dd-mm-yyyy',
      maxDate: new Date(),
    });
  }

/**************other-select-field***************/

// document.querySelectorAll('.choices-with-other').forEach(select => {
//   const choicesInstance = new Choices(select, {
//     removeItemButton: select.multiple,
//     searchEnabled: false,
//     itemSelectText: '',
//   });

//   select.addEventListener('change', function(event) {
//     const otherBoxId = select.getAttribute('name') + 'otherBox';
//     const otherBox = document.getElementById(otherBoxId);

//     let selectedValues = [];

//     if (select.multiple) {
//       // Only map if event.detail.choices exists
//       if (event.detail && Array.isArray(event.detail.choices)) {
//         selectedValues = event.detail.choices.map(c => c.value);
//       } else {
//         selectedValues = [];
//       }
//     } else {
//       // single select fallback
//       selectedValues = [event.detail && event.detail.value ? event.detail.value : select.value];
//     }

//     if (selectedValues.includes('Other')) {
//       otherBox?.classList.remove('d-none');
//     } else {
//       otherBox?.classList.add('d-none');
//     }
//   });
// });
document.querySelectorAll('.choices-with-other').forEach(select => {
  const choicesInstance = new Choices(select, {
    removeItemButton: select.multiple,
    searchEnabled: false,
    itemSelectText: '',
  });

  const otherBoxId = select.getAttribute('name').replace('[]','') + 'otherBox';
  const otherBox = document.getElementById(otherBoxId);

  const toggleotherBox = () => {
    let selectedValues = [];

    if (select.multiple) {
      selectedValues = choicesInstance.getValue(true); // gets array of selected values
    } else {
      selectedValues = [select.value];
    }

    if (selectedValues.includes('other')) {
      otherBox?.classList.remove('d-none');
    } else {
      otherBox?.classList.add('d-none');
    }
  };

  // Listen for changes
  select.addEventListener('change', toggleotherBox);
  select.addEventListener('addItem', toggleotherBox);
  select.addEventListener('removeItem', toggleotherBox);

  // Initial check on page load
  toggleotherBox();
});




/**********************find multi-select on yes/no************************************/
  // Find all select elements that control conditional boxes
  document.querySelectorAll('select[data-toggle-box]').forEach(select => {
    const targetId = select.dataset.toggleBox; // get the id of the box to toggle
    const targetBox = document.getElementById(targetId);

    if (!targetBox) return;

    const toggleBox = () => {
      if (select.value.toLowerCase() === 'yes') {
        targetBox.classList.remove('d-none');
      } else {
        targetBox.classList.add('d-none');

        // Optional: reset inner inputs
        targetBox.querySelectorAll('select, input').forEach(el => {
          if (el.tagName === 'SELECT') el.selectedIndex = -1;
          else if (el.type === 'text') el.value = '';
        });
      }
    };

    // Initial toggle on page load
    toggleBox();

    // Listen for changes
    select.addEventListener('change', toggleBox);
  });

  /**************consent-check***************/
  const consentCheck = document.getElementById('consentCheck');
  const consentBtn = document.getElementById('consentBtn');

  if (consentCheck && consentBtn) {
    consentCheck.addEventListener('change', function () {
      if (this.checked) {
        consentBtn.classList.remove('disabled');
        consentBtn.setAttribute('aria-disabled', 'false');
      } else {
        consentBtn.classList.add('disabled');
        consentBtn.setAttribute('aria-disabled', 'true');
      }
    });
  }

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

  // Next button
  document.querySelectorAll(".next_tab").forEach(nextBtn => {
    nextBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const active = document.querySelector(".form_tab .nav-link.active");
      const i = items.indexOf(active);
      if (i >= 0 && i < items.length - 1) {
        items[i].classList.add("complete"); // mark current step complete
        new bootstrap.Tab(items[i + 1]).show();
      }
    });
  });

  // Previous button
  document.querySelectorAll(".prev_tab").forEach(prevBtn => {
    prevBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const active = document.querySelector(".form_tab .nav-link.active");
      const i = items.indexOf(active);
      if (i > 0) {
        items[i].classList.remove("complete"); // going back, undo current
        new bootstrap.Tab(items[i - 1]).show();
      }
    });
  });

  // When clicking tab headers directly
  items.forEach((item, index) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const activeIndex = items.findIndex(el => el.classList.contains("active"));

      // If moving forward, mark all previous steps complete
      if (index > activeIndex) {
        for (let j = 0; j < index; j++) {
          items[j].classList.add("complete");
        }
      } 
      // If moving backward, remove complete from later steps
      else {
        for (let j = index + 1; j < items.length; j++) {
          items[j].classList.remove("complete");
        }
      }

      new bootstrap.Tab(item).show();
    });
  });
}

bootstrapTabControl();



  //  const niceSelects = document.querySelectorAll(".niceselect");

  // if (niceSelects.length > 0) {
  //   niceSelects.forEach(select => {
  //     if (typeof window.jQuery !== "undefined" && typeof jQuery(select).niceSelect === "function") {
  //       jQuery(select).niceSelect(); 
  //     }
  //   });
  // }

});

