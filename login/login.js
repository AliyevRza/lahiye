let username=document.querySelector(".username");
let password=document.querySelector(".password");
let button=document.querySelector("button");

button.addEventListener("click",(e)=>{
     e.preventDefault();
    
     let users = JSON.parse(localStorage.getItem("users")) || [];
     let foundUser = users.find(user => 
        user.username === username.value && user.password === password.value
    );
    if (foundUser) {
        alert("Məlumat doğrudur! Xoş gəldiniz, " + foundUser.ad)
    } else {
        alert("Belə məlumat yoxdur və ya şifrə/istifadəçi adı səhvdir!")
    }

    
    
})
