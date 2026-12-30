
// ==========================================
// 1. MOBILE NAVIGATION
// ==========================================

// Select the menu button and navigation links
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Track whether the mobile menu is open
let isMenuOpen = false;

// Open and close the mobile menu
menuToggle.addEventListener("click", function () {

    isMenuOpen = !isMenuOpen;

    if (isMenuOpen) {
        navLinks.classList.add("active");
        menuToggle.textContent = "✕";
        menuToggle.setAttribute("aria-expanded", "true");
    } else {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");
    }

});

// Select all navigation links
const navItems = navLinks.querySelectorAll("a");

// Close mobile menu when a link is clicked
navItems.forEach(function (link) {

    link.addEventListener("click", function () {

        isMenuOpen = false;

        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ==========================================
// 2. TYPING ANIMATION
// ==========================================

const roles = [
    "Electronics & Telecommunication Engineering Student",
    "Aspiring Software Developer",
    "AI & Machine Learning Enthusiast",
    "Technology & Innovation Enthusiast"
];

const typingText = document.getElementById("typingText");

let roleIndex = 0;
let characterIndex = 0;
let isDeleting = false;

function typeEffect() {

    const currentRole = roles[roleIndex];

    if (isDeleting) {
        characterIndex--;
    } else {
        characterIndex++;
    }

    typingText.textContent = currentRole.substring(0, characterIndex);

    // Pause when the complete role is displayed
    if (!isDeleting && characterIndex === currentRole.length) {

        isDeleting = true;

        setTimeout(typeEffect, 1200);
        return;

    }

    // Move to the next role after deleting the current one
    if (isDeleting && characterIndex === 0) {

        isDeleting = false;

        roleIndex = (roleIndex + 1) % roles.length;

    }

    // Control typing and deleting speed
    setTimeout(typeEffect, isDeleting ? 50 : 70);

}

// Start typing animation
typeEffect();


// ==========================================
// 3. ACTIVE NAVIGATION HIGHLIGHTING
// ==========================================

// Select all sections on the webpage
const sections = document.querySelectorAll("section");

// Function to identify the currently viewed section
function updateActiveLink() {

    let currentSection = "";

    // Check whether the user has reached the bottom of the page
    const isAtBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5;

    if (isAtBottom) {

        currentSection = "contact";

    } else {

        const scrollPosition = window.scrollY + 150;

        sections.forEach(function (section) {

            if (scrollPosition >= section.offsetTop) {

                currentSection = section.getAttribute("id");

            }

        });

    }

    // Highlight the matching navigation link
    navItems.forEach(function (link) {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {

            link.classList.add("active");

        }

    });

}

// Run whenever the user scrolls
window.addEventListener("scroll", updateActiveLink);

// Set the correct active link when the page first loads
updateActiveLink();
