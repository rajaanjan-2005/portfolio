  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      header.classList.add("header-light");
    } else {
      header.classList.remove("header-light");
    }
  });
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  window.addEventListener("scroll", () => {
    let current = "";
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.clientHeight;

      // Add a small buffer so the "active" state doesn't get stuck
      // when sections are short or layout shifts slightly.
      const buffer = 200;

      if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight + buffer) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      const href = link.getAttribute("href"); // e.g. "#Contact"
      if (current && href === `#${current}`) {
        link.classList.add("active");
      }
    });
  });

  // Responsive Navbar Toggle
  const navToggle = document.getElementById("nav-toggle");
  const navbar = document.getElementById("navbar");
  const navIcon = navToggle.querySelector("i");

  navToggle.addEventListener("click", () => {
    navbar.classList.toggle("active");
    if (navbar.classList.contains("active")) {
      navIcon.classList.remove("fa-bars");
      navIcon.classList.add("fa-xmark");
      navToggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    } else {
      navIcon.classList.remove("fa-xmark");
      navIcon.classList.add("fa-bars");
      navToggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "auto";
    }
  });

  // Hide navbar when clicking a link on mobile.
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 768) {
        navbar.classList.remove("active");
        navIcon.classList.remove("fa-xmark");
        navIcon.classList.add("fa-bars");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "auto";
      }
    });
  });

  // IntersectionObserver for simple scroll-triggered animations
  const animatedEls = document.querySelectorAll('.animate-on-scroll');
  if ('IntersectionObserver' in window && animatedEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
        }
      });
    }, { threshold: 0.15 });

    animatedEls.forEach(el => io.observe(el));
  } else {
    // fallback: reveal immediately
    animatedEls.forEach(el => el.classList.add('in-view'));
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

  if (contactForm) {
    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (window.location.protocol === "file:") {
        showToast("Please open this page through a web server to send mail.", "error");
        return;
      }

      const submitButton = contactForm.querySelector(".btn-send");
      const formData = new FormData(contactForm);

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "SENDING...";
      }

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
        showToast("mail send successfully", "success");
      } catch (error) {
        showToast("Mail not sent. Please try again after hosting the site.", "error");
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent = "SEND";
        }
      }
    });
  }
