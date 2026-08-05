// ===== HAMBURGER MENU =====
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});


// ===== NAVBAR SHADOW =====
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow =
            "0 4px 25px rgba(56,189,248,0.15)";
    } else {
        navbar.style.boxShadow = "none";
    }
});


// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

function updateActiveLink() {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            current = section.getAttribute("id");
        }
    });

    // If user is near bottom of page, force contact section
    if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10
    ) {
        current = "contact";
    }

    navItems.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);


// ===== SKILL BAR ANIMATION =====
const skillFills = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const fill = entry.target;

            const width = fill.style.width;

            fill.style.width = "0";

            setTimeout(() => {
                fill.style.width = width;
            }, 200);

            skillObserver.unobserve(fill);
        }

    });

}, {
    threshold: 0.3
});

skillFills.forEach(fill => skillObserver.observe(fill));


// ===== FADE IN EFFECT =====
const fadeElements = document.querySelectorAll(
    ".skill-card, .project-card, .contact-card, .about-content, .experience-card, .certificate-card"
);

fadeElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition =
        "opacity 0.8s ease, transform 0.8s ease";

});


const fadeObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";

            fadeObserver.unobserve(entry.target);
        }

    });

}, {
    threshold: 0.15
});

fadeElements.forEach(element =>
    fadeObserver.observe(element)
);


// ===== TYPING EFFECT =====
const roleText = document.querySelector(".hero-role");

const roles = [
    "Java Developer",
    "Web Developer",
    "Problem Solver"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    let currentRole = roles[roleIndex];

    if (!deleting) {

        roleText.textContent =
            currentRole.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentRole.length) {

            deleting = true;

            setTimeout(typeEffect, 1800);

            return;
        }

    } else {

        roleText.textContent =
            currentRole.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {

            deleting = false;

            roleIndex =
                (roleIndex + 1) % roles.length;
        }
    }

    setTimeout(typeEffect, deleting ? 60 : 100);
}

typeEffect();


// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        target.scrollIntoView({
            behavior: "smooth"
        });

    });

});