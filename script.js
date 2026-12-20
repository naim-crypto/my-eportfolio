// Hero Section: Reveal Animation
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add("show");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach((element) => {
    revealObserver.observe(element);
});

// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// Close mobile menu after selecting a link
document.querySelectorAll(".nav-links a").forEach((link) => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

/* =========================
   ACTIVE NAVIGATION ON SCROLL
========================= */

const sections = document.querySelectorAll(
    "#home, #about, #career, #portfolio, #contact"
);

const navigationLinks = document.querySelectorAll(
    ".nav-links a"
);

const sectionObserver = new IntersectionObserver(
    (entries) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                const currentId = entry.target.getAttribute("id");

                navigationLinks.forEach((link) => {

                    link.classList.remove("active");

                    if (link.getAttribute("href") === "#" + currentId) {
                        link.classList.add("active");
                    }

                });

            }

        });

    },
    {
        rootMargin: "-35% 0px -55% 0px",
        threshold: 0
    }
);

// Observe every available section
sections.forEach((section) => {
    sectionObserver.observe(section);
});

/* =========================
   SECTION 03: EXPANDABLE CAREER CARDS
========================= */

const careerCards = document.querySelectorAll(".career-card");

careerCards.forEach((card) => {

    const toggleButton = card.querySelector(".career-toggle");
    const details = card.querySelector(".career-details");

    if (!toggleButton || !details) return;

    toggleButton.addEventListener("click", () => {

        const isExpanded =
            toggleButton.getAttribute("aria-expanded") === "true";

        // Toggle current career card
        toggleButton.setAttribute(
            "aria-expanded",
            String(!isExpanded)
        );

        details.hidden = isExpanded;

        // Update card appearance
        card.classList.toggle("expanded", !isExpanded);

        // Update button text
        const buttonText = toggleButton.querySelector("span:first-child");

        buttonText.textContent = isExpanded
            ? "View Details"
            : "Hide Details";

    });

});

