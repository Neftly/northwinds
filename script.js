const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

if (menuToggle && mainNav) {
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
}

const departure = document.getElementById("departure");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];
if (departure) {
  departure.min = localToday;
  if (!departure.value) departure.value = localToday;
}

const flightForm = document.getElementById("flightForm");
const formMessage = document.getElementById("formMessage");

function formatDate(value) {
  return new Date(`${value}T12:00:00`).toLocaleDateString(undefined, {
    weekday: "short", day: "numeric", month: "short", year: "numeric"
  });
}

function showFlightResults({ destination, destinationCode, date, travellers }) {
  let panel = document.getElementById("flightResults");
  if (!panel) {
    panel = document.createElement("section");
    panel.id = "flightResults";
    panel.className = "flight-results";
    panel.setAttribute("aria-live", "polite");
    document.querySelector(".booking-wrap").appendChild(panel);
  }
  const options = [
    { label: "Morning departure", time: "08:30", flight: "NW 204", aircraft: "Airbus A321neo" },
    { label: "Afternoon departure", time: "13:15", flight: "NW 418", aircraft: "Airbus A330-900" },
    { label: "Evening departure", time: "18:40", flight: "NW 672", aircraft: "Airbus A220-300" }
  ];
  panel.innerHTML = `
    <div class="results-heading">
      <div><p class="eyebrow">YOUR SEARCH</p><h3>Flights to ${destination}</h3>
      <p class="results-meta">Frankfurt (FRA) → ${destinationCode} · ${formatDate(date)} · ${travellers}</p></div>
      <button class="results-close" type="button" aria-label="Close results">✕</button>
    </div>
    <div class="demo-notice"><strong>Concept schedule</strong><span>These are illustrative options for the website demo, not live flight times or bookable services.</span></div>
    <div class="result-options">${options.map(option => `
      <article class="result-option">
        <div class="result-time"><strong>${option.time}</strong><span>${option.label}</span></div>
        <div class="result-detail"><strong>${option.flight}</strong><span>${option.aircraft}</span></div>
        <div class="result-duration">Illustrative schedule</div><span class="result-status">DEMO</span>
      </article>`).join("")}
    </div>`;
  panel.querySelector(".results-close").addEventListener("click", () => {
    panel.remove();
    if (formMessage) formMessage.textContent = "Search results closed. You can search again at any time.";
  });
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

if (flightForm) {
  flightForm.addEventListener("submit", event => {
    event.preventDefault();
    const from = document.getElementById("from");
    const to = document.getElementById("to");
    const date = departure?.value;
    const travellers = document.getElementById("travellers")?.selectedOptions[0]?.text || "1 traveller";
    if (!to.value || !date) {
      if (formMessage) formMessage.textContent = "Please choose a destination and departure date.";
      return;
    }
    if (date < localToday) {
      if (formMessage) formMessage.textContent = "Please choose today or a future departure date.";
      departure.focus();
      return;
    }
    if (formMessage) formMessage.textContent = `Showing a demonstration schedule from ${from.options[from.selectedIndex].text}.`;
    showFlightResults({
      destination: to.options[to.selectedIndex].text.split(" · ")[0],
      destinationCode: to.value, date, travellers
    });
  });
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
