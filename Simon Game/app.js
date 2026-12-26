let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "green", "purple"];
let started = false;
let level = 0;


let h2 = document.querySelector("h2");

document.addEventListener("keydown", function (event) {
    console.log("KEY PRESSED:", event.key);

    if (started == false) {
        console.log("Game is Started");
        started = true;
        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
};

function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 250);
}

function levelUp() {
    level++;
    h2.innerText = `Level ${level}`;

    let randIdx = Math.floor(Math.random() * 4);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    console.log(randIdx);
    console.log(randColor);
    console.log(randBtn);
    gameFlash(randBtn);
}

function btnPress(){
    console.log(this);
    let btn=this;
    userFlash(btn);
}

let allBtns = document.querySelectorAll(".btn");
    for(let btn of allBtns){
        btn.addEventListener("click", btnPress)
    }

console.log(h2);
console.log(allBtns);
console.log(allBtns.length);