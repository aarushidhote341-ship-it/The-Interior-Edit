
"use strict";

// Smooth navigation
document.querySelectorAll('.nav-links a, .hero-button, .nav-button').forEach(function(link) {
    link.addEventListener('click', function() {
        console.log('Navigation clicked:', link.textContent.trim());
    });
});

// Welcome message
window.addEventListener('load', function() {
    console.log('Welcome to The Interior Edit!');
});

"use strict";

// Contact Form Functionality

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();

        alert("Thank you! Your enquiry has been submitted successfully.");

        contactForm.reset();
    });
}
