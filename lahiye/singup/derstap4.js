$(".hvr").hover(
    function(){
        $(this).css("background-color","green")
    },
      function(){
        $(this).css("background-color","blue")
    }

)

$(".div2").hide()
$(".fd").on("click",()=>{
$(".div2").fadeToggle()
})

$(".div3").hide()
$(".sld").on("click",()=>{
$(".div3").slideToggle()
})

//----------------------------------------------------------------
const people = [
  { name: "Alice", age: 25, city: "New York" },
  { name: "Bob", age: 30, city: "London" },
  { name: "Charlie", age: 35, city: "New York" },
  { name: "David", age: 28, city: "Paris" },
  { name: "Eve", age: 40, city: "London" }
];

people.forEach(e => {
    console.log("name:",e.name);
    
});

console.log(people.filter(person => person.city === "New York"));


let a=people.find(person => person.age === 30)
console.log(a);

