// START NAVBAR JAVASCRIPT
const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
// Mobile Menu Toggle
menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");

    const isOpen = navMenu.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});
// Close Menu After Clicking Link
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        navMenu.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});
// END NAVBAR JAVASCRIPT

// START ACTIVE NAVBAR LINK
const sections = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }
    });
});
// END ACTIVE NAVBAR LINK

// START SMOOTH SCROLLING
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(e) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});
// END SMOOTH SCROLLING

// START BACK TO TOP
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTop.classList.toggle("show", window.scrollY > 300);
});

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// END BACK TO TOP

// START NAVBAR SCROLL EFFECT
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    navbar.classList.toggle("scrolled", window.scrollY > 50);
});
// END NAVBAR SCROLL EFFECT
// START CONTACT FORM
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (name.length < 2 || subject.length < 3 || message.length < 10) {
        formStatus.textContent = "Please enter valid details.";
        formStatus.style.color = "#dc2626";
        return;
    }

    formStatus.textContent = "Sending message...";
    formStatus.style.color = "#2563eb";

    emailjs.sendForm(
        "service_mdf3878",
        "template_pgqqevd",
        contactForm
    )
    .then(() => {
        formStatus.textContent = "Message sent successfully!";
        formStatus.style.color = "#16a34a";
        contactForm.reset();
    })
    .catch((error) => {
        console.error("emailjs error:" , error);
        formStatus. textContent = "error : " + (error.text || error.message||
            JSON.stringify(error));
           formStatus.style.color ="#dc2626" 
           
    });
});
// END CONTACT FORM
// START EMAILJS INITIALIZATION
emailjs.init({
    publicKey: "oZ3zf5GURVIqF9AaL"
});
// END EMAILJS INITIALIZATION