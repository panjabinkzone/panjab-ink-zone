// Panjab Ink Zone WhatsApp Configuration
const WHATSAPP_NUMBER = "918054893039";

const msg = encodeURIComponent(
    "Hello Panjab Ink Zone! I would like to enquire about a tattoo appointment."
);

document.getElementById("wa").href =
    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + msg;

document.getElementById("year").textContent =
    new Date().getFullYear();

document.getElementById("menu").addEventListener("click", () =>
    document.getElementById("nav").classList.toggle("open")
);
