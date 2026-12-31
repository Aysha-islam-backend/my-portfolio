<<<<<<< HEAD
console.log("Welcome to Aysha Islam Portfolio!");


const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");
});

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach(function (item) {
    item.addEventListener("click", function () {
        navLinks.classList.remove("active");
    });
});
=======
/* =========================================
   1. SKILLS TAB FUNCTIONALITY
========================================= */

const skillTabs = document.querySelectorAll(".skill-tab");
const skillContents = document.querySelectorAll(".skill-content");

function showSkills(targetId) {
    skillContents.forEach((content) => {
        content.classList.remove("active");
    });

    if (targetId === "all-skills") {
        skillContents.forEach((content) => {
            content.classList.add("active");
        });
    } else {
        const selectedContent = document.getElementById(targetId);

        if (selectedContent) {
            selectedContent.classList.add("active");
        }
    }
}

skillTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        skillTabs.forEach((item) => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        showSkills(tab.dataset.target);
    });
});

// Initial Skills
const activeSkillTab = document.querySelector(".skill-tab.active");

if (activeSkillTab) {
    showSkills(activeSkillTab.dataset.target);
}


/* =========================================
   2. PROJECT FILTER
========================================= */

const projectTabs = document.querySelectorAll(".project-tab");
const projectCards = document.querySelectorAll(".project-card");

function filterProjects(filter) {
    projectCards.forEach((card) => {
        const category = card.dataset.category;

        card.style.display =
            filter === "all" || filter === category
                ? "block"
                : "none";
    });
}

projectTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        projectTabs.forEach((item) => {
            item.classList.remove("active");
        });

        tab.classList.add("active");

        filterProjects(tab.dataset.filter);
    });
});

// Initial Projects
const activeProjectTab = document.querySelector(".project-tab.active");

if (activeProjectTab) {
    filterProjects(activeProjectTab.dataset.filter);
}


/* =========================================
   3. TYPING ANIMATION
========================================= */

const typingElement = document.querySelector(".home-content h2");

if (typingElement) {

    const words = [
        "Full Stack Developer",
        "Frontend Developer",
        "Backend Developer",
        "Web Developer"
    ];

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    typingElement.textContent = "";
    typingElement.classList.add("typing-text");

    function typeEffect() {
        const currentWord = words[wordIndex];

        if (!deleting) {
            charIndex++;

            typingElement.textContent =
                currentWord.substring(0, charIndex);

            if (charIndex === currentWord.length) {
                deleting = true;
                setTimeout(typeEffect, 1500);
                return;
            }
        } else {
            charIndex--;

            typingElement.textContent =
                currentWord.substring(0, charIndex);

            if (charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % words.length;
            }
        }

        setTimeout(typeEffect, deleting ? 55 : 100);
    }

    typeEffect();
}


/* =========================================
   4. SCROLL REVEAL ANIMATION
========================================= */

const revealElements = document.querySelectorAll(
    ".about, .skills, .projects, .education, .contact, .skill-card, .project-card, .education-card, .contact-container"
);

revealElements.forEach((element) => {
    element.classList.add("scroll-reveal");
});

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("revealed");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });

} else {
    revealElements.forEach((element) => {
        element.classList.add("revealed");
    });
}


/* =========================================
   5. ACTIVE NAVBAR ON SCROLL
========================================= */

const navLinks = document.querySelectorAll(".navbar a");
const sections = document.querySelectorAll("section[id]");

function updateActiveNavbar() {
    let currentSection = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveNavbar);


/* =========================================
   6. MOBILE NAVBAR
========================================= */

const menuToggle = document.getElementById("menu-toggle");
const navbar = document.querySelector(".navbar");

if (menuToggle && navbar) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navbar.classList.toggle("active");

        menuToggle.innerHTML = isOpen
            ? '<i class="fa-solid fa-xmark"></i>'
            : '<i class="fa-solid fa-bars"></i>';

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
    });

    // Menu link click করলে Menu বন্ধ হবে
    navbar.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navbar.classList.remove("active");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open menu");
        });

    });

    // বাইরে ক্লিক করলে Menu বন্ধ হবে
    document.addEventListener("click", (event) => {

        if (
            navbar.classList.contains("active") &&
            !navbar.contains(event.target) &&
            !menuToggle.contains(event.target)
        ) {
            navbar.classList.remove("active");

            menuToggle.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open menu");
        }

    });
}
>>>>>>> f17affe (first commit)
