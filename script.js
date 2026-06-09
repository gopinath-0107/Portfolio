// ======================================
// MOBILE MENU TOGGLE
// ======================================

const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-menu");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navMenu.classList.toggle("active");
    });
}

// ======================================
// TYPING EFFECT
// ======================================

const typingElement = document.getElementById("typing");

const professions = [
    "Java Backend Developer",
   
];

let professionIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

    if (!typingElement) return;

    const currentText = professions[professionIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentText.substring(0, charIndex + 1);

        charIndex++;

        if (charIndex === currentText.length) {
            isDeleting = true;
            setTimeout(typeEffect, 1500);
            return;
        }

    } else {

        typingElement.textContent =
            currentText.substring(0, charIndex - 1);

        charIndex--;

        if (charIndex === 0) {
            isDeleting = false;
            professionIndex++;

            if (professionIndex >= professions.length) {
                professionIndex = 0;
            }
        }
    }

    setTimeout(typeEffect, isDeleting ? 60 : 100);
}

typeEffect();

// ======================================
// SMOOTH SCROLL
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(
            this.getAttribute("href")
        );

        if (target) {

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

            navMenu.classList.remove("active");
        }
    });
});

// ======================================
// ACTIVE NAV LINK
// ======================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-menu a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {
            link.classList.add("active");
        }
    });
});

// ======================================
// HEADER BACKGROUND ON SCROLL
// ======================================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background =
            "rgba(2,6,23,.95)";

        header.style.boxShadow =
            "0 5px 20px rgba(0,0,0,.3)";

    } else {

        header.style.background =
            "rgba(15,23,42,.8)";

        header.style.boxShadow = "none";
    }
});

// ======================================
// SCROLL REVEAL ANIMATION
// ======================================

const revealElements = document.querySelectorAll(
    ".skill-card, .project-card, .contact-card, .highlight-card, .stat-card, .timeline-content"
);

function revealOnScroll() {

    revealElements.forEach(element => {

        const windowHeight = window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        if (revealTop < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform =
                "translateY(0)";
        }
    });
}

revealElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(50px)";

    element.style.transition =
        "all .8s ease";
});

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

// ======================================
// COUNTER ANIMATION
// ======================================

const statNumbers =
    document.querySelectorAll(".stat-card h3");

let counterStarted = false;

function startCounters() {

    if (counterStarted) return;

    const statsSection =
        document.querySelector(".stats");

    if (!statsSection) return;

    const sectionTop =
        statsSection.getBoundingClientRect().top;

    if (sectionTop < window.innerHeight - 100) {

        counterStarted = true;

        statNumbers.forEach(stat => {

            const text =
                stat.innerText;

            const numeric =
                parseInt(text);

            if (isNaN(numeric)) return;

            let count = 0;

            const speed =
                numeric / 50;

            const updateCounter = () => {

                count += speed;

                if (count < numeric) {

                    stat.innerText =
                        Math.floor(count) + "+";

                    requestAnimationFrame(
                        updateCounter
                    );

                } else {

                    stat.innerText = text;
                }
            };

            updateCounter();
        });
    }
}

window.addEventListener(
    "scroll",
    startCounters
);

startCounters();

// ======================================
// PROFILE IMAGE GLOW EFFECT
// ======================================

const profileImage =
    document.querySelector(".profile-image");

if (profileImage) {

    profileImage.addEventListener(
        "mouseenter",
        () => {

            profileImage.style.boxShadow =
                "0 0 40px #38bdf8, 0 0 80px #38bdf8";
        }
    );

    profileImage.addEventListener(
        "mouseleave",
        () => {

            profileImage.style.boxShadow =
                "0 0 30px #38bdf8";
        }
    );
}

// ======================================
// PROJECT CARD HOVER EFFECT
// ======================================

const cards =
    document.querySelectorAll(
        ".project-card"
    );

cards.forEach(card => {

    card.addEventListener(
        "mousemove",
        () => {

            card.style.transform =
                "translateY(-10px)";
        }
    );

    card.addEventListener(
        "mouseleave",
        () => {

            card.style.transform =
                "translateY(0)";
        }
    );
});

// ======================================
// PRELOADER EFFECT (OPTIONAL)
// ======================================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
            "opacity .8s ease";

        document.body.style.opacity = "1";

    }, 100);
});

// ======================================
// CONSOLE MESSAGE
// ======================================

console.log(
    "%c🚀 Welcome to Gopinath's Portfolio",
    "color:#38bdf8;font-size:20px;font-weight:bold;"
);

console.log(
    "%cJava Backend Developer | Spring Boot",
    "color:white;font-size:14px;"
);

// ======================================
// DARK / LIGHT MODE
// ======================================

const themeToggle =
    document.querySelector(".theme-toggle");

const themeIcon =
    document.querySelector(".theme-toggle i");

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light-mode");

    themeIcon.classList.remove("fa-moon");
    themeIcon.classList.add("fa-sun");
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    if(
        document.body.classList.contains(
            "light-mode"
        )
    ){

        localStorage.setItem(
            "theme",
            "light"
        );

        themeIcon.classList.remove(
            "fa-moon"
        );

        themeIcon.classList.add(
            "fa-sun"
        );

    }else{

        localStorage.setItem(
            "theme",
            "dark"
        );

        themeIcon.classList.remove(
            "fa-sun"
        );

        themeIcon.classList.add(
            "fa-moon"
        );
    }
});