
console.log("NOIRÉ Restaurant başarıyla yüklendi!");

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

// HAMBURGER MENÜ
if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");

        menuToggle.textContent = isOpen ? "✕" : "☰";
        menuToggle.setAttribute("aria-expanded", String(isOpen));
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Menüyü kapat" : "Menüyü aç"
        );
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", () => {
            navMenu.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Menüyü aç");
        });
    });

    document.addEventListener("keydown", event => {
        if (event.key === "Escape") {
            navMenu.classList.remove("active");
            menuToggle.textContent = "☰";
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Menüyü aç");
        }
    });
}

// SAYFA AÇILIŞ ANİMASYONU
window.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("page-loaded");
});

// KAYDIRMA ANİMASYONLARI
const animatedElements = document.querySelectorAll(
    ".about, .menu-card, .contact, .section h2"
);

animatedElements.forEach(element => {
    element.classList.add("reveal");
});

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

animatedElements.forEach(element => {
    observer.observe(element);
});

// REZERVASYON FORMU
const reservationForm = document.getElementById("reservationForm");

if (reservationForm) {
    reservationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("customerName").value;
        const email = document.getElementById("customerEmail").value;
        const date = document.getElementById("reservationDate").value;
        const guests = document.getElementById("guestCount").value;
        const time = document.getElementById("reservationTime").value;
        const note = document.getElementById("reservationNote").value;

        const subject = encodeURIComponent("NOIRÉ Rezervasyon Talebi");

       const body = encodeURIComponent(
    `Merhaba, rezervasyon talebim var.\n\n` +
    `Ad: ${name}\n` +
    `E-posta: ${email}\n` +
    `Tarih: ${date}\n` +
    `Saat: ${time}\n` +
    `Kişi sayısı: ${guests}\n` +
    `Özel not: ${note || "Özel not bulunmuyor."}`
);

        window.location.href =
            `mailto:info@noire-restaurant.com?subject=${subject}&body=${body}`;
    });
}

// GEÇMİŞ TARİHLERİ ENGELLE

const reservationDate = document.getElementById("reservationDate");

if (reservationDate) {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    const todayFormatted = `${year}-${month}-${day}`;

    reservationDate.min = todayFormatted;
}
