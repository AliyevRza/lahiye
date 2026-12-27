let user = JSON.parse(localStorage.getItem("currentUser"));

if (!user) {
    let users = JSON.parse(localStorage.getItem("users")) || [];
    user = users[users.length - 1];
}

if (user) {
    document.querySelector(".p-name").textContent = user.name;
    document.querySelector(".p-surname").textContent = user.surname;
    document.querySelector(".p-username").textContent = user.username;
    document.querySelector(".p-email").textContent = user.email;
}


let cartIcon = document.querySelector(".nav-actions > .icon-btn");
if (cartIcon) {
    cartIcon.addEventListener("click", function () {
        location.href = "./cart.html";
    });
}