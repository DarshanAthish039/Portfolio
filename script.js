"use strict";


/* =====================================================
   ELEMENTS
   ===================================================== */

const menuBtn =
    document.getElementById("menuBtn");

const navLinks =
    document.getElementById("navLinks");

const themeBtn =
    document.getElementById("themeBtn");

const contactForm =
    document.getElementById("contactForm");

const year =
    document.getElementById("year");


/* =====================================================
   YEAR
   ===================================================== */

year.textContent =
    new Date().getFullYear();


/* =====================================================
   MOBILE MENU
   ===================================================== */

menuBtn.addEventListener(
    "click",
    () => {

        const isOpen =
            navLinks.classList.toggle("open");

        menuBtn.setAttribute(
            "aria-expanded",
            isOpen
        );

        menuBtn.setAttribute(
            "aria-label",
            isOpen
                ? "Close navigation menu"
                : "Open navigation menu"
        );

    }
);


/* Close menu after clicking a link */

document
    .querySelectorAll(".nav-links a")
    .forEach((link) => {

        link.addEventListener(
            "click",
            () => {

                navLinks.classList.remove("open");

                menuBtn.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }
        );

    });


/* =====================================================
   DARK / LIGHT MODE
   ===================================================== */

const savedTheme =
    localStorage.getItem("portfolio-theme");


if (savedTheme === "dark") {

    document.documentElement.dataset.theme =
        "dark";

    themeBtn.textContent =
        "☀️";

}


themeBtn.addEventListener(
    "click",
    () => {

        const isDark =
            document.documentElement.dataset.theme ===
            "dark";


        if (isDark) {

            document.documentElement
                .removeAttribute("data-theme");

            localStorage.setItem(
                "portfolio-theme",
                "light"
            );

            themeBtn.textContent =
                "🌙";

        } else {

            document.documentElement.dataset.theme =
                "dark";

            localStorage.setItem(
                "portfolio-theme",
                "dark"
            );

            themeBtn.textContent =
                "☀️";

        }

    }
);


/* =====================================================
   CONTACT FORM
   ===================================================== */

contactForm.addEventListener(
    "submit",
    (event) => {

        event.preventDefault();


        const name =
            document.getElementById("name");

        const email =
            document.getElementById("email");

        const message =
            document.getElementById("message");


        const nameError =
            document.getElementById("nameError");

        const emailError =
            document.getElementById("emailError");

        const messageError =
            document.getElementById("messageError");

        const formSuccess =
            document.getElementById("formSuccess");


        nameError.textContent = "";
        emailError.textContent = "";
        messageError.textContent = "";
        formSuccess.textContent = "";


        let valid = true;


        /* Name */

        if (name.value.trim().length < 2) {

            nameError.textContent =
                "Please enter your name.";

            valid = false;

        }


        /* Email */

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


        if (
            !emailPattern.test(
                email.value.trim()
            )
        ) {

            emailError.textContent =
                "Please enter a valid email.";

            valid = false;

        }


        /* Message */

        if (
            message.value.trim().length < 10
        ) {

            messageError.textContent =
                "Message must contain at least 10 characters.";

            valid = false;

        }


        /* Success */

        if (valid) {

            formSuccess.textContent =
                "Message validated successfully! Connect this form to an email service to receive messages.";

            contactForm.reset();

        }

    }
);