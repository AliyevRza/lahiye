let p = JSON.parse(localStorage.getItem("selectedProduct"));
let box = document.querySelector(".product-detail");

if (!p) {
  location.href = "./shop.html";
} else {
  box.innerHTML = `
    <div class="product-box">
      <img src="${p.image}" alt="${p.model}">
      <div class="product-info">
        <h2>${p.brand} ${p.model}</h2>
        <p class="product-price">$${p.price}</p>
        <p class="product-desc">${p.description || ""}</p>
        <div class="product-actions">
          <button type="button" class="btn-red-sm add-cart">Add to Cart</button>
          <a href="./shop.html" class="qara-xett-btn">Back</a>
        </div>
      </div>
    </div>
  `;

  box.querySelector(".add-cart").addEventListener("click", () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let found = cart.find(item => item.id === p.id);
    if (found) found.qty += 1;
    else cart.push({ id: p.id, name: `${p.brand} ${p.model}`, price: p.price, image: p.image, qty: 1 });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart");
  });
}

let cartIcon = document.querySelector(".nav-actions > .icon-btn");
if (cartIcon) {
    cartIcon.addEventListener("click", function () {
        location.href = "./cart.html";
    });
}