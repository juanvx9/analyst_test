const progress = document.getElementById("progress");
const navLinks = Array.from(document.querySelectorAll(".top-nav a"));
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

function updateProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const pct = maxScroll <= 0 ? 0 : (window.scrollY / maxScroll) * 100;
  progress.style.width = `${pct}%`;
}

function updateActiveNav() {
  const offset = window.scrollY + 140;
  let activeId = sections[0]?.id;

  for (const section of sections) {
    if (section.offsetTop <= offset) {
      activeId = section.id;
    }
  }

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${activeId}`);
  });
}

window.addEventListener("scroll", () => {
  updateProgress();
  updateActiveNav();
});

updateProgress();
updateActiveNav();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

const modal = document.getElementById("chartModal");
const modalImage = modal.querySelector("img");
const modalClose = modal.querySelector(".modal-close");

function openModal(image) {
  modalImage.src = image.src;
  modalImage.alt = image.alt;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  modalImage.src = "";
  document.body.style.overflow = "";
}

document.querySelectorAll(".chart-frame img").forEach((image) => {
  image.addEventListener("click", () => openModal(image));
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    closeModal();
  }
});

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) {
    closeModal();
  }
});
