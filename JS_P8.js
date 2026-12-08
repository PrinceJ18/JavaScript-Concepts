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


///// Array Method - map() ////////

let students = [{

    name: "aman",
    marks: 95,
},
{
    name: "shradha",
    marks: 94.4,
},
{
    name: "rajat",
    marks: 92,
}
];

let gpa = students.map((el) => {
    return el.marks / 10
});

console.log(gpa);
