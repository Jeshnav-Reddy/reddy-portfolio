
const $ = (s, scope = document) => scope.querySelector(s);
const $$ = (s, scope = document) => [...scope.querySelectorAll(s)];

const preloader = $("#preloader");
const loadNumber = $("#loadNumber");
const header = $("#header");
const menuToggle = $("#menuToggle");
const navLinks = $("#navLinks");
const cursorGlow = $("#cursorGlow");
const progressBar = $("#scrollProgress");
const heroVisual = $("#heroVisual");

// UPDATE COPYRIGHT YEAR
const yearElement = $("#year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// PRELOADER
let load = 0;

const timer = setInterval(() => {
  load = Math.min(load + Math.ceil(Math.random() * 13), 100);

  if (loadNumber) {
    loadNumber.textContent = String(load).padStart(2, "0");
  }

  if (load >= 100) {
    clearInterval(timer);
  }
}, 90);

let loaderHidden = false;

function hideLoader() {
  if (loaderHidden) return;

  loaderHidden = true;

  if (loadNumber) {
    loadNumber.textContent = "100";
  }

  setTimeout(() => {
    preloader?.classList.add("done");
  }, 250);
}

window.addEventListener("load", hideLoader);
setTimeout(hideLoader, 2600);

// HEADER AND SCROLL PROGRESS
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;

  header?.classList.toggle("scrolled", scrollY > 30);

  if (progressBar) {
    progressBar.style.width =
      (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  }
}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// MOBILE NAVIGATION
function closeMenu() {
  navLinks?.classList.remove("open");

  menuToggle?.setAttribute("aria-expanded", "false");
  menuToggle?.setAttribute("aria-label", "Open navigation");
}

menuToggle?.addEventListener("click", () => {
  if (!navLinks) return;

  const open = navLinks.classList.toggle("open");

  menuToggle.setAttribute("aria-expanded", String(open));

  menuToggle.setAttribute(
    "aria-label",
    open ? "Close navigation" : "Open navigation"
  );
});

$$(".nav-links a").forEach(link => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

// SCROLL REVEAL ANIMATIONS
const revealItems = $$(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -35px 0px"
    }
  );

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = (index % 4) * 65 + "ms";
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach(item => {
    item.classList.add("visible");
  });
}

// DESKTOP CURSOR GLOW
if (matchMedia("(pointer: fine)").matches && cursorGlow) {
  window.addEventListener(
    "pointermove",
    event => {
      cursorGlow.style.left = event.clientX + "px";
      cursorGlow.style.top = event.clientY + "px";
    },
    { passive: true }
  );
} else if (cursorGlow) {
  cursorGlow.hidden = true;
}

// HERO PARALLAX EFFECT
if (
  heroVisual &&
  matchMedia("(pointer: fine)").matches
) {
  const hero = $("#home");

  hero?.addEventListener("pointermove", event => {
    const rect = hero.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;

    heroVisual.style.transform =
      `translate(${x * 13}px, ${y * 13}px)`;
  });

  hero?.addEventListener("pointerleave", () => {
    heroVisual.style.transform = "translate(0, 0)";
  });
}

// ACTIVE NAVIGATION LINK
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          $$(".nav-link").forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  $$("main section[id]").forEach(section => {
    sectionObserver.observe(section);
  });
}

// PROJECT CARD 3D TILT
const project = $("[data-tilt]");

if (
  project &&
  matchMedia("(pointer: fine)").matches
) {
  project.addEventListener("pointermove", event => {
    const rect = project.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    project.style.transform =
      `perspective(1200px) rotateX(${(0.5 - y) * 2.5}deg) rotateY(${(x - 0.5) * 2.5}deg)`;
  });

  project.addEventListener("pointerleave", () => {
    project.style.transform =
      "perspective(1200px) rotateX(0) rotateY(0)";
  });
}

// MAGNETIC BUTTON EFFECT
if (matchMedia("(pointer: fine)").matches) {
  $$(".magnetic").forEach(element => {
    element.addEventListener("pointermove", event => {
      const rect = element.getBoundingClientRect();

      const dx =
        event.clientX - (rect.left + rect.width / 2);

      const dy =
        event.clientY - (rect.top + rect.height / 2);

      element.style.transform =
        `translate(${dx * 0.07}px, ${dy * 0.07}px)`;
    });

    element.addEventListener("pointerleave", () => {
      element.style.transform = "";
    });
  });
}
