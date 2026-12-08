const student = {
    name: "shradha",
    age: 23,
    eng: 95,
    math: 93,
    phy: 97,
    Avg() {
        console.log(this);
        let avg = (this.eng + this.math + this.phy) / 3;
        console.log(`${this.name} got avg marks = ${avg}`)
    },
};


function getAvg() {
    console.log(this);
};

getAvg();


//// Try & Catch Example ////////////

console.log("hello");
console.log("hello");
let a = 5;
try {
    // Suspicious code
    console.log(a);
}
catch (err) {
    // If error, this executes
    console.log("caught an error .. a is not defined");
    console.log(err);
}

console.log("hello2");
console.log("hello2");
console.log("hello2");


/////// Arrow Function Example ////////

const sum = (a, b) => {
console. log(a + b);
}

const cube =(n) => {
return n * n * n;
}

const pow = (a, b) =>{
return a ** b;
}


///// setTimeout Example /////////

console. log("Hi there!");

setTimeout(()=>{
console. log ("Apna College");
},4000);

console. log("Welcome to");
console. log("Welcome to");
console. log("Welcome to");
console. log("Welcome to");
console. log("Welcome to");

