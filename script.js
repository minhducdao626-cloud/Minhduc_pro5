const themeBtn = document.getElementById("themeBtn");
document.getElementById("year").textContent = new Date().getFullYear();

// Default theme = light, restore if saved
const saved = localStorage.getItem("theme");
if (saved) document.documentElement.setAttribute("data-theme", saved);

themeBtn?.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

// Demo form (no backend)
function fakeSubmit(e){
  e.preventDefault();
  const msg = document.getElementById("formMsg");
  msg.textContent = "Received! (Demo form — can be connected to real email later.)";
  e.target.reset();
  return false;
}
window.fakeSubmit = fakeSubmit;
