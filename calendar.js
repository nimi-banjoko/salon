const days = document.getElementById("days");
const times = document.getElementById("times");

// 0 is Sunday, 6 is Saturday. An empty list means closed.
const hours = [
  [],
  [],
  ["10:00", "12:00", "2:00", "4:00"],
  ["10:00", "12:00", "2:00", "4:00"],
  ["10:00", "12:00", "2:00", "4:00"],
  ["10:00", "12:00", "2:00", "4:00"],
  ["9:00", "11:00", "1:00"]
];

function showTimes(date) {
  const slots = hours[date.getDay()];
  times.textContent = slots.length ? "" : "Closed this day";
  for (const slot of slots) {
    const button = document.createElement("button");
    button.textContent = slot;
    times.appendChild(button);
  }
}

function addDay(date) {
  const button = document.createElement("button");
  button.textContent = date.toLocaleDateString("en-CA", {
    weekday: "short", month: "short", day: "numeric"
  });
  button.addEventListener("click", function () {
    showTimes(date);
  });
  days.appendChild(button);
}

const now = new Date();
now.setHours(now.getHours() - 2); // a new day starts at 2 am

for (let i = 0; i < 21; i++) { // 21 days = 3 weeks
  const date = new Date(now);
  date.setDate(now.getDate() + i);
  addDay(date);
}