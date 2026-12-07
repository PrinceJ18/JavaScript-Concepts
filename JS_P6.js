// function sum(a, b) {
//     console.log(a + b);
// }
// function calcAvg(a, b, c) {
//     let avg = (a + b + c) / 3;
//     console.log(avg);
// }

// function printTable(n) {
//     for (let i = n; i <= n * 10; i += n) {
//         console.log(i);
//     }
// }

// function sum(a, b) {
//     console.log("before return -> consideration");
//     return a + b;
//     console.log("after return -> not considered");
// }

//////// Function Scope Example /////////

let sum = 54;     //Global Scope

function calSum(a, b) {
    let sum = a + b;      //Function Scope
    console.log(sum);
}

calSum(1, 2);
console.log(sum);

//////// Block Scope Example /////////

{
    let a = 25;
}

// console.log(a);      // Will give error

//////// Lexical Scope Example /////////

function outerFunc() {
    let x = 5;
    let y = 6;
    function innerFunc() { // function scope
        let a = 10;
        console.log(x);
        console.log(y);
    }
    console.log(a);        // Will give error
    innerFunc();
}