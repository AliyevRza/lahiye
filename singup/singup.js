let ad=document.querySelector(".name");
let soyad=document.querySelector(".surname");
let username=document.querySelector(".username");
let email=document.querySelector(".email");
let password=document.querySelector(".password");
let button=document.querySelector("button");

let arr = JSON.parse(localStorage.getItem("users")) || [];

button.addEventListener("click",(e)=>{
    e.preventDefault();
    
    let obj={
        id:idartim(),
        name:name.value,
        surname:surname.value,
        username:username.value,
        email:email.value,
        password:password.value
    }

    arr.push(obj);
    localStorage.setItem("users", JSON.stringify(arr));
    console.log(arr);

    location.href="../login/login.html"
    
})

function idartim() {
    if (arr.length==0) {
        return 1;
    } else {
        return arr.length+1
    }
}