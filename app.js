// let p = document.querySelector("p");
// p.addEventListener("click",function(){
//     console.log("parah was clicked");
// })
// let inp = document.querySelector("input");
// inp.addEventListener("keydown",function(event){
//  console.log("code = ",event.code);
//  if(event.code =="KeyU"){
//     console.log("character moves up");
//  }
//  else if(event.code =="KeyD"){
//     console.log("ch moves down");
//  }
//  else if(event.code =="KeyL"){
//     console.log("event moves left");
//  }
//  else if(event.code =="KeyR"){
//    console.log("event moves left");
// }
// else if(event.code =="ArrowUp"){
//    console.log("event moves left");
// }
// else if(event.code =="ArrowDown"){
//    console.log("event moves left");
// }

// })
// inp.addEventListener("mouseout", (event) => {
//    console.log("mouseout");
// });
// addEventListener("keypress", (event) => {
//    console.log("keypress");
// });
// addEventListener("scroll", (event) => {
//    console.log("scroll");
// });
// addEventListener("load", (event) => {
//    console.log("load");
// });
// window.onload = (event) => {
//    console.log("page is fully loaded");
//  };
// let body = document.querySelector("body");
// let btn = document.createElement("button");
// console.dir("btn");
// btn.innerText = "clickme"; 
// body.appendChild(btn);

// btn.addEventListener("click",function(event){
//    btn.style.backgroundColor = "green";

// })
// let inp = document.querySelector("input");
// inp.addEventListener("keypress",function(event){
//    let h2 = document.querySelector("h2");
//    event.code =="ArrowDown";
//    h2.innerText=event.code;
      
// })
const inputElement = document.getElementById('nameInput');
const headingElement = document.getElementById('nameHeading');
// Add event listener to detect input
inputElement.addEventListener('input', function (event) {
            // Only allow a-z, A-Z, and space
            const validInput = inputElement.value.replace(/[^a-zA-Z\s]/g, '');
            inputElement.value = validInput; // Update the input to contain only valid characters
            headingElement.textContent = validInput; // Dynamically update the h2 with valid input
        });


