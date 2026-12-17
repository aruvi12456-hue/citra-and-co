const form = $("reserve");
const fields = form.elements;
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const isOpenDay = (day) => day === 0 || day >= 4;
let bookings = read("bookings");
let today, minutes;
for (let hour = 10; hour < 18; hour++)
  fields.time.add(new Option(hour + ":00", hour + ":00"));

// Keep booking dates in Kandy time, even for visitors overseas.
function refreshHours() {
  const clock = new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
  const [date, time] = clock.format(new Date()).split(" ");
  today = date;
  minutes = Number(time.slice(0, 2)) * 60 + Number(time.slice(3));
  const day = new Date(today + "T12:00:00").getDay();
  const open = isOpenDay(day) && minutes >= 600 && minutes < 1080;
  let next = minutes < 600 ? day : (day + 1) % 7;
  while (!isOpenDay(next)) next = (next + 1) % 7;
  $("status").textContent = open
    ? "Open now · " + (minutes >= 1050 ? "Closing soon" : "Closes at 6 pm")
    : "Closed · Opens " + (next === day ? "today" : days[next]) + " at 10 am";
  $("status").className = open ? "text-green-700" : "accent";
  $("hours").innerHTML = days
    .map(
      (name, i) =>
        `<li class="flex justify-between py-2 border-b ${day === i ? "accent font-bold" : ""}">${name} ${day === i ? "(today)" : ""}<span>${isOpenDay(i) ? "10 am – 6 pm" : "Closed"}</span></li>`,
    )
    .join("");
  fields.date.min = today;
  update();
}
function update() {
  const pottery = fields.experience.value === "pottery";
  const guests = Number(fields.guests.value);
  $("total").textContent = pottery
    ? 90
    : fields.experience.value === "style" && guests > 0 && guests <= 6
      ? guests * 35
      : 0;
  $("counter").textContent = fields.message.value.length + "/300";
  for (const slot of fields.time.options) {
    if (!slot.value) continue;
    const hour = parseInt(slot.value, 10);
    slot.disabled =
      (fields.date.value === today && hour * 60 <= minutes) ||
      (pottery && hour > 16);
    if (slot.disabled && slot.selected) fields.time.value = "";
  }
}
form.oninput = update;
fields.experience.onchange = () => {
  if (fields.experience.value === "pottery") fields.guests.value = 2;
  update();
};
for (const card of document.querySelectorAll("[data-pick]")) {
  card.onclick = () => {
    fields.experience.value = card.dataset.pick;
    fields.experience.onchange();
    $("booking").scrollIntoView({ behavior: "smooth" });
  };
}
form.onsubmit = event => event.preventDefault();
refreshHours();
setInterval(refreshHours, 30000);
