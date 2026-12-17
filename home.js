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