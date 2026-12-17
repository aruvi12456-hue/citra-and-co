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