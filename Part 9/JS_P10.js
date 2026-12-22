// Example of onclick and onmouseenter

let btns = document.querySelectorAll("button");

for (btn of btns) {
    // btn.onclick = sayhello;
    // btn.onmouseenter = function(){
    //     console.log("Entered the mouse");
    // };
    // console.dir(btn);

    //// Example of EventListener

    btn.addEventListener("click", sayHello);
    btn.addEventListener("click", sayName);
}
function sayHello() {
    alert("Hello!");
}

function sayName() {
    alert("Apna College");
}




