// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navigationLinks = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", function () {
    const isOpen = navLinks.classList.toggle("show");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
});

// CLOSE THE MOBILE MENU AFTER A NAVIGATION LINK IS SELECTED
navigationLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        menuToggle.textContent = "☰";
    });
});

// HIGHLIGHT THE NAVIGATION LINK FOR THE SECTION CURRENTLY IN VIEW
const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        if (entry.isIntersecting) {
            navigationLinks.forEach(function (link) {
                link.classList.toggle(
                    "active",
                    link.getAttribute("href") === "#" + entry.target.id
                );
            });
        }
    });
}, { threshold: 0.35 });

sections.forEach(function (section) {
    sectionObserver.observe(section);
});

// SHOW THE PROFILE PHOTO WHEN profile.jpg IS ADDED.
// If the file is not there yet, keep the initials placeholder visible.
const profileImage = document.getElementById("profileImage");
const portraitFallback = document.getElementById("portraitFallback");

profileImage.addEventListener("load", function () {
    profileImage.style.display = "block";
    portraitFallback.style.display = "none";
});

profileImage.addEventListener("error", function () {
    profileImage.style.display = "none";
    portraitFallback.style.display = "grid";
});
