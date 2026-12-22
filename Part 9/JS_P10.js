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

let btn = document.querySelector("button");

btn.addEventListener("click", function () {
    let h3 = document.querySelector("h3");
    let randomColor = getRandomColor();
    h3.innerText = randomColor;

    let div = document.querySelector("div");
    div.style.backgroundColor = randomColor;

    console.log("color updated");
});
function getRandomColor() {
    let red = Math.floor(Math.random() * 255);
    let green = Math.floor(Math.random() * 255);
    let blue = Math.floor(Math.random() * 255);

    let color = `rgb(${red}, ${green}, ${blue})`;
    return color;

}
