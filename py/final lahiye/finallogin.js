let username = document.querySelector(".username");
let password = document.querySelector(".password");
let form = document.querySelector("form");

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let users = JSON.parse(localStorage.getItem("users")) || [];
    let foundUser = users.find(user =>
        user.username === username.value && user.password === password.value
    );

    if (foundUser) {
        localStorage.setItem("currentUser", JSON.stringify(foundUser));
        alert("Hesaba daxil oldunuz");
        location.href = "./finallahiye1.html";
    } else {
        alert("Username və ya şifrə səhvdir");
    }
});


let cartIcon = document.querySelector(".nav-actions > .icon-btn");
if (cartIcon) {
    cartIcon.addEventListener("click", function () {
        location.href = "./cart.html";
    });
}

