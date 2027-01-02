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


// Promise

function savetoDb(data) {
    return new Promise((success, failure) => {
    let internetSpeed = Math.floor(Math.random() * 10) + 1;
    if (internetSpeed > 4) {
        success("success : data was saved");
    } else {
        failure("failure : weak connection");
    }
    });
}

// .then() and .catch() method example 

savetoDb("Learning Promise")
    .then(() => {
        console.log("promise was resolved");
    })
    .catch(()=>{
        console. log("promise was rejected");
    });


// Promise Chaining

saveToDBPromise("apnacollege")
.then(()=> {
    console. log("promise1 resolved");
    return saveToDBPromise("hello world");
})
.then(()=> {
console.log("promise2 resolved");
})
.catch(()=> {
console. log("some promise rejected")
});