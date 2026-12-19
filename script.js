
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER CLICKING A LINK
const navLinks = navMenu.querySelectorAll("a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// BACK TO TOP BUTTON
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", function () {
    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }
});

backToTop.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


/* LUMIERE EMAILJS RESERVATION FORM */

emailjs.init({
    publicKey: "IDk1bW9B1Ontwf_Vy"
});

const reservationForm = document.getElementById("reservationForm");
const reservationStatus = document.getElementById("reservationStatus");

if (reservationForm) {
    reservationForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const submitButton = reservationForm.querySelector("button");
        submitButton.disabled = true;
        submitButton.textContent = "Sending...";
        
        console.log(
            "Website value:",
            new FormData(reservationForm).get("website")
        );
        emailjs.sendForm(
            "service_k4shj9p",
            "template_lz3c298",
            reservationForm
        )
        .then(() => {
            reservationStatus.textContent =
                "Reservation request sent successfully!";
            reservationStatus.style.color = "#d6ad60";
            reservationForm.reset();
        })
        .catch((error) => {
            console.error("EmailJS Error:", error);
            reservationStatus.textContent =
                "Request could not be sent. Please try again.";
            reservationStatus.style.color = "#ef4444";
        })
        .finally(() => {
            submitButton.disabled = false;
            submitButton.textContent = "Request Reservation ↗";
        });
    });
}


console.log("LUMIÈRE Restaurant Website Loaded!");
// LOADING SCREEN
window.addEventListener("load", function () {
    const loader = document.getElementById("loader");

    setTimeout(function () {
        loader.classList.add("hide");
    }, 1000);
});

// SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".about, .menu-section, .gallery, .reservation, .contact"
);

revealElements.forEach(function (element) {
    element.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(function (element) {
    revealObserver.observe(element);
});
// ACTIVE NAVBAR ON SCROLL

const sections = document.querySelectorAll("section[id]");
const menuItems = document.querySelectorAll("#navMenu a");

window.addEventListener("scroll", function () {
    let currentSection = "";

    sections.forEach(function (section) {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    menuItems.forEach(function (link) {
        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active-link");
        }
    });
});
// GOLDEN MOUSE GLOW EFFECT

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", function (event) {
    cursorGlow.style.left = event.clientX + "px";
    cursorGlow.style.top = event.clientY + "px";
    cursorGlow.style.opacity = "1";
});

document.addEventListener("mouseleave", function () {
    cursorGlow.style.opacity = "0";
});
/* MENU FILTER FUNCTIONALITY */

const menuFilterButtons = document.querySelectorAll(".menu-filter-btn");
const menuCards = document.querySelectorAll(".menu-card");

menuFilterButtons.forEach(button => {
    button.addEventListener("click", () => {

        // Active button update
        menuFilterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        // Selected category
        const selectedFilter = button.dataset.filter;

        // Filter menu cards
        menuCards.forEach(card => {
            const category = card.dataset.category;

            if (selectedFilter === "all" || category === selectedFilter) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }
        });

    });
});
