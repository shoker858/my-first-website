// Welcome message
console.log("Welcome to Moe Z Shoker's website!");

// Find the contact button
const contactButton = document.getElementById("contactBtn");

// Add an action when clicked
const contactButton = document.getElementById("contactBtn");

if (contactButton) {
    contactButton.addEventListener("click", function() {
        window.location.href =
            "https://wa.me/96181397077?text=Hi%20Shoker";
    });
}
    window.open(whatsappURL, "_blank");
});
});// Scroll reveal animation
const revealElements = document.querySelectorAll(
    "section, .project-card, .skill-card"
);

const revealObserver = new IntersectionObserver(
    function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });
    },
    {
        threshold: 0.15
    }
);

revealElements.forEach(function(element) {
    element.classList.add("reveal");
    revealObserver.observe(element);
});
