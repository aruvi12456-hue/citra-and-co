// Select navigation elements
const menuButton = document.getElementById("menu");
const navigation = document.getElementById("nav");

// Open and close mobile navigation
menuButton.addEventListener("click", function () {

    const isOpen = navigation.classList.toggle("open");

    menuButton.textContent = isOpen ? "✕" : "☰";

    menuButton.setAttribute("aria-expanded", isOpen);

});