let tbody = document.querySelector(".cart-body");

function renderCart() {
  if (!tbody) return;

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  tbody.innerHTML = "";
  let sum = 0;

  if (cart.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5">Sebet bosdur</td></tr>`;
    document.querySelector(".subtotal").textContent = "0.00";
    document.querySelector(".total").textContent = "0.00";
    return;
  }

  cart.forEach((item, idx) => {
    let name = item.name || item.title || item.model || "Mehsul";
    let price = Number(item.price) || 0;
    let qty = Number(item.qty) || 1;
    let image = item.image || "";
    let sub = price * qty;
    sum += sub;

    let tr = document.createElement("tr");
    tr.innerHTML = `
      <td><img src="${image}" class="cart-item-img" alt="${name}"> ${name}</td>
      <td>$${price}</td>
      <td>
        <div class="qty-box">
          <button class="dec" data-i="${idx}">-</button>
          <span>${qty}</span>
          <button class="inc" data-i="${idx}">+</button>
        </div>
      </td>
      <td>$${sub.toFixed(2)}</td>
      <td><button class="rem btn-red-sm" data-i="${idx}">Remove</button></td>
    `;
    tbody.appendChild(tr);
  });

  document.querySelector(".subtotal").textContent = sum.toFixed(2);
  document.querySelector(".total").textContent = sum.toFixed(2);

  tbody.querySelectorAll(".inc").forEach(b => {
    b.onclick = () => {
      cart[b.dataset.i].qty = (Number(cart[b.dataset.i].qty) || 1) + 1;
      save(cart);
    };
  });

  tbody.querySelectorAll(".dec").forEach(b => {
    b.onclick = () => {
      let i = b.dataset.i;
      let currentQty = Number(cart[i].qty) || 1;
      if (currentQty > 1) {
        cart[i].qty = currentQty - 1;
      } else {
        cart.splice(i, 1);
      }
      save(cart);
    };
  });

  tbody.querySelectorAll(".rem").forEach(b => {
    b.onclick = () => {
      cart.splice(b.dataset.i, 1);
      save(cart);
    };
  });
}

function save(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
}

renderCart();

