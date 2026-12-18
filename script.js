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

// TYPING ANIMATION
const typingElement = document.getElementById("typing");

const typingWords = [
    "Web Developer",
    "Creative Thinker",
    "Digital Creator"
];

let wordIndex = 0;
let letterIndex = 0;
let deleting = false;

function typeEffect() {
    if (!typingElement) return;

    const currentWord = typingWords[wordIndex];

    if (deleting) {
        letterIndex--;
    } else {
        letterIndex++;
    }

    typingElement.textContent =
        currentWord.substring(0, letterIndex);

    let speed = deleting ? 50 : 100;

    if (!deleting && letterIndex === currentWord.length) {
        deleting = true;
        speed = 1500;
    } else if (deleting && letterIndex === 0) {
        deleting = false;
        wordIndex = (wordIndex + 1) % typingWords.length;
        speed = 400;
    }

    setTimeout(typeEffect, speed);
}

if (typingElement) {
    typeEffect();
}
