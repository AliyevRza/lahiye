let cart = JSON.parse(localStorage.getItem("cart")) || [];
let total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
document.querySelector(".checkout-total").textContent = total.toFixed(2);

document.querySelector(".checkout-form").addEventListener("submit", function (e) {
  e.preventDefault();
  localStorage.removeItem("cart");
  alert("Order placed");
  location.href = "./finallahiye1.html";
});

let cartIcon = document.querySelector(".nav-actions > .icon-btn");
if (cartIcon) {
    cartIcon.addEventListener("click", function () {
        location.href = "./cart.html";
    });
}