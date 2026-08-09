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