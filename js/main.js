// ================================
// LOAD HEADER AND FOOTER
// ================================
async function loadComponent(id, file) {
  const element = document.getElementById(id);
  if (!element) return;

  const response = await fetch(file);
  const html = await response.text();

  element.innerHTML = html;
}

window.addEventListener("DOMContentLoaded", async () => {
  await loadComponent("header", "components/header.html");
  await loadComponent("footer", "components/footer.html");
  await loadComponent("quote-modal-container", "components/quote.html");

  initMobileMenu();
  initQuoteModal();
  initServicesSwipeIndicator();
  setupEmailForm({
    formId: "contactForm",
    statusId: "formStatus",
    templateId: "YOUR_EMAILJS_CONTACT_TEMPLATE_ID",
    successMessage: "Message sent successfully. We will contact you soon.",
    submitText: "Send Message"
  });

  setupEmailForm({
    formId: "quoteForm",
    statusId: "quoteFormStatus",
    templateId: "YOUR_EMAILJS_QUOTE_TEMPLATE_ID",
    successMessage: "Quote request sent successfully. We will contact you soon.",
    submitText: "Send Quote Request"
  });
});

// ================================
// STICKY HEADER ON SCROLL
// ================================
window.addEventListener("scroll", () => {
  const header = document.querySelector(".site-header");

  if (window.innerWidth > 900) {
    header.classList.toggle("scrolled", window.scrollY > 40);
  }
});


// ================================
// Hero Product Dropdown Toggle
// Opens and closes dropdown on mobile
// ================================
document.querySelectorAll(".hero-product-dropdown .btn-hero").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    if (window.innerWidth <= 900) {
      e.preventDefault();
      e.stopPropagation();

      const dropdown = btn.closest(".hero-product-dropdown");
      dropdown.classList.toggle("active");
    }
  });
});


// ================================
// Close Hero Product Dropdown
// Closes dropdown when clicking outside
// ================================
document.addEventListener("click", (e) => {
  if (window.innerWidth <= 900) {
    document.querySelectorAll(".hero-product-dropdown.active").forEach((dropdown) => {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("active");
      }
    });
  }
});

// ================================
// SMOOTH SCROLL
// ================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            e.preventDefault();
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ================================
// ACTIVE NAV LINK ON SCROLL
// ================================
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-menu a');

