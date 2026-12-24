const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const departure = document.getElementById("departure");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().split("T")[0];
departure.min = localToday;
departure.value = localToday;

document.getElementById("swap").addEventListener("click", () => {
  const from = document.getElementById("from");
  const to = document.getElementById("to");
  const oldFrom = from.value;
  from.value = to.value;
  to.value = oldFrom;
});

document.getElementById("flightForm").addEventListener("submit", event => {
  event.preventDefault();
  const from = document.getElementById("from");
  const to = document.getElementById("to");
  const message = document.getElementById("formMessage");
  if (from.value === to.value) {
    message.textContent = "Please choose two different cities.";
    return;
  }
  message.textContent = `Demo search: ${from.options[from.selectedIndex].text} to ${to.options[to.selectedIndex].text}. Real flight booking is not connected yet.`;
});

document.getElementById("year").textContent = new Date().getFullYear();
