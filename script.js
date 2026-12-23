
/* =====================================
   EMAILJS CONFIGURATION
===================================== */

// Replace these with your EmailJS details.

const PUBLIC_KEY = "1A69b5oMnVpRAh8IY";
const SERVICE_ID = "service_2o7adt5";
const TEMPLATE_ID = "template_ja6wwh9";


const emailJsConfigured =
    PUBLIC_KEY !== "YOUR_PUBLIC_KEY" &&
    SERVICE_ID !== "YOUR_SERVICE_ID" &&
    TEMPLATE_ID !== "YOUR_TEMPLATE_ID";


// Initialize EmailJS

if (emailJsConfigured && window.emailjs) {
    emailjs.init({
        publicKey: PUBLIC_KEY
    });
}


/* =====================================
   MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");


menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});


const navigationItems = document.querySelectorAll(".nav-links a");

navigationItems.forEach(function (item) {

    item.addEventListener("click", function () {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


/* =====================================
   FOOTER YEAR
===================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


/* =====================================
   CONTACT FORM - EMAILJS
===================================== */

const contactForm = document.getElementById("contactForm");

const submitButton = document.getElementById("submitButton");

const formStatus = document.getElementById("formStatus");


contactForm.addEventListener("submit", async function (event) {

    event.preventDefault();

    formStatus.classList.remove("error");

    // Check EmailJS configuration

    if (!emailJsConfigured || !window.emailjs) {

        formStatus.textContent =
            "Please configure your EmailJS keys in script.js first.";

        formStatus.classList.add("error");

        return;
    }


    // Disable button while sending

    submitButton.disabled = true;

    submitButton.textContent = "Sending...";

    formStatus.textContent = "Sending your message...";


    try {

        // Send form details to your email

        await emailjs.sendForm(
            SERVICE_ID,
            TEMPLATE_ID,
            contactForm
        );


        // Success message

        formStatus.textContent =
            "Message sent successfully! Thank you for contacting me.";

        // Clear form

        contactForm.reset();


    } catch (error) {

        console.error("EmailJS Error:", error);

        formStatus.textContent =
            "Message could not be sent. Please check your EmailJS settings.";

        formStatus.classList.add("error");


    } finally {

        // Enable button again

        submitButton.disabled = false;

        submitButton.textContent = "Send Message ↗";

    }

});
