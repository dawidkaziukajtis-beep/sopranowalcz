// ── Menu ─────────────────────────────────────────────────────────────
//  Treść menu pochodzi z pliku menu.js – tam wprowadzaj zmiany.
// ─────────────────────────────────────────────────────────────────────

function renderMenu() {
  const container = document.getElementById("menuGroups");
  if (!container || typeof MENU === "undefined") return;

  container.innerHTML = MENU.groups
    .map(
      (group) => `
      <div class="menu-group">
        <h3>${group.title}</h3>
        ${group.items
          .map(
            (item) => `
          <div class="menu-item">
            <div class="menu-item-head">
              <h4>${item.n ? item.n + ". " : ""}${item.name}</h4>
              ${item.p ? `<span class="dots"></span><span class="price">${item.p.join(" / ")}</span>` : ""}
            </div>
            ${item.desc ? `<p>${item.desc}</p>` : ""}
          </div>`
          )
          .join("")}
      </div>`
    )
    .join("");

  const note = document.getElementById("menuNote");
  if (note && MENU.note) note.textContent = MENU.note;

  const sizes = document.getElementById("menuSizes");
  if (sizes && MENU.sizes) {
    sizes.innerHTML = MENU.sizes.map((s) => `<span>${s}</span>`).join("");
  }
}

renderMenu();

// ── Nawigacja mobilna ────────────────────────────────────────────────
const navToggle = document.getElementById("navToggle");
const nav = document.getElementById("nav");

navToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Zamknij menu" : "Otwórz menu");
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
    navToggle.setAttribute("aria-label", "Otwórz menu");
  });
});

// ── Delikatne pojawianie się sekcji przy przewijaniu ─────────────────
const revealEls = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
  );

  revealEls.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 90}ms`;
    revealObserver.observe(el);
  });
} else {
  revealEls.forEach((el) => el.classList.add("in"));
}

// ── Godziny otwarcia [od, do] w godzinach, indeks = getDay() ─────────
const HOURS = {
  0: [13, 21], // niedziela
  1: [11, 21],
  2: [11, 21],
  3: [11, 21],
  4: [11, 21],
  5: [12, 22],
  6: [12, 23],
};

const DAY_NAMES = ["niedzielę", "poniedziałek", "wtorek", "środę", "czwartek", "piątek", "sobotę"];

function nextOpening(day, minutes) {
  for (let i = 0; i < 7; i++) {
    const d = (day + i) % 7;
    const open = HOURS[d][0];
    if (i === 0 && minutes < open * 60) return `dziś o ${open}:00`;
    if (i === 1) return `jutro o ${open}:00`;
    if (i > 1) return `w ${DAY_NAMES[d]} o ${open}:00`;
  }
  return "";
}

function updateStatus() {
  const now = new Date();
  const day = now.getDay();
  const minutes = now.getHours() * 60 + now.getMinutes();
  const [openH, closeH] = HOURS[day];

  const el = document.getElementById("openStatus");
  if (el) {
    const isOpen = minutes >= openH * 60 && minutes < closeH * 60;
    if (isOpen) {
      el.textContent = `Otwarte teraz · do ${closeH}:00`;
      el.classList.add("open");
      el.classList.remove("closed");
    } else {
      el.textContent = `Zamknięte · otwieramy ${nextOpening(day, minutes)}`;
      el.classList.add("closed");
      el.classList.remove("open");
    }
  }

  document.querySelectorAll("[data-day]").forEach((row) => {
    row.classList.toggle("today", Number(row.dataset.day) === day);
  });
}

updateStatus();
setInterval(updateStatus, 60_000);

// ── Rok w stopce ─────────────────────────────────────────────────────
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
