// Display greeting based on current time

const greeting = document.getElementById("greeting");

const currentHour = new Date().getHours();

if (currentHour < 12) {

    greeting.textContent = "Good Morning";

} else if (currentHour < 18) {

    greeting.textContent = "Good Afternoon";

} else {

    greeting.textContent = "Good Evening";

}
// Hero Finish Selector

const finishDots = document.querySelectorAll(".finish-dot");
const heroImage = document.getElementById("heroImage");
const finishLabel = document.getElementById("finishLabel");

const finishes = {
    peach: {
        name: "Peach",
        hue: "0deg"
    },

    sage: {
        name: "Sage",
        hue: "90deg"
    },

    blue: {
        name: "Blue",
        hue: "180deg"
    }
};

finishDots.forEach(function (dot) {

    dot.addEventListener("click", function () {

        finishDots.forEach(function (button) {

            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");

        });

        dot.classList.add("active");
        dot.setAttribute("aria-pressed", "true");

        const color = dot.dataset.color;

        heroImage.style.setProperty(
            "--hue",
            finishes[color].hue
        );

        finishLabel.textContent =
            finishes[color].name + " · 3 Finishes";

    });

});
// Count up when the statistics enter the viewport.
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    const el = entry.target;
    observer.unobserve(el);
    if (el.id === "homes") {
      const start = performance.now();
      function count(now) {
        const ratio = Math.min(1, Math.max(0, (now - start) / 1100));
        el.textContent = Math.round(12 * ratio) + "k+";
        $("pieces").textContent = Math.round(340 * ratio);
        if (ratio < 1) requestAnimationFrame(count);
      }
      requestAnimationFrame(count);
    } else el.classList.add("reveal");
  }
});
observer.observe($("homes"));
document.querySelectorAll("section").forEach((el) => observer.observe(el));

function dots(id, labels, show) {
  $(id).replaceChildren();
  labels.forEach((label, i) => {
    const button = document.createElement("button");
    button.setAttribute("aria-label", label);
    button.textContent = "●";
    button.onclick = () => {
      for (const b of $(id).children)
        b.setAttribute("aria-pressed", b === button);
      show(i);
    };
    $(id).append(button);
  });
  $(id).firstChild.click();
}
const quotes = [
  "“The peach vase changed the whole mood of our living room. It feels like golden hour all day long.” — Amara L., Colombo",
  "“Our morning cups are the first things we reach for.” — Tara, Colombo",
  "“One small vase brought the entire shelf together.” — Arun, Kandy",
];
let current = 0;
dots("dots", ["Review 1", "Review 2", "Review 3"], (i) => {
  current = i;
  $("quote").textContent = quotes[i];
});
$("next").onclick = () =>
  $("dots").children[(current + 1) % quotes.length].click();
$("prev").onclick = () =>
  $("dots").children[(current + quotes.length - 1) % quotes.length].click();
setInterval(() => {
  if (!$("reviews").matches(":hover") && !document.hidden)
    $("next").click();
}, 5000);


