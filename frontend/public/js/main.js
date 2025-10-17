document.addEventListener("DOMContentLoaded", () => {
  function bootstrapTabControl() {
    const items = [...document.querySelectorAll(".nav-link")];

    // Next button
    document.querySelectorAll(".next_tab").forEach(nextBtn => {
      nextBtn.addEventListener("click", (e) => {
        e.preventDefault();
        console.log("✅ Next clicked");
        const active = document.querySelector(".form_tab .nav-link.active");
        const i = items.indexOf(active);
        if (i >= 0 && i < items.length - 1) {
          console.log("Active tab index:", i);
          new window.bootstrap.Tab(items[i + 1]).show();
          setTimeout(() => items[i].classList.add("complete"), 50);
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
          items[i - 1].classList.remove("complete");
          new window.bootstrap.Tab(items[i - 1]).show();
        }
      });
    });

    // Tab headers click
    items.forEach((item, index) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const activeIndex = items.findIndex(el => el.classList.contains("active"));
        if (index > activeIndex) {
          for (let j = 0; j < index; j++) items[j].classList.add("complete");
        } else {
          for (let j = index + 1; j < items.length; j++) items[j].classList.remove("complete");
        }
        new window.bootstrap.Tab(item).show();
      });
    });
  }

  window.addEventListener("load", bootstrapTabControl);
});