if (sections.length && navItems.length) {
    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(link => {
            link.classList.remove('active');

            if (current && link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });
}


// ================================
// QUOTE / PRODUCT FLIP CARDS
// ================================
window.addEventListener("load", () => {
  const quoteWrappers = document.querySelectorAll(".quote-scroll-wrapper");

  quoteWrappers.forEach((quoteWrapper) => {
    const quoteTrack = quoteWrapper.querySelector(".quote-scroll-track");
    if (!quoteTrack) return;

    const isMobile = () => window.innerWidth <= 900;

    const originalCards = Array.from(quoteTrack.children);

    originalCards.forEach((card, index) => {
      card.dataset.quoteId = index;
    });

    if (!quoteTrack.dataset.cloned) {
      originalCards.forEach((card) => {
        const clone = card.cloneNode(true);
        clone.classList.add("quote-clone");
        clone.dataset.quoteId = card.dataset.quoteId;
        quoteTrack.appendChild(clone);
      });

      quoteTrack.dataset.cloned = "true";
    }

    let position = 0;
    let isPaused = false;
    const speed = 3;

    function getLoopPoint() {
      const firstClone = quoteTrack.querySelector(".quote-clone");
      return firstClone ? firstClone.offsetLeft : quoteTrack.scrollWidth / 2;
    }

    function animateQuoteScroll() {
      if (!isMobile() && !isPaused) {
        const loopPoint = getLoopPoint();

        position += speed;

        if (position >= 0) {
          position = -loopPoint;
        }

        quoteTrack.style.transform = `translate3d(${position}px, 0, 0)`;
      }

      requestAnimationFrame(animateQuoteScroll);
    }

    quoteWrapper.addEventListener("mouseenter", () => {
      isPaused = true;
    });

    quoteWrapper.addEventListener("mouseleave", () => {
      isPaused = false;
    });

    quoteTrack.addEventListener("click", (e) => {
      const closeBtn = e.target.closest(".quote-card-close");
      const backLink = e.target.closest(".quote-card-back a");

      if (closeBtn) {
        e.preventDefault();
        e.stopPropagation();

        closeBtn.closest(".quote-flip-card")?.classList.remove("flipped");
        return;
      }

      if (backLink) {
        e.stopPropagation();
        return;
      }

      const front = e.target.closest(".quote-card-front");

      if (front) {
        e.preventDefault();
        e.stopPropagation();

        front.closest(".quote-flip-card")?.classList.add("flipped");
      }
    });

    animateQuoteScroll();
  });
});


function initMobileMenu() {
  // ================================
  // Desktop Dropdown Menu Pointer
  // ================================
  document.querySelectorAll(".nav-product-dropdown").forEach((dropdown) => {
    const toggle = dropdown.querySelector(".dropdown-toggle");
    const menu = dropdown.querySelector(".dropdown-menu");

    if (!toggle || !menu) return;

    const moveDropdownArrow = () => {
      const toggleRect = toggle.getBoundingClientRect();
      const menuRect = menu.getBoundingClientRect();

      const toggleCenter = toggleRect.left + toggleRect.width / 2;
      const arrowLeft = toggleCenter - menuRect.left;

      menu.style.setProperty("--arrow-left", `${arrowLeft}px`);
    };

    dropdown.addEventListener("mouseenter", moveDropdownArrow);
    dropdown.addEventListener("focusin", moveDropdownArrow);
    window.addEventListener("resize", moveDropdownArrow);
  });


  // ================================
  // Mobile Menu Open / Close
  // ================================
  const menuToggle = document.querySelector(".menu-toggle");
  const mobileMenu = document.querySelector(".mobile-menu-panel");
  const menuClose = document.querySelector(".mobile-menu-close");
  const overlay = document.querySelector(".mobile-menu-overlay");

  if (menuToggle && mobileMenu && menuClose && overlay) {
    menuToggle.addEventListener("click", () => {
      mobileMenu.classList.add("active");
      overlay.classList.add("active");
      menuToggle.setAttribute("aria-expanded", "true");
    });

    menuClose.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
      overlay.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });

    overlay.addEventListener("click", () => {
      mobileMenu.classList.remove("active");
      overlay.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  }


  // ================================
  // Mobile Dropdown Menu
  // ================================
  document.querySelectorAll(".mobile-nav-toggle").forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();

      const dropdown = toggle.closest(".mobile-nav-dropdown");

      document.querySelectorAll(".mobile-nav-dropdown.active").forEach((item) => {
        if (item !== dropdown) {
          item.classList.remove("active");
        }
      });

      dropdown.classList.toggle("active");
    });
  });


  // ===========================================
  // set underline gradient bar on active pages 
  // ===========================================
  const currentPage = window.location.pathname.split("/").pop();

  document.querySelectorAll(".main-nav a, .main-nav .dropdown-toggle").forEach((item) => {
    item.classList.remove("active");
    item.removeAttribute("aria-current");
  });

  if (
    currentPage === "" ||
    currentPage === "index.html"
  ) {
    document.querySelector('.main-nav a[href="index.html"]')?.setAttribute("aria-current", "page");
  }

  if (currentPage === "about.html") {
    document.querySelector('.main-nav a[href="about.html"]')
      ?.setAttribute("aria-current", "page");
  }

  if (currentPage === "contact.html") {
    document.querySelector('.main-nav a[href="contact.html"]')
      ?.setAttribute("aria-current", "page");
  }

  if (
    currentPage.includes("service") ||
    currentPage === "ppe-service.html" ||
    currentPage === "detection-service.html" ||
    currentPage === "safety-identification-service.html" ||
    currentPage === "welding-equipment.html"
  ) {
    document.querySelectorAll(".nav-product-dropdown")[0]
      ?.querySelector(".dropdown-toggle")
      ?.classList.add("active");
  }

  if (
    currentPage.includes("product") ||
    currentPage.startsWith("coverall") ||
    currentPage.startsWith("boot") ||
    currentPage.startsWith("helmet") ||
    currentPage.startsWith("glove") ||
    currentPage.startsWith("multi-gas") ||
    currentPage.startsWith("automation") ||
    currentPage.startsWith("transmission") ||
    currentPage.startsWith("engine-driven") ||
    currentPage.startsWith("tig") ||
    currentPage.startsWith("multiprocess") ||
    currentPage.startsWith("stick")
  ) {
    document.querySelectorAll(".nav-product-dropdown")[1]
      ?.querySelector(".dropdown-toggle")
      ?.classList.add("active");
  }
}

// ================================
// date for right reserve of the footer
// ================================
document.getElementById("footer-year").textContent = new Date().getFullYear();



