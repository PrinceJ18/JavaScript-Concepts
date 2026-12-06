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

function sum(a, b) {
    console.log("before return -> consideration");
    return a + b;
    console.log("after return -> not considered");
}