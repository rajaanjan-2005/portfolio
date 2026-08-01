const header = document.getElementById("site-header");
const navToggle = document.getElementById("nav-toggle");
const navbar = document.getElementById("navbar");
const navIcon = navToggle?.querySelector("i");
const navLinks = document.querySelectorAll(".navbar a[href^='#']");
const sections = document.querySelectorAll("main section[id]");
const mouseGlow = document.getElementById("mouse-glow");

const setHeaderState = () => {
  if (!header) return;
  header.classList.toggle("header-light", window.scrollY > 40);
};

const closeMobileNav = () => {
  if (!navbar || !navToggle || !navIcon) return;

  navbar.classList.remove("active");
  navIcon.classList.remove("fa-xmark");
  navIcon.classList.add("fa-bars");
  navToggle.setAttribute("aria-expanded", "false");
  document.body.classList.remove("nav-open");
};

const setActiveNavLink = () => {
  let current = "home";
  const viewportAnchor = window.scrollY + 150;

  sections.forEach((section) => {
    if (viewportAnchor >= section.offsetTop) {
      current = section.id;
    }
  });

  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
};

window.addEventListener("scroll", () => {
  setHeaderState();
  setActiveNavLink();
}, { passive: true });

window.addEventListener("resize", () => {
  if (window.innerWidth > 860) {
    closeMobileNav();
  }
}, { passive: true });

if (navToggle && navbar && navIcon) {
  navToggle.addEventListener("click", () => {
    const isOpen = navbar.classList.toggle("active");

    navIcon.classList.toggle("fa-bars", !isOpen);
    navIcon.classList.toggle("fa-xmark", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("nav-open", isOpen);
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileNav);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMobileNav();
  }
});

if (mouseGlow) {
  window.addEventListener("pointermove", (event) => {
    document.documentElement.style.setProperty("--mouse-x", `${event.clientX}px`);
    document.documentElement.style.setProperty("--mouse-y", `${event.clientY}px`);
  }, { passive: true });
}

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
  });

  revealElements.forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 6, 5) * 45}ms`;
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => element.classList.add("in-view"));
}

const contactForm = document.getElementById("contact-form");
const toastMessage = document.getElementById("toast-message");

const showToast = (message, type = "success") => {
  if (!toastMessage) return;

  toastMessage.textContent = message;
  toastMessage.className = `toast-message show ${type}`;

  window.clearTimeout(showToast.timeoutId);
  showToast.timeoutId = window.setTimeout(() => {
    toastMessage.className = "toast-message";
  }, 3500);
};

const setSubmitState = (button, isSubmitting) => {
  if (!button) return;

  button.disabled = isSubmitting;
  button.innerHTML = isSubmitting
    ? '<i class="fa-solid fa-circle-notch fa-spin" aria-hidden="true"></i> Sending'
    : '<i class="fa-solid fa-paper-plane" aria-hidden="true"></i> Send Message';
};

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    if (window.location.protocol === "file:") {
      showToast("Please open this page through a web server to send mail.", "error");
      return;
    }

    const submitButton = contactForm.querySelector(".btn-send");
    const formData = new FormData(contactForm);

    setSubmitState(submitButton, true);

    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("Mail submission failed");
      }

      contactForm.reset();
      showToast("Mail sent successfully.", "success");
    } catch (error) {
      showToast("Mail not sent. Please try again after hosting the site.", "error");
    } finally {
      setSubmitState(submitButton, false);
    }
  });
}

setHeaderState();
setActiveNavLink();
