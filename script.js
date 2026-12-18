console.log("Welcome to Moe Z Shoker's website!");

// WHATSAPP CONTACT BUTTONS
const contactButtons = document.querySelectorAll(
    "#contactBtn, #whatsappBtn"
);

contactButtons.forEach(function(button) {
    button.addEventListener("click", function() {

        const phone = "96181397077";

        const message =
            "Hi Shoker! I visited your portfolio and I'd like to get in touch with you.";

        const whatsappURL =
            "https://wa.me/" + phone +
            "?text=" + encodeURIComponent(message);

        window.location.href = whatsappURL;
    });
});

// SCROLL REVEAL ANIMATION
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
