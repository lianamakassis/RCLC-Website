document.addEventListener("DOMContentLoaded", () => {
  // Mobile menu toggle
  const menuToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".primary-nav");

  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  // Catalogue filtering (Art & Languages)
  const filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
  const cards = document.querySelectorAll("[data-category]");

  if (filterButtons.length && cards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.dataset.filter;

        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        cards.forEach((card) => {
          const categories = (card.dataset.category || "").split(" ");
          const show = selected === "all" || categories.includes(selected);
          card.style.display = show ? "" : "none";
        });
      });
    });
  }

  // Enquiry form validation
  const form = document.querySelector("#enquiry-form");
  const statusEl = document.querySelector("#form-status");

  if (form && statusEl) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = form.querySelector("#parent-name")?.value.trim();
      const email = form.querySelector("#parent-email")?.value.trim();
      const programmeSelect = form.querySelector("#programme");
      const programmeValue = programmeSelect?.value.trim();
      const programmeLabel =
        programmeSelect?.selectedOptions?.[0]?.textContent?.trim() || programmeValue;
      const details = form.querySelector("#details")?.value.trim();

      if (!name || !email || !programmeValue || !details) {
        statusEl.textContent = "Please complete all required fields before submitting.";
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        statusEl.textContent = "Please enter a valid email address.";
        return;
      }

      statusEl.textContent = `Thank you, ${name}. Your enquiry for ${programmeLabel} has been received.`;
      form.reset();
    });
  }
});
