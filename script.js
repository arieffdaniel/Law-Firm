// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Header scroll effect
window.addEventListener("scroll", function () {
  const header = document.querySelector(".header");
  if (window.scrollY > 100) {
    header.style.background = "rgba(255, 255, 255, 0.98)";
    header.style.boxShadow = "0 4px 20px rgba(26, 35, 50, 0.1)";
  } else {
    header.style.background = "rgba(255, 255, 255, 0.95)";
    header.style.boxShadow = "none";
  }
});

// Form submission handler
document
  .querySelector("#consultation-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(this);
    const name = formData.get("name");
    const email = formData.get("email");
    const phone = formData.get("phone");
    const service = formData.get("service");
    const message = formData.get("message");

    // Basic form validation
    if (!name || !email) {
      alert("Please fill in all required fields (Name and Email).");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Show success message
    const serviceText = service
      ? service.replace(/([A-Z])/g, " $1").toLowerCase()
      : "legal";
    alert(
      `Thank you, ${name}! Your consultation request has been received. Our team will contact you within 2 business hours to schedule your ${serviceText} consultation.`
    );

    // Reset form
    this.reset();

    // In a real application, you would send the form data to your server here
    console.log("Form submitted:", {
      name: name,
      email: email,
      phone: phone,
      service: service,
      message: message,
    });
  });

// Animate statistics on scroll
const observerOptions = {
  threshold: 0.7,
  rootMargin: "0px 0px -100px 0px",
};

const statsObserver = new IntersectionObserver(function (entries) {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const statNumbers = entry.target.querySelectorAll(".stat-number");
      statNumbers.forEach((stat) => {
        const finalText = stat.textContent;
        const finalNumber = parseInt(finalText.replace(/[^\d]/g, ""));
        const hasPercent = finalText.includes("%");
        const hasPlus = finalText.includes("+");
        const hasComma = finalText.includes(",");

        let currentNumber = 0;
        const increment = finalNumber / 60;

        const timer = setInterval(() => {
          currentNumber += increment;
          if (currentNumber >= finalNumber) {
            let displayText = finalNumber.toString();
            if (hasComma && finalNumber >= 1000) {
              displayText = finalNumber.toLocaleString();
            }
            stat.textContent =
              displayText + (hasPercent ? "%" : hasPlus ? "+" : "");
            clearInterval(timer);
          } else {
            let displayNumber = Math.floor(currentNumber);
            let displayText = displayNumber.toString();
            if (hasComma && displayNumber >= 1000) {
              displayText = displayNumber.toLocaleString();
            }
            stat.textContent =
              displayText + (hasPercent ? "%" : hasPlus ? "+" : "");
          }
        }, 25);
      });

      // Only animate once
      statsObserver.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe stats section when page loads
document.addEventListener("DOMContentLoaded", function () {
  const statsSection = document.querySelector(".stats-grid");
  if (statsSection) {
    statsObserver.observe(statsSection);
  }
});

// Add entrance animations for service cards and team cards
const cardObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        // Add stagger delay for multiple cards
        setTimeout(() => {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }, index * 100);

        // Stop observing once animated
        cardObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }
);

// Initialize card animations when page loads
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll(".service-card, .team-card").forEach((card) => {
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    cardObserver.observe(card);
  });
});

// Mobile menu toggle (for future mobile menu implementation)
function toggleMobileMenu() {
  const navMenu = document.querySelector(".nav-menu");
  navMenu.classList.toggle("mobile-active");
}

// Service selection handler for contact form
document.addEventListener("DOMContentLoaded", function () {
  const serviceSelect = document.querySelector("#service");
  const messageTextarea = document.querySelector("#message");

  if (serviceSelect && messageTextarea) {
    serviceSelect.addEventListener("change", function () {
      const selectedService = this.value;
      const servicePlaceholders = {
        criminal:
          "Please describe your criminal law matter. Include relevant dates, charges, and any urgent deadlines...",
        civil:
          "Please describe your civil dispute. Include parties involved, nature of the conflict, and desired outcome...",
        realestate:
          "Please describe your real estate matter. Include property address, transaction type, and timeline...",
        corporate:
          "Please describe your business legal needs. Include company size, industry, and specific legal requirements...",
        family:
          "Please describe your family law matter. Include relevant family members and sensitive information (confidential)...",
        estate:
          "Please describe your estate planning needs. Include family structure, assets, and planning goals...",
        other:
          "Please describe your legal matter in detail. Include all relevant facts and your desired outcome...",
      };

      if (servicePlaceholders[selectedService]) {
        messageTextarea.placeholder = servicePlaceholders[selectedService];
      } else {
        messageTextarea.placeholder =
          "Please provide a brief description of your legal matter or questions...";
      }
    });
  }
});

// Add loading animation for form submission
function showFormLoading(form) {
  const submitBtn = form.querySelector(".submit-btn");
  const originalText = submitBtn.textContent;

  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";
  submitBtn.style.opacity = "0.7";

  // Simulate loading (in real app, this would be actual form submission)
  setTimeout(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = originalText;
    submitBtn.style.opacity = "1";
  }, 2000);
}

// Enhanced form validation
function validateForm(formData) {
  const errors = [];

  const name = formData.get("name");
  const email = formData.get("email");
  const phone = formData.get("phone");
  const message = formData.get("message");

  // Name validation
  if (!name || name.trim().length < 2) {
    errors.push("Please enter your full name (at least 2 characters).");
  }

  // Email validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) {
    errors.push("Please enter a valid email address.");
  }

  // Phone validation (optional but if provided, should be valid)
  if (phone && phone.trim() !== "") {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    const cleanPhone = phone.replace(/[\s\-\(\)\.]/g, "");
    if (!phoneRegex.test(cleanPhone)) {
      errors.push("Please enter a valid phone number.");
    }
  }

  // Message validation
  if (message && message.length > 1000) {
    errors.push("Message must be less than 1000 characters.");
  }

  return errors;
}

// Smooth scroll to top function
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

// Add scroll to top functionality (can be triggered by a button)
window.addEventListener("scroll", function () {
  const scrolled = window.pageYOffset;
  const rate = scrolled * -0.5;

  // Parallax effect for hero background (optional)
  const hero = document.querySelector(".hero");
  if (hero && scrolled < hero.offsetHeight) {
    hero.style.transform = `translateY(${rate}px)`;
  }
});

// Initialize all functionality when DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  console.log("Sterling & Associates website loaded successfully");

  // Add any additional initialization code here

  // Example: Add current year to footer
  const currentYear = new Date().getFullYear();
  const footerText = document.querySelector(".footer-bottom p");
  if (footerText) {
    footerText.innerHTML = footerText.innerHTML.replace("2025", currentYear);
  }
});
