// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}


// Close mobile menu when a link is clicked

if (navLinks) {

    const links = navLinks.querySelectorAll("a");

    links.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("active");

        });

    });

}


// =========================
// CONTACT FORM
// =========================

const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");

if (contactForm && formStatus) {

    contactForm.addEventListener("submit", (event) => {

        event.preventDefault();


        const name = document
            .querySelector("#name")
            .value
            .trim();

        const email = document
            .querySelector("#email")
            .value
            .trim();

        const message = document
            .querySelector("#message")
            .value
            .trim();


        if (name === "" || email === "" || message === "") {

            formStatus.textContent =
                "Please complete all fields.";

            return;
        }


        if (!email.includes("@")) {

            formStatus.textContent =
                "Please enter a valid email address.";

            return;
        }


        formStatus.textContent =
            `Thanks ${name}! Your message is ready to be sent.`;


        contactForm.reset();

    });

}
// =========================
// FOOTER YEAR
// =========================

const year = document.querySelector("#year");

if (year) {

    year.textContent = new Date().getFullYear();

}
// =========================
// SCROLL TO TOP
// =========================

const scrollTop = document.querySelector("#scrollTop");

if (scrollTop) {

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            scrollTop.classList.add("show");

        } else {

            scrollTop.classList.remove("show");

        }

    });


    scrollTop.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// =========================
// HIRE ME BUTTON
// =========================

const hireBtn = document.querySelector("#hireBtn");
const messageBox = document.querySelector("#message");

if (hireBtn && messageBox) {

    hireBtn.addEventListener("click", () => {

        setTimeout(() => {

            messageBox.focus();

        }, 500);

    });

}


// =========================================================
// ANIMATIONS & ENHANCEMENTS
// (everything below is new — safe to delete if you don't
//  want a specific feature)
// =========================================================


// =========================
// SCROLL PROGRESS BAR
// =========================

const progressBar = document.createElement("div");
progressBar.className = "scroll-progress";
document.body.appendChild(progressBar);


// =========================
// SCROLL REVEAL SETUP
// Adds the .reveal class to elements that should animate in.
// =========================

const revealTargets = document.querySelectorAll(
    ".about-image, .about-content, .contact-info, .contact-form, " +
    ".skills-title, .skills-description, .projects-title, " +
    ".projects-description, .contact-heading"
);
revealTargets.forEach(el => el.classList.add("reveal"));


// Grids get the stagger class so their children fade in one-by-one.
// Remove .reveal from children so they don't double-animate.
const staggerGrids = document.querySelectorAll(
    ".skills-grid, .projects-grid, .about-stats"
);
staggerGrids.forEach(grid => {
    grid.classList.add("reveal-stagger");
    grid.querySelectorAll(":scope > *").forEach(child => {
        child.classList.remove("reveal");
    });
});


// Project cards and skill cards fade in individually
// (skill cards also trigger their progress bar fill)
document.querySelectorAll(".project-card").forEach(card => {
    card.classList.add("reveal");
});


// =========================
// INTERSECTION OBSERVER
// Watches for elements entering the viewport and adds .in-view
// =========================

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("in-view");
                observer.unobserve(entry.target);

            }

        });

    }, { threshold: 0.15 });

    document
        .querySelectorAll(".reveal, .reveal-stagger, .skill-card")
        .forEach(el => observer.observe(el));

}


// =========================
// SCROLL HANDLERS
// Progress bar width + navbar shrink
// =========================

const navbar = document.querySelector(".navbar");

function onScroll() {

    // Progress bar
    const scrollTop = window.scrollY;
    const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
    const percent =
        docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = percent + "%";

    // Navbar shrink
    if (navbar) {
        navbar.classList.toggle("scrolled", scrollTop > 60);
    }

}

window.addEventListener("scroll", onScroll, { passive: true });
onScroll();


// =========================
// ANIMATED STAT COUNTERS
// Reads the number in each .stat h3, animates it from 0.
// Keeps any suffix like "+" or "%".
// =========================

const statCounters = document.querySelectorAll(".stat h3");

if ("IntersectionObserver" in window && statCounters.length) {

    const counterObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const el = entry.target;
            const raw = el.textContent.trim();
            const match = raw.match(/(\d+(?:\.\d+)?)/);

            if (!match) return;

            const target = parseFloat(match[1]);
            const suffix = raw.replace(match[1], "");
            const isFloat = target % 1 !== 0;
            const duration = 1600;
            const start = performance.now();

            const tick = (now) => {

                const p = Math.min((now - start) / duration, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                const value = target * eased;

                el.textContent =
                    (isFloat ? value.toFixed(1) : Math.floor(value)) + suffix;

                if (p < 1) {
                    requestAnimationFrame(tick);
                } else {
                    el.textContent =
                        (isFloat ? target.toFixed(1) : target) + suffix;
                }

            };

            requestAnimationFrame(tick);
            counterObserver.unobserve(el);

        });

    }, { threshold: 0.5 });

    statCounters.forEach(el => counterObserver.observe(el));

}


// =========================
// TYPING EFFECT ON HERO SUBTITLE
// Types out whatever is already inside the h2.
// Skips if the h2 contains HTML elements (keeps them intact).
// =========================

const heroSubtitle = document.querySelector(".hero h2");

if (heroSubtitle && heroSubtitle.children.length === 0) {

    const text = heroSubtitle.textContent.trim();

    if (text.length > 0 && text.length < 80) {

        heroSubtitle.textContent = "";
        heroSubtitle.classList.add("typed-text");

        let i = 0;

        const type = () => {

            if (i <= text.length) {
                heroSubtitle.textContent = text.slice(0, i++);
                setTimeout(type, 55);
            }

        };

        setTimeout(type, 900);

    }

}


// =========================
// CARD GLOW FOLLOWS MOUSE
// Sets --mx / --my CSS variables on hover so the
// radial-gradient glow tracks the cursor.
// =========================

document.querySelectorAll(".project-card, .skill-card").forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", (e.clientX - rect.left) + "px");
        card.style.setProperty("--my", (e.clientY - rect.top) + "px");

    });

});