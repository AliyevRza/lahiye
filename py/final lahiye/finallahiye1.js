let userInfo = document.querySelector(".user-info");
let userNameText = document.querySelector(".user-info span:last-child");
let loginBtn = document.querySelector(".nav-actions .btn-red-sm");

let currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser && userNameText) {
    userNameText.textContent = currentUser.username;
}

if (userInfo) {
    userInfo.addEventListener("click", function () {
        if (currentUser) {
            location.href = "./profil.html";
        } else {
            location.href = "./finallogin.html";
        }
    });
}

if (loginBtn) {
    loginBtn.href = "./finallogin.html";
    if (currentUser) {
        loginBtn.textContent = "Log out";
        loginBtn.addEventListener("click", function (e) {
            e.preventDefault();
            localStorage.removeItem("currentUser");
            location.reload();
        });
    }
}


let cartIcon = document.querySelector(".nav-actions > .icon-btn");
if (cartIcon) {
    cartIcon.addEventListener("click", function () {
        location.href = "./cart.html";
    });
}