// ================================
// EMAILJS INIT
// ================================
emailjs.init({
  publicKey: "YOUR_EMAILJS_PUBLIC_KEY"
});


// ================================
// REUSABLE EMAIL FORM HANDLER
// ================================
function setupEmailForm({
  formId,
  statusId,
  templateId,
  successMessage,
  submitText
}) {
  const form = document.getElementById(formId);
  const status = document.getElementById(statusId);

  if (!form || !status) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector(".contact-submit-btn");
    const recaptchaResponse = grecaptcha.getResponse();

    status.textContent = "";
    status.className = "form-status";

    if (!recaptchaResponse) {
      status.textContent = "Please confirm you are not a robot.";
      status.classList.add("error");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    const formData = {
      name: form.name.value || "Not provided",
      email: form.email.value,
      phone: form.phone.value || "Not provided",
      subject: form.subject.value || "Website enquiry",
      message: form.message.value,
      "g-recaptcha-response": recaptchaResponse
    };

    try {
      await emailjs.send(
        "YOUR_EMAILJS_SERVICE_ID",
        templateId,
        formData
      );

      status.textContent = successMessage;
      status.classList.add("success");

      form.reset();
      grecaptcha.reset();

    } catch (error) {
      status.textContent = "Message could not be sent. Please try again or contact us directly.";
      status.classList.add("error");
    }

    submitBtn.disabled = false;
    submitBtn.textContent = submitText;
  });
}


// ================================
// PRODUCT QUOTE MODAL
// ================================
function initQuoteModal() {
  const quoteModal = document.getElementById("quoteModal");
  const quoteModalClose = document.getElementById("quoteModalClose");
  const quoteForm = document.getElementById("quoteForm");
  const quoteSubject = document.getElementById("quoteSubject");
  const quoteMessage = document.getElementById("quoteMessage");
  const quoteFormStatus = document.getElementById("quoteFormStatus");

  if (!quoteModal || !quoteForm) return;

  document.querySelectorAll(".open-quote-modal").forEach((btn) => {
    btn.addEventListener("click", () => {
      const productName = btn.dataset.product || "Product Enquiry";

      quoteSubject.value = productName;

      if (productName === "Quote Request") {
        quoteMessage.value = "";
        quoteMessage.placeholder = "Please tell us which product(s) you would like a quote for...";
      } else {
        quoteMessage.placeholder = "";

        quoteMessage.value =
        `Hello Tinels Services Limited,

        I would like to request a quote for ${productName}.

        Please kindly share availability, pricing and delivery details.

        Thank you.`;
      }

      quoteModal.classList.add("active");
      document.body.classList.add("quote-modal-open");
    });
  });

  function closeQuoteModal() {
    quoteModal.classList.remove("active");
    document.body.classList.remove("quote-modal-open");
    quoteFormStatus.textContent = "";
    quoteFormStatus.className = "form-status";
  }

  quoteModalClose?.addEventListener("click", closeQuoteModal);

  quoteModal.addEventListener("click", (e) => {
    if (e.target === quoteModal) closeQuoteModal();
  });
}

// ================================
// SERVICES MOBILE SWIPE INDICATOR
// ================================
function initServicesSwipeIndicator() {
  const grid = document.querySelector(".services-grid");
  const indicator = document.querySelector("#servicesSwipeIndicator");
  const swipeLeft = document.querySelector("#swipeLeft");

  if (!grid || !indicator) return;

  let isDragging = false;
  let startX = 0;
  let startScrollLeft = 0;

  function updateSwipeState() {
    const maxScroll = grid.scrollWidth - grid.clientWidth;
    const canLeft = grid.scrollLeft > 8;
    const canRight = grid.scrollLeft < maxScroll - 8;

    indicator.classList.toggle("can-left", canLeft);
    indicator.classList.toggle("can-right", canRight);
    swipeLeft.classList.add("is-ready");
  }

  indicator.addEventListener("pointerdown", (e) => {
    isDragging = true;
    startX = e.clientX;
    startScrollLeft = grid.scrollLeft;
    indicator.setPointerCapture(e.pointerId);
  });

  indicator.addEventListener("pointermove", (e) => {
    if (!isDragging) return;

    const moveX = e.clientX - startX;
    grid.scrollLeft = startScrollLeft - moveX;
  });

  indicator.addEventListener("pointerup", () => {
    isDragging = false;
  });

  indicator.addEventListener("pointercancel", () => {
    isDragging = false;
  });

  grid.addEventListener("scroll", updateSwipeState);
  window.addEventListener("resize", updateSwipeState);

  updateSwipeState();
}