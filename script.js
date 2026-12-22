
// =========================
// MOBILE NAVIGATION
// =========================

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", function () {

        navbar.classList.toggle("active");

        const isOpen = navbar.classList.contains("active");

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.textContent = isOpen ? "✕" : "☰";

    });

}


// Close menu after clicking a navigation link

const navLinks = document.querySelectorAll("#navbar a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        navbar.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.textContent = "☰";

    });

});


// =========================
// CURRENT YEAR IN FOOTER
// =========================

const footerYear = document.querySelector("footer p:nth-of-type(2)");

if (footerYear) {

    footerYear.textContent =
        "© " + new Date().getFullYear() + " All Rights Reserved.";

}
