document.addEventListener("DOMContentLoaded", () => {
  // 1. SMOOTH SCROLLING FOR NAVIGATION LINKS
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');

  navLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetId = link.getAttribute("href");
      const targetSection = document.querySelector(targetId);

      if (targetSection) {
        targetSection.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    });
  });

  document.querySelectorAll(".card-toggle").forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".skill-card, .project-card");
      if (!card) return;

      const wasExpanded = card.classList.contains("is-expanded");
      if (!wasExpanded && window.matchMedia("(max-width: 767px)").matches) {
        const container = card.parentElement;
        container
          .querySelectorAll(".skill-card.is-expanded, .project-card.is-expanded")
          .forEach((expandedCard) => {
            expandedCard.classList.remove("is-expanded");
            expandedCard
              .querySelector(".card-toggle")
              .setAttribute("aria-expanded", "false");
          });
      }

      const isExpanded = card.classList.toggle("is-expanded");
      button.setAttribute("aria-expanded", String(isExpanded));
    });
  });

  // 2. CONTACT FORM VALIDATION & SUBMISSION
  const submitBtn = document.querySelector(".submit-btn");
  const nameInput = document.querySelector('.contact-form input[type="text"]');
  const emailInput = document.querySelector(
    '.contact-form input[type="email"]',
  );
  const messageInput = document.querySelector(".contact-form textarea");

  if (submitBtn) {
    submitBtn.addEventListener("click", (e) => {
      e.preventDefault(); // Prevents default button behavior

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      // Basic Validation
      if (!name || !email || !message) {
        alert("Please fill in all fields before submitting.");
        return;
      }

      if (!validateEmail(email)) {
        alert("Please enter a valid email address.");
        return;
      }

      // Option A: Open user's default email app with pre-filled details
      const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
      );
      window.location.href = `mailto:mannandoddamani@gmail.com?subject=${subject}&body=${body}`;

      // Clear form fields after submission
      nameInput.value = "";
      emailInput.value = "";
      messageInput.value = "";
    });
  }

  // Helper function to validate email format
  function validateEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
  }

  // 3. SCROLL REVEAL EFFECT FOR PROJECT CARDS
  const projectCards = document.querySelectorAll(".project-card");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    { threshold: 0.2 },
  );

  projectCards.forEach((card) => {
    // Set initial hidden state
    card.style.opacity = "0";
    card.style.transform = "translateY(30px)";
    card.style.transition = "all 0.6s ease-out";
    observer.observe(card);
  });
});
//text
const typingElement = document.getElementById("typing-text");
const roles = [
  "Information Science Student",
  "Web Developer",
  "C/C++ & Python Programmer",
  "Problem Solver",
];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingElement) return;
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    typingElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  let speed = isDeleting ? 50 : 100;

  if (!isDeleting && charIndex === currentRole.length) {
    speed = 1500; // Pause at full word
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length;
    speed = 400;
  }

  setTimeout(typeEffect, speed);
}

typeEffect();

//nav
const sections = document.querySelectorAll(
  "section, #about, #skills, #project, #contact",
);
const navItems = document.querySelectorAll(".nav a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 150;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navItems.forEach((link) => {
    link.style.color = ""; // Resets to your default CSS color
    if (link.getAttribute("href") === `#${current}`) {
      link.style.color = "#00a8ff"; // Highlight color (change to match your theme)
      link.style.fontWeight = "bold";
    }
  });
});
