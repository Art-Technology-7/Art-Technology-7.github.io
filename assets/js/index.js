const menuToggle = document.getElementById("menu-toggle");
const siteNav = document.getElementById("site-nav");

function setMenuOpen(isOpen) {
    if (!menuToggle || !siteNav) {
        return;
    }

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    siteNav.classList.toggle("is-open", isOpen);
}

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
        setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    siteNav.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => setMenuOpen(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
            setMenuOpen(false);
            menuToggle.focus();
        }
    });
}

const serviceSelect = document.getElementById("servicio");

document.querySelectorAll("[data-service]").forEach((link) => {
    link.addEventListener("click", () => {
        if (serviceSelect) {
            serviceSelect.value = link.getAttribute("data-service");
        }
    });
});

const contactForm = document.getElementById("contact-form");

if (contactForm instanceof HTMLFormElement) {
    contactForm.addEventListener("submit", (event) => {
        event.preventDefault();

        if (!contactForm.reportValidity()) {
            return;
        }

        const formData = new FormData(contactForm);
        const name = String(formData.get("nombre") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const service = String(formData.get("servicio") || "").trim();
        const message = String(formData.get("mensaje") || "").trim();
        const subject = `Consulta desde Art Tech: ${service}`;
        const body = [
            `Nombre: ${name}`,
            `Correo: ${email}`,
            `Servicio: ${service}`,
            "",
            "Mensaje:",
            message,
        ].join("\n");

        window.location.href = `mailto:art.technology.25@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    });
    contactForm.hidden = false;
}

const currentYear = document.getElementById("current-year");

if (currentYear) {
    currentYear.textContent = String(new Date().getFullYear());
}
