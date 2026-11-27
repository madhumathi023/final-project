
const menuButton = document.getElementById("menu");
const navigation = document.getElementById("nav");

// Mobile navigation
menuButton.addEventListener("click", () => {
  const opened = navigation.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", String(opened));
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Light and dark theme
document.getElementById("theme").addEventListener("click", () => {
  document.body.classList.toggle("light");
});

// Typing-style role animation
const roles = [
  "Computer Science Student",
  "Aspiring Web Developer",
  "Creative Learner"
];

let roleIndex = 0;
const roleElement = document.getElementById("role");

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (!reducedMotion) {
  setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleElement.textContent = roles[roleIndex];
  }, 2300);
}

// Fade-in animation and skill progress bars
const revealItems = document.querySelectorAll(".reveal");
const skillBars = document.querySelectorAll(".track span");

if ("IntersectionObserver" in window && !reducedMotion) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealItems.forEach(item => revealObserver.observe(item));

  const skillObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.width =
            entry.target.dataset.level + "%";

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  skillBars.forEach(bar => skillObserver.observe(bar));
} else {
  revealItems.forEach(item => item.classList.add("visible"));

  skillBars.forEach(bar => {
    bar.style.width = bar.dataset.level + "%";
  });
}

// Contact form validation
document.getElementById("contactForm").addEventListener(
  "submit",
  event => {
    event.preventDefault();

    const form = event.currentTarget;

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    const person = document.getElementById("name").value.trim();

    document.getElementById("status").textContent =
      `Thank you, ${person}! Your message passed validation. ` +
      "This demo does not send email.";

    form.reset();
  }
);

// Current year
document.getElementById("year").textContent =
  new Date().getFullYear();
