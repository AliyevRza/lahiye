let ad = document.querySelector(".name");
let soyad = document.querySelector(".surname");
let username = document.querySelector(".username");
let email = document.querySelector(".email");
let password = document.querySelector(".password");
let form = document.querySelector("form");

let arr = JSON.parse(localStorage.getItem("users")) || [];

form.addEventListener("submit", (e) => {
    e.preventDefault();

    let obj = {
        id: idartim(),
        name: ad.value,
        surname: soyad.value,
        username: username.value,
        email: email.value,
        password: password.value
    };

    arr.push(obj);
    localStorage.setItem("users", JSON.stringify(arr));

    alert("Qeydiyyatdan keçdiniz");
    location.href = "./finallogin.html";
});

function idartim() {
    if (arr.length == 0) {
        return 1;
    } else {
        return arr.length + 1;
    }
}

let cartIcon = document.querySelector(".nav-actions > .icon-btn");
if (cartIcon) {
    cartIcon.addEventListener("click", function () {
        location.href = "./cart.html";
    });
}