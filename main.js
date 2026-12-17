// Select navigation elements
const menuButton = document.getElementById("menu");
const navigation = document.getElementById("nav");

// Open and close mobile navigation
menuButton.addEventListener("click", function () {

    const isOpen = navigation.classList.toggle("open");

    menuButton.textContent = isOpen ? "✕" : "☰";

    menuButton.setAttribute("aria-expanded", isOpen);

});
// Shopping Bag Elements
const bagButton = document.getElementById("bagButton");
const shoppingBag = document.getElementById("bag");
const closeBag = document.getElementById("closeBag");

// Open Shopping Bag
bagButton.addEventListener("click", function () {
    shoppingBag.showModal();
});

// Close Shopping Bag
closeBag.addEventListener("click", function () {
    shoppingBag.close();
});

// Close when clicking outside the shopping bag
shoppingBag.addEventListener("click", function (event) {

    const box = shoppingBag.getBoundingClientRect();

    if (
        event.clientX < box.left ||
        event.clientX > box.right ||
        event.clientY < box.top ||
        event.clientY > box.bottom
    ) {
        shoppingBag.close();
    }

});