// IMPORTANT: Replace this with your studio WhatsApp number in international format.
// India example: 919876543210 (no +, spaces or dashes).
const STUDIO_WHATSAPP = "918054893039";

document.querySelector(".menu-toggle").addEventListener("click", () => {
  const nav = document.querySelector(".nav");
  const open = nav.classList.toggle("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", String(open));
});
document.querySelectorAll(".nav a").forEach(a => a.addEventListener("click", () => {
  document.querySelector(".nav").classList.remove("open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}));
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("booking-form").addEventListener("submit", event => {
  event.preventDefault();
  if (STUDIO_WHATSAPP.includes("X")) {
    alert("Please add your WhatsApp number in script.js before using the enquiry form.");
    return;
  }
  const data = new FormData(event.currentTarget);
  const message = `Hello PanjabinKZone!%0AName: ${encodeURIComponent(data.get("name"))}%0AInterested in: ${encodeURIComponent(data.get("interest"))}%0AMy idea: ${encodeURIComponent(data.get("message") || "I'd like to discuss an idea.")}`;
  window.open(`https://wa.me/${STUDIO_WHATSAPP}?text=${message}`, "_blank", "noopener");
});
