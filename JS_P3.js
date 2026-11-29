//// String Methods ////

// // Example of stringName.trim()

// let str="     hello       ";

// let trimmedStr = str.trim();

// console.log(trimmedStr)


// // Example of stringName.toUpperCase() & stringName.toLowerCase()

// let str="Prince";

// let UpperStr = str.toUpperCase();
// let LowerStr = str.toLowerCase();

// console.log(UpperStr)
// console.log(LowerStr)


// // Example of stringName.indexof()

// let str="JSusescamelCase ";

// console.log(str.indexOf("Case"));            
// console.log(str.indexOf("Snake"));                  // Not Found, So -1
// console.log(str.indexOf("J"))



// // Example of Method Chaining

// let str="     JS isCaseSensitive     ";

// console.log(str.toUpperCase().trim())


// // Example of stringName.slice()

// let str = "lloveCoding";

// console.log(str.slice(5))          // "Coding"

// console.log(str.slice(1, 5))     // "love"

// str.slice(-num) = str.slice(length-num)


// //// Example of slice method

// let str = "lloveCoding";

// console.log(str.slice("love", "do"))           // "IdoCoding"

// console.log(str.slice("o","x"))                // "IlxveCoding"


// // Example of Replace stringName.replace()

// let str = "Mango";

// console.log(str.repeat(3))      // "MangoMangoMango"


// //// Example of Array

// // No Array Used
// Student1 = "Krishna";
// Student2 = "Rohit";
// Student3 = "Pihu";

// Students = ["Krishna", "Rohit", "Pihu"]
// console.log(Students)

///// ARRAY 


// // Creating an array with different types of values
// let Arr = ["Name", 7, 9.5];

// // Creating an empty array
// let EmptyArr = [];

// // length is a property, not a function
// let l = EmptyArr.length;
// console.log(l); // Output: 0

// // Accessing the first element of the array
// console.log(Arr[0]); // Output: Name

// // Accessing the first character of the first element
// console.log(Arr[0][0]); // Output: N


// //// ARRAY METHODS

// Arr = [1, 2, 3, 4, 5]

// Arr.push("6");                             // add to end
// console.log(Arr); // [1, 2, 3, 4, 5, "6"]

// Arr.pop();                                       // delete from end & returns it
// console.log(Arr); // [1, 2, 3, 4, 5]

// Arr.unshift("0")                           // add to start
// console.log(Arr); // ["0", 1, 2, 3, 4, 5]

// Arr.shift();                                     // delete from start & returns it
// console.log(Arr); // [1, 2, 3, 4, 5]



////// Example of indexOf() ////////////////

// let primary = ["red", "yellow", "blue"];

// // Finds the index of the given element
// let a = primary.indexOf("yellow");
// console.log(a); // Output: 1

// // Returns -1 if the element is not found
// console.log(primary.indexOf("Yellow")); // Output: -1
// console.log(primary.indexOf("green"));  // Output: -1


// // Example of includes() ////////////////

// // Checks whether the element exists in the array
// console.log(primary.includes("red"));   // Output: true
// console.log(primary.includes("green")); // Output: false


// ///// Example of concat() ////////////////

// let array1 = ["red", "yellow", "blue"];
// let array2 = ["orange", "green", "violet"];

// console.log(array1.concat(array2));                // ['red', 'yellow', 'blue', 'orange', 'green', 'violet']


// ////////////// Example of reverse() /////////////////

// let arr = ["a", "b", "c", "d"];
// console.log(arr.reverse());            // [ 'd', 'c', 'b', 'a' ]

///////////// Example of slice() //////////////////

// let colors = ['red', 'yellow', 'blue', 'orange', 'pink', 'white' ];

// console.log(colors.slice(2));                // ['blue', 'orange', 'pink', 'white' ]
// console.log(colors.slice(2, 3));                         // ['blue']
// console.log(colors.slice(-2));                           // ['pink', 'white' ]


///////////// Example of splice() //////////////////

// let colors = ["red", "yellow", "blue", "orange", "pink", "white"];

// console.log(colors.splice(4));                                  // ['pink', 'white']
//                                                                 // colors becomes ['red', 'yellow', 'blue', 'orange']
// console.log(colors.splice(0, 1));                               // ['red' ]
//                                                                 // colors becomes['yellow', 'blue', 'orange' ]
// console.log(colors.splice(0, 1, "black", "grey"));               // ['yellow']
//                                                                 // colors becomes [ 'black', 'grey', 'blue', 'orange' ]

//////////// Example of sort() /////////////////

// // Useful for array having string/characters
// let days = ["monday", "sunday", "wednesday", "tuesday"];
// console.log(days.sort());                                             // ['monday', 'sunday', 'tuesday', 'wednesday' ]

// // Not Useful for array having number
// let squares = [25, 16, 4, 49, 36, 9]
// console.log(squares.sort());                                         // [16, 25, 36, 4, 49, 9]

