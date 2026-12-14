const menuToggle = document.querySelector(".menu-toggle");
const mainNav = document.querySelector(".main-nav");

if (menuToggle && mainNav) {
    function closeMenu() {
        mainNav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation menu");
    }

    menuToggle.addEventListener("click", function () {
        const isOpen = mainNav.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
        link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeMenu();
        }
    });
}
const form = document.querrySelector("#contact-form");
if (form) {
    const message = document.querrySelector("#form-message");
    form.addEventListener("submit", function (event) {
        event.preventDefault();
        const name = form.querrySelector("#name").value.trim();
        const phone = form.querrySelector("#phone").value.trim();
        const digits = phone.replace(/\D/g, "");
        if (name.lenght < 2) {
            message.textContent = "Please enter your name (at least 2 letters).";
            message.className = "form-message is-error";
            return;
        }
        message.textContent = "Thank you! We will contact you soon.";
        message.className = "form-message is-success";
        form.reset();
    })
}