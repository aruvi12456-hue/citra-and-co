const params = new URLSearchParams(location.search);
const categories = ["all", ...new Set(products.map((p) => p.category))];
let category = categories.includes(params.get("cat"))
  ? params.get("cat")
  : "all";
let wishlist = read("wishlist");

function heart(p) {
  const liked = wishlist.includes(p.id);
  return `<button class="heart" data-like="${p.id}" aria-label="Wishlist ${p.name}" aria-pressed="${liked}">${liked ? "♥" : "♡"}</button>`;
}
for (const cat of categories) {
  const button = document.createElement("button");
  const count = products.filter(
    (p) => cat === "all" || p.category === cat,
  ).length;
  button.textContent = cat + " · " + count;
  button.className = "soft";
  button.dataset.category = cat;
  button.onclick = () => {
    category = cat;
    renderShop();
  };
  $("categories").append(button);
}
// Insert markup only into text from our fixed catalogue.
function highlight(text, query) {
  const index = text.toLowerCase().indexOf(query);
  if (!query || index < 0) return text;
  return (
    text.slice(0, index) +
    "<mark>" +
    text.slice(index, index + query.length) +
    "</mark>" +
    text.slice(index + query.length)
  );
}
function renderShop() {
  const query = $("search").value.trim().toLowerCase();
  const max = Number($("price").value);
  $("limit").textContent = max;
  $("likes").textContent = wishlist.length;
  for (const button of $("categories").children)
    button.setAttribute("aria-pressed", button.dataset.category === category);
  const matches = products.filter(
    (p) =>
      (category === "all" || p.category === category) &&
      p.price <= max &&
      (!$("only").checked || wishlist.includes(p.id)) &&
      [p.name, p.description, p.category].some((text) =>
        text.toLowerCase().includes(query),
      ),
  );
  const order = [
    null,
    (a, b) => a.price - b.price,
    (a, b) => b.price - a.price,
    (a, b) => b.rating - a.rating,
    (a, b) => a.name.localeCompare(b.name),
  ][$("sort").selectedIndex];
  if (order) matches.sort(order);
  $("results").textContent =
    matches.length + " of " + products.length + " pieces";
  $("grid").innerHTML =
    matches
      .map(
        (p) => `
    <article class="border rounded-lg overflow-hidden flex flex-col">
      <div class="productPic relative bg-mist flex justify-center items-end">
        <small class="absolute top-3 left-3 bg-white px-2">${p.badge}</small>
        <img src="${p.image}" alt="${p.name}">${heart(p)}
      </div>
      <div class="p-5 flex flex-col grow">
        <small>${highlight(p.category, query)} <span class="float-right accent">★ ${p.rating}</span></small>
        <h3 class="mt-4">${highlight(p.name, query)}</h3><p>${highlight(p.description, query)}</p>
        <div class="flex gap-2 items-center mt-auto"><b class="accent mr-auto">$${p.price}</b>
        <button class="btn" data-add="${p.id}">Add</button></div>
      </div>
    </article>`,
      )
      .join("") ||
    '<div class="col-span-full text-center"><p>No pieces match your filters.</p><button class="btn" id="clear">Clear filters</button></div>';
}
for (const id of ["price", "search", "sort", "only"])
  $(id).addEventListener("input", renderShop);
document.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.id === "clear") {
    category = "all";
    $("price").value = 100;
    $("search").value = "";
    $("only").checked = false;
    $("sort").selectedIndex = 0;
    renderShop();
  }
  const id = button.dataset.like;
  if (id) {
    wishlist = wishlist.includes(id)
      ? wishlist.filter((item) => item !== id)
      : [...wishlist, id];
    save("wishlist", wishlist);
    if ($("quick").open) button.outerHTML = heart(findProduct(id));
    renderShop();
  }
});
renderShop();
