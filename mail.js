function openMailPopup() {
    const popup = document.getElementById("mailModal");

    if (popup) {
        popup.style.display = "flex";
        document.getElementById("mailAddress").focus();
    }
}

function closeMailPopup() {
    const popup = document.getElementById("mailModal");

    if (popup) {
        popup.style.display = "none";
    }
}

function sendMail() {
    const email = document.getElementById("mailAddress").value.trim();

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Unesite ispravnu e-mail adresu.");
        return;
    }

    const subject = encodeURIComponent("Materijal sa Student Fun Zone");

    const body = encodeURIComponent(
        "Pozdrav,\n\nU prilogu možete dodati snimljeni materijal sa stranice.\n\nNapomena: Ručno dodajte prethodno snimljenu PNG ili PDF datoteku."
    );

    window.location.href =
        `mailto:${encodeURIComponent(email)}?subject=${subject}&body=${body}`;

    closeMailPopup();
}

document.addEventListener("DOMContentLoaded", () => {
    const popup = document.getElementById("mailModal");

    if (!popup) return;

    popup.addEventListener("click", event => {
        if (event.target === popup) {
            closeMailPopup();
        }
    });
});