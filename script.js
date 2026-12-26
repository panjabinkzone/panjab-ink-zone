// Replace with your WhatsApp number including country code; digits only, e.g. 919876543210
const WHATSAPP_NUMBER = "91XXXXXXXXXX";
const msg = encodeURIComponent("Hello Panjab Ink Zone! I would like to enquire about a tattoo appointment.");
document.getElementById("wa").href = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + msg;
document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("menu").addEventListener("click",()=>document.getElementById("nav").classList.toggle("open"));