// Typing Effect
const typingText = "Suruthivimal";
let i = 0;
const speed = 130;

function typeEffect() {
  const typingEl = document.getElementById("typing");
  if (!typingEl) return;
  if (i < typingText.length) {
    typingEl.textContent += typingText.charAt(i);
    i++;
    setTimeout(typeEffect, speed);
  } else {
    setTimeout(() => typingEl.classList.add("done"), 1200);
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const typingEl = document.getElementById("typing");
  if (typingEl) {
    if (prefersReducedMotion) {
      typingEl.textContent = typingText;
      typingEl.classList.add("done");
    } else {
      typingEl.textContent = "";
      typeEffect();
    }
  }

  // Mobile Menu Toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navMenu = document.getElementById("nav-menu");
  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Reveal .fade-in sections on scroll & load
  const faders = document.querySelectorAll(".fade-in");
  const sectionObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  faders.forEach((el) => sectionObserver.observe(el));

  // Reveal paragraphs, project cards, internships, certs, and education boxes
  const animatedEls = document.querySelectorAll(".fade-para, .fade-in-scroll, .edu-box");
  const itemObserver = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  animatedEls.forEach((el) => itemObserver.observe(el));

  // Active Navbar Highlight on Scroll
  const navLinks = document.querySelectorAll('#nav-menu a[href^="#"]');
  const trackedSections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  function updateActiveNav() {
    const scrollPos = window.scrollY + 130;
    let currentId = "";
    trackedSections.forEach((sec) => {
      if (sec.offsetTop <= scrollPos) {
        currentId = sec.id;
      }
    });
    navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  // Skills Category Filter
  const filterButtons = document.querySelectorAll(".filter-btn");
  const skillGroups = document.querySelectorAll(".skill-group");
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      skillGroups.forEach((group) => {
        const show = filter === "all" || group.dataset.category === filter;
        group.classList.toggle("is-hidden", !show);
      });
      handleScrollAndResize();
    });
  });

  // Education Timeline Line Growth & Back-to-Top Visibility
  const line = document.getElementById("edu-line");
  const timeline = document.querySelector(".timeline");
  const backToTopBtn = document.getElementById("back-to-top");

  function handleScrollAndResize() {
    if (line && timeline) {
      const rect = timeline.getBoundingClientRect();
      const scrollY = window.scrollY + window.innerHeight;
      const timelineTop = rect.top + window.scrollY;
      const maxHeight = timeline.scrollHeight;
      const height = Math.max(0, Math.min(scrollY - timelineTop, maxHeight));
      line.style.height = height + "px";
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("visible", window.scrollY > 400);
    }

    updateActiveNav();
  }

  window.addEventListener("scroll", handleScrollAndResize, { passive: true });
  window.addEventListener("resize", handleScrollAndResize);
  handleScrollAndResize();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" });
    });
  }

  // Project Image Lightbox Modal
  const lightboxModal = document.getElementById("lightbox-modal");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  let lastFocusedEl = null;

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
    lightboxImg.src = "";
    if (lastFocusedEl) lastFocusedEl.focus();
  }

  document.querySelectorAll(".project-img-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!lightboxModal) return;
      lastFocusedEl = btn;
      lightboxImg.src = btn.dataset.src || "";
      lightboxImg.alt = btn.dataset.caption || "Project preview";
      lightboxCaption.textContent = btn.dataset.caption || "";
      lightboxModal.hidden = false;
      lightboxClose.focus();
    });
  });

  if (lightboxClose && lightboxModal) {
    lightboxClose.addEventListener("click", closeLightbox);
    lightboxModal.addEventListener("click", (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !lightboxModal.hidden) {
        closeLightbox();
      }
    });
  }

  // Copy Email Button
  const copyEmailBtn = document.getElementById("copy-email-btn");
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.dataset.email || "suruthivimal.s@gmail.com";
      const label = copyEmailBtn.querySelector("span");
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const temp = document.createElement("textarea");
        temp.value = email;
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      if (label) {
        label.textContent = "Copied!";
        setTimeout(() => {
          label.textContent = "Copy Email";
        }, 2000);
      }
    });
  }
});
