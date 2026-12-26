
// MOBILE NAVIGATION
const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function() {
    navbar.classList.toggle("active");

    const icon = menuBtn.querySelector("i");

    if (navbar.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }
});

// CLOSE MOBILE MENU WHEN A LINK IS CLICKED
document.querySelectorAll("#navbar a").forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("active");

        const icon = menuBtn.querySelector("i");
        icon.classList.replace("fa-xmark", "fa-bars");
    });
});

// AUTOMATIC COPYRIGHT YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// CONTACT FORM TO WHATSAPP
const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const subject = document.getElementById("customerSubject").value.trim();
    const message = document.getElementById("customerMessage").value.trim();

    if (!name || !email || !subject || !message) {
        alert("Please fill in all the fields.");
        return;
    }

    const phone = "2348068038848";

    const whatsappMessage =
        "Hello Mustahmad Komputronics Centre!" +
        "\n\nCustomer Name: " + name +
        "\nEmail: " + email +
        "\nService Required: " + subject +
        "\nMessage: " + message;

    const whatsappLink =
        "https://wa.me/" + phone +
        "?text=" + encodeURIComponent(whatsappMessage);

    window.open(whatsappLink, "_blank");
});

// SIMPLE SCROLL REVEAL ANIMATION
const revealElements = document.querySelectorAll(
    ".service-card, .why-card, .about-content, .about-image, .contact-item"
);

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15
    });

    revealElements.forEach(function(element) {
        element.classList.add("reveal");
        observer.observe(element);
    });
}
