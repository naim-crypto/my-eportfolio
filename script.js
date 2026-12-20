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
    "#home, #about, #career, #career-direction, #future-prospects, #skills-gap, #career-development, #personal-reflection, #portfolio, #contact"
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


/* =====================================
   SECTION 03 - FUTURISTIC 3D FLIP CARDS
===================================== */

document.addEventListener("DOMContentLoaded", () => {

    const careerCards = document.querySelectorAll(".career-card");

    careerCards.forEach((card) => {

        const flipButtons = card.querySelectorAll(".flip-trigger");

        // Make sure every card starts at the front
        card.classList.remove("is-flipped");

        flipButtons.forEach((button) => {

            button.addEventListener("click", () => {

                const isFlipped = card.classList.toggle("is-flipped");

                // Update accessible state
                card.setAttribute("aria-label",
                    isFlipped
                        ? "Career details displayed"
                        : "Career introduction displayed"
                );

            });

        });

    });

});

// =====================================
// 3D CYBER CORE - MOUSE INTERACTION
// =====================================

const cyberScene = document.querySelector(".cyber-scene");
const heroVisual = document.querySelector(".hero-visual");

if (cyberScene && heroVisual) {

    heroVisual.addEventListener("mousemove", (event) => {

        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            return;
        }

        const rect = heroVisual.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width;
        const y = (event.clientY - rect.top) / rect.height;

        const rotateY = (x - 0.5) * 14;
        const rotateX = (0.5 - y) * 14;

        cyberScene.style.transform =
            `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });

    heroVisual.addEventListener("mouseleave", () => {
        cyberScene.style.transform = "";
    });

}


