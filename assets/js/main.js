const toggle = document.querySelector("[data-nav-toggle]");
const nav = document.querySelector("[data-nav]");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

const reveals = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && reveals.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  reveals.forEach((item) => observer.observe(item));
} else {
  reveals.forEach((item) => item.classList.add("is-visible"));
}

document.querySelectorAll("[data-scroll]").forEach((button) => {
  button.addEventListener("click", () => {
    const target = document.querySelector(button.getAttribute("data-scroll"));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

const demoForm = document.querySelector("[data-demo-form]");

if (demoForm) {
  const warning = demoForm.querySelector(".form-note");
  const success = demoForm.querySelector(".success-message");

  demoForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(demoForm);
    const required = ["name", "org", "contact", "demand"];
    const missing = required.some((key) => !String(formData.get(key) || "").trim());

    warning.classList.remove("is-visible");
    success.classList.remove("is-visible");

    if (missing) {
      warning.classList.add("is-visible");
      return;
    }

    success.classList.add("is-visible");
    demoForm.reset();
  });
}
