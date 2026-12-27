let tbody = document.querySelector(".products-body");

function renderProducts() {
  let products = JSON.parse(localStorage.getItem("userProducts")) || [];
  tbody.innerHTML = "";

  products.forEach(function (item, index) {
    let tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.brand}</td>
      <td>${item.model}</td>
      <td>${item.category}</td>
      <td><img src="${item.image}" alt="${item.model}"></td>
      <td>$${item.price}</td>
      <td>${item.rating}</td>
      <td>
        <button class="edit-btn" data-id="${item.id}">Edit</button>
        <button class="delete-btn" data-id="${item.id}">Delete</button>
      </td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelectorAll(".delete-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      let id = Number(btn.dataset.id);
      let updated = products.filter(function (p) {
        return p.id !== id;
      });
      localStorage.setItem("userProducts", JSON.stringify(updated));
      renderProducts();
    });
  });

  document.querySelectorAll(".edit-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      let id = Number(btn.dataset.id);
      let target = products.find(function (p) {
        return p.id === id;
      });
      if (!target) return;

      let newBrand = prompt("Brand:", target.brand);
      let newModel = prompt("Model:", target.model);
      let newPrice = prompt("Price:", target.price);

      if (newBrand !== null && newModel !== null && newPrice !== null) {
        target.brand = newBrand.trim() || target.brand;
        target.model = newModel.trim() || target.model;
        target.price = Number(newPrice) || target.price;
        localStorage.setItem("userProducts", JSON.stringify(products));
        alert("Product edited");
        renderProducts();
      }
    });
  });
}

renderProducts();

let cartIcon = document.querySelector(".nav-actions > .icon-btn");
if (cartIcon) {
    cartIcon.addEventListener("click", function () {
        location.href = "./cart.html";
    });
}