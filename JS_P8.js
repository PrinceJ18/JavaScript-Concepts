// /// Array Methods - forEach /////////

// let arr = [1,2,3,4,5];

// function print(el) {
//     console.log(el);

//     arr.forEach(print);
// };
// // OR

// arr.forEach(function(el){
//     console.log(el);
// });


// ///// Array Method - map() ////////

// let students = [{

//     name: "aman",
//     marks: 95,
// },
// {
//     name: "shradha",
//     marks: 94.4,
// },
// {
//     name: "rajat",
//     marks: 92,
// }
// ];

// let gpa = students.map((el) => {
//     return el.marks / 10
// });

// console.log(gpa);

// ///// Array Method - filter() ////////

// let nums = [2, 4, 1, 5, 6, 2, 7, 8, 9];

// let even = nums.filter((num) => (num % 2 == 0))



// //// Array Method - every() ///////////

// [1, 2, 3, 4].every((el) => (el % 2 == 0));           // Output : false
// [2, 4].every((el) => (el % 2 == 0));                 // Output : true

// //// Array Method - some() ///////////

// [1, 2, 3, 4].some((el) => (el % 2 == 0));           // Output : true

// [1, 3].some((el) => (el % 2 == 0));                    // Output : false

////// Array Method - Reduce() ///////

// let nums = [1, 2, 3, 4];
// let finalVal = nums.reduce((res, el) => {
//     console.log(res);
//     return res + el;
// });
// console.log(finalVal);

////// Example of Reduce - Finding maximum value /////////

// let nums = [2, 3, 4, 5, 3, 4, 7, 8, 1, 2];

// let result = nums.reduce((max, el) => {
//     if (el > max) {
//         return el;
//     }
//     else {
//         return max;
//     }});

// console.log(result)    ;

///// Example of Default Parameter ////////
// function sum(a, b = 3) {
// 	return a + b;
// };
// console.log(sum(1, 3));                    //4
// console.log(sum(1));                     //a = 1,b = undefined

///// Example of spread function ////////

// let arr = [1, 2, 3, 4, 5];

// function arrayPrint(){
// 	console.log(...arr);
// };

// arrayPrint();

///////// Spread with array literal ///////

// let arr = [1, 2, 3, 4, 5];

// let newArr = [ ... arr];
// console.log(newArr);                   // [1, 2, 3, 4, 5]

// let chars = [ ... "hello"];
// console.log(chars);                    // ['h', 'e', 'l', 'l', 'o']


// ///// Spread with object literal ///////

// // EX 1 //
// const data = {
// 	email: "ironman@gmail.com",
// 	password: "abcd",
// };

// const dataCopy = { ...data, id: 123, country: "India" };
// console.log(dataCopy);

// // EX 2 // Default key is index when no key given
// let arr = [1, 2, 3, 4, 5];       //val
// let obj1 = { ...arr };          //obj -> key:val

// console.log(obj1);


/// Using Destructing and rest in an array ////

let names = ["tony", "bruce", "peter", "steve", "abc", "xyz", "pyq"];
// let winner = names [0];
// let runnerup = names [1];
// let secondRunnerup = names [2];

let [winner, runnerup, ... others] = names;

console.log(others);                       // [ 'peter', 'steve', 'abc', 'xyz', 'pyq' ]

////// Example of Destructing in Object //////

const student = {
    name: "karan",
    age: 14,
    class: 9,
    subjects: ["hindi", "english", "math", "science"],
    username: "karan@123",
    password: "abcd"
};

let { username: user, password: secret, city: place = "Mumbai"}= student;
