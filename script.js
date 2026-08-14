// Initialize AOS scroll animations
AOS.init({
  duration: 800,
  easing: "ease-out-cubic",
  once: true,
  offset: 80
});

// Current year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// Close Bootstrap mobile navbar after clicking a link
document.querySelectorAll(".navbar .nav-link").forEach((link) => {
  link.addEventListener("click", () => {
    const navbar = document.getElementById("mainNav");
    const bsCollapse = bootstrap.Collapse.getInstance(navbar);

    if (window.innerWidth < 992 && bsCollapse) {
      bsCollapse.hide();
    }
  });
});

// Highlight active navbar link while scrolling
const sections = document.querySelectorAll("section, header");
const navLinks = document.querySelectorAll(".nav-link");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.remove("active"));

        const activeLink = document.querySelector(
          `.nav-link[href="#${entry.target.id}"]`
        );

        if (activeLink) {
          activeLink.classList.add("active");
        }
      }
    });
  },
  {
    rootMargin: "-35% 0px -55% 0px"
  }
);

sections.forEach((section) => observer.observe(section));

// Small navbar shadow on scroll
const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 30) {
    navbar.style.boxShadow = "0 10px 30px rgba(0,0,0,0.25)";
  } else {
    navbar.style.boxShadow = "none";
  }
});


/* =========================================================
   ATTRACTIVE INTERACTIONS
   ========================================================= */

/* Theme */
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  const themeIcon = themeToggle.querySelector("i");
  const savedTheme = localStorage.getItem("portfolioTheme");

  if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeIcon.className = "bi bi-sun-fill";
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const light = document.body.classList.contains("light-theme");

    themeIcon.className = light
      ? "bi bi-sun-fill"
      : "bi bi-moon-stars-fill";

    localStorage.setItem(
      "portfolioTheme",
      light ? "light" : "dark"
    );
  });
}


/* Scroll reveal for every major section/card */
const revealElements = document.querySelectorAll(
  ".section-heading, .content-card, .stats-card, " +
  ".timeline-content, .experience-card, .certificate-card, " +
  ".project-card, .contact-box, .skills-wrapper"
);

revealElements.forEach((el) => {
  el.classList.add("reveal-target");
});

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.12,
    rootMargin: "0px 0px -50px 0px"
  }
);

revealElements.forEach((el) => revealObserver.observe(el));


/* Animated counter for stats */
document.querySelectorAll(".stat-item strong").forEach((counter) => {
  const value = counter.textContent.trim();
  const match = value.match(/(\d+)/);

  if (!match) return;

  const target = Number(match[1]);
  const suffix = value.replace(match[1], "");

  counter.textContent = "0" + suffix;

  const counterObserver = new IntersectionObserver(
    (entries) => {
      if (!entries[0].isIntersecting) return;

      let current = 0;
      const duration = 900;
      const step = Math.max(1, Math.ceil(target / 35));

      const timer = setInterval(() => {
        current += step;

        if (current >= target) {
          current = target;
          clearInterval(timer);
        }

        counter.textContent = current + suffix;
      }, duration / 35);

      counterObserver.disconnect();
    },
    { threshold: 0.7 }
  );

  counterObserver.observe(counter);
});


/* Gentle hero parallax */
const heroGrid = document.querySelector(".hero-grid");

window.addEventListener("scroll", () => {
  if (!heroGrid || window.scrollY > window.innerHeight) return;

  heroGrid.style.transform =
    `translate3d(0, ${window.scrollY * 0.12}px, 0)`;
});


/* Smooth scrolling */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    const target = document.querySelector(targetId);

    if (!target) return;

    event.preventDefault();

    target.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
});

/* ===== CERTIFICATE LIGHTBOX ===== */
const certificateLightbox = document.getElementById("certificateLightbox");
const lightboxImage = document.getElementById("lightboxImage");
const lightboxClose = document.getElementById("lightboxClose");

document.querySelectorAll(".certificate-view-btn, .certificate-image-wrap").forEach((el) => {
    el.addEventListener("click", () => {
        const src = el.dataset.certificate || el.querySelector("img")?.src;
        if (!src) return;
        lightboxImage.src = src;
        certificateLightbox.classList.add("show");
        certificateLightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
    });
});

function closeCertificate() {
    certificateLightbox.classList.remove("show");
    certificateLightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

lightboxClose.addEventListener("click", closeCertificate);
certificateLightbox.addEventListener("click", (e) => {
    if (e.target === certificateLightbox) closeCertificate();
});
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeCertificate();
});
