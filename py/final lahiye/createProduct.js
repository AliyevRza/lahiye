let form = document.querySelector(".create-form");
let brand = document.querySelector(".p-brand");
let model = document.querySelector(".p-model");
let category = document.querySelector(".p-category");
let desc = document.querySelector(".p-desc");
let price = document.querySelector(".p-price");
let rating = document.querySelector(".p-rating");
let image = document.querySelector(".p-image");
let preview = document.querySelector(".p-preview");

image.addEventListener("input", function () {
  if (image.value.trim()) {
    preview.src = image.value.trim();
    preview.style.display = "block";
  } else {
    preview.style.display = "none";
  }
});

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let currentUser = JSON.parse(localStorage.getItem("currentUser"));
  let products = JSON.parse(localStorage.getItem("userProducts")) || [];

  let newProduct = {
    id: Date.now(),
    owner: currentUser ? currentUser.username : "guest",
    brand: brand.value.trim(),
    model: model.value.trim(),
    category: category.value.trim(),
    description: desc.value.trim(),
    price: Number(price.value),
    rating: Number(rating.value) || 0,
    image: image.value.trim()
  };

  products.push(newProduct);
  localStorage.setItem("userProducts", JSON.stringify(products));

  alert("Product created");
  location.href = "./userProducts.html";
});

let cartIcon = document.querySelector(".nav-actions > .icon-btn");
if (cartIcon) {
    cartIcon.addEventListener("click", function () {
        location.href = "./cart.html";
    });
}