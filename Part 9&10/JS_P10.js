// // Example of onclick and onmouseenter

// let btns = document.querySelectorAll("button");

// for (btn of btns) {
//     // btn.onclick = sayhello;
//     // btn.onmouseenter = function(){
//     //     console.log("Entered the mouse");
//     // };
//     // console.dir(btn);

//     //// Example of EventListener

//     btn.addEventListener("click", sayHello);
//     btn.addEventListener("click", sayName);
// }
// function sayHello() {
//     alert("Hello!");
// }

// function sayName() {
//     alert("Apna College");
// }

// let btn = document.querySelector("button");

// btn.addEventListener("click", function () {
//     let h3 = document.querySelector("h3");
//     let randomColor = getRandomColor();
//     h3.innerText = randomColor;

//     let div = document.querySelector("div");
//     div.style.backgroundColor = randomColor;

//     console.log("color updated");
// });
// function getRandomColor() {
//     let red = Math.floor(Math.random() * 255);
//     let green = Math.floor(Math.random() * 255);
//     let blue = Math.floor(Math.random() * 255);

//     let color = `rgb(${red}, ${green}, ${blue})`;
//     return color;

// }


/////// Example of this - event listener

// let btn = document.querySelector("button");
// let p = document.querySelector("p");
// let h1 = document.querySelector("h1");
// let h3 = document.querySelector("h3");

// function changeColor() {
//     console.dir(this.innerText);
//     this.style.backgroundColor = "blue";
// };

// btn.addEventListener("click", changeColor);

// p.adEventListener("click", changeColor);

// h1.addEventListener("click", changeColor);

// h3.addEventListener("click", changeColor);


/////// Example of keyboard events, code and key

// Example for Keyboard Events showing code and key

// let inp = document.querySelector("input");

// inp.addEventListener("keydown", function (event) {
//     console.log("code = ", event.code); //ArrowUp(U), ArrowDown(D), ArrowLeft(L), ArrowRight(R)
//     if (event.code == "KeyU") {
//         console.log("character moves up");
//     }
//     else if (event.code == "KeyD") {
//         console.log("character moves down");
//     }
//     else if (event.code == "KeyL") {
//         console.log("character moves left");
//     }
//     else if (event.code == "KeyR") {
//         console.log("character moves right");
//     }
// });



/////// Example of Form Events

// let form = document.querySelector("form");

// form.addEventListener("submit", function (event) {
//     event.preventDefault();
//     alert("form submitted")
// });

// Example of Extracting data using event

// let form = document.querySelector("form");

// form.addEventListener("submit", function (event) {
//     event.preventDefault();
//     console.dir(form);

//     let user = this.elements[0];
//     let pass = this.elements[1];

//     console.log(user.value);
//     console.log(pass.value);

//     alert(`Hi ${user.value}, your password is set to ${pass.value}`);
// });


///// Example of Event Bubbling and stop Propogation

let div = document.querySelector("div");
let ul = document.querySelector("ul");
let lis = document.querySelectorAll("li");

div.addEventListener("click", function () {
    console.log("div was clicked");
});
ul.addEventListener("click", function (event) {
    event.stopPropagation();
    console.log("ul was clicked");
});

for (li of lis) {
    li.addEventListener("click", function (event) {
        event.stopPropagation();
        console.log("li was clicked")
    });
}
