let defaultProducts = [
  { id: 1, brand: "Dell", model: "XPS 13", category: "Laptops", price: 1200, rating: 5, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500", description: "Thin laptop" },
  { id: 2, brand: "Microsoft", model: "Xbox Controller", category: "Accessories", price: 59.99, rating: 4, image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400", description: "Ergonomic Xbox game controller" },
  { id: 3, brand: "Samsung", model: "QLED TV", category: "TV", price: 1499.99, rating: 5, image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500", description: "4K Smart TV" }
];

let extraProducts = JSON.parse(localStorage.getItem("userProducts")) || [];
let allProducts = defaultProducts.concat(extraProducts);

let selectedCategory = "all";
let selectedRate = 0;
let searchText = "";
let sortType = "default";

let grid = document.querySelector(".products-grid");
let catList = document.querySelector(".category-list");
let searchInput = document.querySelector(".shop-search");
let sortSelect = document.querySelector(".sort-select");
let allBtn = document.querySelector(".all-btn");

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = cart.reduce((sum, item) => sum + item.qty, 0);
  let el = document.querySelector(".cart-count");
  if (el) el.textContent = total;
}

function renderCategories() {
  let cats = ["all", ...new Set(allProducts.map(p => p.category))];
  catList.innerHTML = "";
  cats.forEach(cat => {
    let li = document.createElement("li");
    li.textContent = cat === "all" ? "All" : cat;
    li.addEventListener("click", () => {
      selectedCategory = cat;
      renderProducts();
    });
    catList.appendChild(li);
  });
}

function renderProducts() {
  let list = allProducts.filter(p => {
    let okCat = selectedCategory === "all" || p.category === selectedCategory;
    let okRate = selectedRate === 0 || Math.floor(p.rating) >= selectedRate;
    let okSearch = `${p.brand} ${p.model} ${p.category}`.toLowerCase().includes(searchText.toLowerCase());
    return okCat && okRate && okSearch;
  });

  if (sortType === "low") list.sort((a, b) => a.price - b.price);
  if (sortType === "high") list.sort((a, b) => b.price - a.price);

  grid.innerHTML = "";
  list.forEach(p => {
    let card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${p.image}" alt="${p.model}">
      <strong>${p.brand} ${p.model}</strong>
      <span>${p.category}</span>
      <span>$${p.price}</span>
      <button type="button" class="btn-red-sm add-btn">add to cart</button>
    `;

    card.querySelector("img").addEventListener("click", () => {
      localStorage.setItem("selectedProduct", JSON.stringify(p));
      location.href = "./product.html";
    });

    card.querySelector(".add-btn").addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      let found = cart.find(item => item.id === p.id);
      if (found) found.qty += 1;
      else cart.push({ id: p.id, name: `${p.brand} ${p.model}`, price: p.price, image: p.image, qty: 1 });
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      alert("Product added to cart");
    });

    grid.appendChild(card);
  });
}

document.querySelectorAll(".rate-list button").forEach(btn => {
  btn.addEventListener("click", () => {
    selectedRate = Number(btn.dataset.rate);
    renderProducts();
  });
});

searchInput.addEventListener("input", e => {
  searchText = e.target.value;
  renderProducts();
});

sortSelect.addEventListener("change", e => {
  sortType = e.target.value;
  renderProducts();
});

allBtn.addEventListener("click", () => {
  selectedCategory = "all";
  selectedRate = 0;
  searchText = "";
  searchInput.value = "";
  sortType = "default";
  sortSelect.value = "default";
  renderProducts();
});

renderCategories();
renderProducts();
updateCartCount();

let cartIcon = document.querySelector(".nav-actions > .icon-btn");
if (cartIcon) {
    cartIcon.addEventListener("click", function () {
        location.href = "./cart.html";
    });
}