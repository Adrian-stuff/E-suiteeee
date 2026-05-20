const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuOverlay = document.getElementById("menuOverlay");

// OPEN MENU
function openMenu() {
    navLinks.classList.add("active");
    menuToggle.classList.add("active");
    menuOverlay.classList.add("active");
    document.body.classList.add("no-scroll");
}

// CLOSE MENU
function closeMenu() {
    navLinks.classList.remove("active");
    menuToggle.classList.remove("active");
    menuOverlay.classList.remove("active");
    document.body.classList.remove("no-scroll");
}

// TOGGLE MENU (hamburger / X)
menuToggle.addEventListener("click", (e) => {
    e.stopPropagation();

    if (navLinks.classList.contains("active")) {
        closeMenu();
    } else {
        openMenu();
    }
});

// CLOSE WHEN CLICKING OVERLAY ONLY
menuOverlay.addEventListener("click", closeMenu);

// CLOSE WHEN CLICKING A LINK
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        closeMenu();
    });
});

// PREVENT CLICK-THROUGH BUG
navLinks.addEventListener("click", (e) => {
    e.stopPropagation();
});