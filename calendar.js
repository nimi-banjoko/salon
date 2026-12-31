const days = document.getElementById("days"); // the empty box in your HTML

function addDay(date) {
  const button = document.createElement("button");
  button.textContent = date.toLocaleDateString("en-CA", {
    weekday: "short", month: "short", day: "numeric"
  });
  days.appendChild(button);
}

// repeat 7 times: today, tomorrow, and so on
for (let i = 0; i < 7; i++) {
  const date = new Date();
  date.setDate(date.getDate() + i);
  addDay(date);
}
