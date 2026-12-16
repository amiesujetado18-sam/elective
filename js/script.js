
/* =====================================
   SHELLTER MOBILE NAVIGATION
===================================== */

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {

    menuToggle.addEventListener("click", function () {

        mainNav.classList.toggle("show");

        const isExpanded = mainNav.classList.contains("show");

        menuToggle.setAttribute("aria-expanded", isExpanded);

        menuToggle.textContent = isExpanded ? "✕" : "☰";

    });

    // Close navigation after clicking a link

    const navLinks = mainNav.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            mainNav.classList.remove("show");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


/* =====================================
   SHELLTER CONTACT FORM
===================================== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {

            formMessage.textContent = "Please complete all fields.";
            formMessage.style.color = "#B42318";

        } else {

            formMessage.textContent =
                "Thank you, " + name +
                "! Your message has been recorded for this demonstration.";

            formMessage.style.color = "#164A41";

            contactForm.reset();

        }

    });

}


/* =====================================
   SHELLTER GALLERY LIGHTBOX
===================================== */

const galleryImages = document.querySelectorAll(".gallery-image");

const lightbox = document.getElementById("lightbox");

const lightboxImage = document.getElementById("lightboxImage");

const lightboxClose = document.getElementById("lightboxClose");


if (galleryImages.length > 0 && lightbox && lightboxImage && lightboxClose) {

    // Open selected image

    galleryImages.forEach(function (button) {

        button.addEventListener("click", function () {

            const image = button.querySelector("img");

            lightboxImage.src = image.src;

            lightboxImage.alt = image.alt;

            lightbox.classList.add("show");

            lightbox.setAttribute("aria-hidden", "false");

            lightboxClose.focus();

        });

    });


    // Close using close button

    function closeLightbox() {

        lightbox.classList.remove("show");

        lightbox.setAttribute("aria-hidden", "true");

        lightboxImage.src = "";

    }

    lightboxClose.addEventListener("click", closeLightbox);


    // Close by clicking outside the image

    lightbox.addEventListener("click", function (event) {

        if (event.target === lightbox) {

            closeLightbox();

        }

    });


    // Close using Escape key

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && lightbox.classList.contains("show")) {

            closeLightbox();

        }

    });

}
