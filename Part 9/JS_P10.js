//// Example of onclick and onmouseenter

let btns = document.querySelectorAll("button");

for (btn of btns){
    btn.onclick = sayhello;
    btn.onmouseenter = function(){
        console.log("Entered the mouse");
    };
    console.dir(btn);
}

function sayhello(){
    alert("Hello to the developer");
}