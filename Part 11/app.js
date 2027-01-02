// //callbacks nesting -> callback.hell

// h1 = document.querySelector("h1");

// function changeColor(color, delay, nextColorChange) {
//     setTimeout(() => {
//         h1.style.color = color;
//         if (nextColorChange) nextColorChange();
//     }, delay);
// };

//     changeColor("red", 1000, () => {
//         changeColor("orange", 1000, () => {
//             changeColor("green", 1000, () => {
//                 changeColor("yellow", 1000, () => {
//                     changeColor("blue", 1000);
//                 });
//             });
//         });
//     });

// //callbacks nesting -> callback.hell


// // Promise

// function savetoDb(data) {
//     return new Promise((success, failure) => {
//     let internetSpeed = Math.floor(Math.random() * 10) + 1;
//     if (internetSpeed > 4) {
//         success("success : data was saved");
//     } else {
//         failure("failure : weak connection");
//     }
//     });
// }

// // .then() and .catch() method example 

// savetoDb("Learning Promise")
//     .then(() => {
//         console.log("promise was resolved");
//     })
//     .catch(()=>{
//         console. log("promise was rejected");
//     });


// // Promise Chaining

// saveToDBPromise("apnacollege")
// .then(()=> {
//     console. log("promise1 resolved");
//     return saveToDBPromise("hello world");
// })
// .then(()=> {
// console.log("promise2 resolved");
// })
// .catch(()=> {
// console. log("some promise rejected")
// });

// /// Improved Version : Using result & error as argument

// savetoDb("apna college")
//     .then((result) =>{
//         console.log("data1 saved");
//         console. log("result of promise: ", result);
//         return savetoDb("helloworld");
//     })
//     .then((result) => {
//         console.log("data2 saved");
//         console. log("result of promise: ", result);
//         return savetoDb("shradha");
//     })
//     .then((result) => {
//         console. log("data3 saved");
//         console. log("result of promise: ", result);
//     })
//     .catch((error) => {
//         console. log("promise was rejected");
//         console. log("error of promise: ", error);
//     })

/// Async Function 

// async function greet() {
//     // throw "404 page not found";
//     return "hello!";
// }

// greet ()
// .then((result) => {
//     console. log("promise was resolved with result:", result);
// })
// .catch((err) => {
//     console. log("promise was rejected with err : ", err);
// });


//// Await Keyword Example

h1 = document.querySelector("h1");

function changeColor(color, delay) {
    return new Promise((resolve, reject) => {
    setTimeout(()=> {
    h1.style.color = color;
    console. log(`color changed to ${color}!`);
    resolve("color changed!");
    }, delay);
});
}

async function demo() {
    await changeColor("red", 1000);
    await changeColor("orange", 1000);
    await changeColor("green", 1000);
    changeColor("blue", 1000);
}