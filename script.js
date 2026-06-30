// ================================
// CURSOR GLOW
// ================================
const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (event) => {
  if (cursorGlow) {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  }
});

// ================================
// SCROLL PROGRESS BAR
// ================================
const progressBar = document.querySelector(".scroll-progress");

window.addEventListener("scroll", () => {
  if (!progressBar) return;

  const totalHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = (window.scrollY / totalHeight) * 100;

  progressBar.style.width = `${progress}%`;
});

// ================================
// SCROLL REVEAL ANIMATION
// ================================
const revealElements = document.querySelectorAll(
  ".section-label, .about-grid, .skill-card, .project-card, .timeline-item, .contact"
);

const revealOnScroll = () => {
  const screenPosition = window.innerHeight * 0.88;

  revealElements.forEach((element) => {
    const elementPosition = element.getBoundingClientRect().top;

    if (elementPosition < screenPosition) {
      element.classList.add("show");
    }
  });
};

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ================================
// ACTIVE NAV ICON ON SCROLL
// ================================
const navItems = document.querySelectorAll(".icon-nav-item");
const navSections = document.querySelectorAll("main section[id]");

const updateActiveNav = () => {
  let currentSection = "home";

  navSections.forEach((section) => {
    const sectionTop = section.offsetTop - 180;
    const sectionHeight = section.offsetHeight;

    if (
      window.scrollY >= sectionTop &&
      window.scrollY < sectionTop + sectionHeight
    ) {
      currentSection = section.getAttribute("id");
    }
  });

  navItems.forEach((item) => {
    item.classList.remove("active");

    if (item.getAttribute("href") === `#${currentSection}`) {
      item.classList.add("active");
    }
  });
};

window.addEventListener("scroll", updateActiveNav);
window.addEventListener("load", updateActiveNav);

// ================================
// MAGNETIC BUTTON EFFECT
// ================================
const magneticButtons = document.querySelectorAll(
  ".btn, .icon-hire-btn"
);

magneticButtons.forEach((button) => {
  button.addEventListener("mousemove", (event) => {
    const rect = button.getBoundingClientRect();

    const x = event.clientX - rect.left - rect.width / 2;
    const y = event.clientY - rect.top - rect.height / 2;

    button.style.transform = `translate(${x * 0.12}px, ${y * 0.12}px)`;
  });

  button.addEventListener("mouseleave", () => {
    button.style.transform = "translate(0, 0)";
  });
});

// ================================
// SMOOTH NAVIGATION CLICK
// ================================
navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navItems.forEach((nav) => nav.classList.remove("active"));
    item.classList.add("active");
  });
});
// ================================
// PRELOADER
// ================================
const preloader = document.getElementById("preloader");
const loaderProgress = document.getElementById("loader-progress");
const loaderText = document.getElementById("loader-text");

let progress = 0;

const loadingInterval = setInterval(() => {
  progress += Math.floor(Math.random() * 12) + 4;

  if (progress >= 100) {
    progress = 100;
    clearInterval(loadingInterval);

    if (loaderProgress) {
      loaderProgress.style.width = `${progress}%`;
    }

    if (loaderText) {
      loaderText.textContent = "Ready.";
    }

    setTimeout(() => {
      if (preloader) {
        preloader.classList.add("hide");
      }
    }, 350);

    return;
  }

  if (loaderProgress) {
    loaderProgress.style.width = `${progress}%`;
  }
}, 120);

// ================================
// PROJECT CARD 3D TILT + SPOTLIGHT
// ================================
const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    const rotateX = ((y / rect.height) - 0.5) * -7;
    const rotateY = ((x / rect.width) - 0.5) * 7;

    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);

    card.style.transform = `
      perspective(1000px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateY(-7px)
    `;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.removeProperty("--mouse-x");
    card.style.removeProperty("--mouse-y");
  });
}); 