// ==========================================
// Portfolio JavaScript
// Author: Varsha Lakshmi B
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // Hamburger Menu
    // ==========================================

    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("active");
        });
    }

    // ==========================================
    // Scroll To Top Button
    // ==========================================

    const scrollTopBtn = document.getElementById("scrollTopBtn");

    if (scrollTopBtn) {

        window.addEventListener("scroll", () => {

            if (window.scrollY > 300) {
                scrollTopBtn.style.display = "block";
            } else {
                scrollTopBtn.style.display = "none";
            }

        });

        scrollTopBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    // ==========================================
    // Typing Animation
    // ==========================================

    const roles = [
        "Frontend Developer",
        "Software Engineer",
        "Full Stack Developer",
        "Web Developer"
    ];

    const typingElement = document.getElementById("typing");

    if (typingElement) {

        let roleIndex = 0;
        let charIndex = 0;
        let deleting = false;

        function typeEffect() {

            const currentRole = roles[roleIndex];

            if (!deleting) {

                typingElement.textContent =
                    currentRole.substring(0, charIndex);

                charIndex++;

            } else {

                typingElement.textContent =
                    currentRole.substring(0, charIndex);

                charIndex--;

            }

            let speed = deleting ? 70 : 120;

            if (!deleting && charIndex > currentRole.length) {
                deleting = true;
                speed = 1200;
            }

            if (deleting && charIndex < 0) {
                deleting = false;
                roleIndex = (roleIndex + 1) % roles.length;
                charIndex = 0;
            }

            setTimeout(typeEffect, speed);

        }

        typeEffect();

    }

    // ==========================================
    // Dark / Light Theme
    // ==========================================

    const themeToggle = document.getElementById("theme-toggle");

    if (themeToggle) {

        themeToggle.addEventListener("click", () => {

            document.body.classList.toggle("light-mode");

            const icon = themeToggle.querySelector("i");

            if (icon) {

                if (document.body.classList.contains("light-mode")) {

                    icon.classList.remove("fa-moon");
                    icon.classList.add("fa-sun");

                } else {

                    icon.classList.remove("fa-sun");
                    icon.classList.add("fa-moon");

                }

            }

        });

    }

    // ==========================================
    // AOS Animation
    // ==========================================

    if (typeof AOS !== "undefined") {

        AOS.init({
            duration: 1000,
            once: true
        });

    }

    // ==========================================
    // EmailJS
    // ==========================================

    if (typeof emailjs !== "undefined") {

        emailjs.init({
            publicKey: "cPkQk-gEtR4Ke8Lbj"
        });

        const contactForm = document.getElementById("contact-form");
        const contactStatus = document.getElementById("contact-status");

        if (contactForm) {

            contactForm.addEventListener("submit", function (e) {

                e.preventDefault();

                if (contactStatus) {
                    contactStatus.textContent = "Sending message...";
                    contactStatus.className = "contact-status contact-status--pending";
                }

                emailjs.sendForm(
                    "service_jimzkgq",
                    "template_ym6kt0q",
                    this
                )

                .then(() => {

                    if (contactStatus) {
                        contactStatus.textContent = "✅ Message sent successfully!";
                        contactStatus.className = "contact-status contact-status--success";
                    }

                    contactForm.reset();

                })

                .catch((error) => {

                    console.error("EmailJS Error:", error);

                    if (contactStatus) {
                        contactStatus.textContent = "❌ Failed to send message. Please try again later.";
                        contactStatus.className = "contact-status contact-status--error";
                    }

                });

            });

        }

    } else {

        console.error("EmailJS library is not loaded.");

    }

});