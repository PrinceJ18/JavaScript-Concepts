// let smallImages = document.getElementsByClassName("oldImg");

// for (let i = 0; i < smallImages.length; i++) {
//     smallImages[i].src = "assets/spiderman_img.png";
//     console.log(`value of image no. ${i} is changed.`);

// }

////// Query Selector Example

// console.dir(document.querySelector("h1"));

// console.dir(document.querySelector("#description"));

// console.dir(document.querySelector(".oldImg"));



//////// Getter & Setter - Manipulating Attributes 

// let img = document.querySelector('img');    
// console.log(img);                                        // <img src="assets/spidermanimg_png" id="mainImg">
// console.log(img.getAttribute('id'));                             // 'mainImg'
// console.log(img.setAttribute('id', 'spidermanImg'));             // undefined
// console.log(img.getAttribute('id'));                            // app.js:25 spidermanImg


// let links = document.querySelectorAll(".box a");
// for(link of links){
//     link.style.color = "purple";
// }


///////// Example of Manipulating style using class list

// let heading = document.querySelector("h1");

// heading.classList.add("green");


////// Example of Navigation

let ulist = document.querySelector("ul");

console.log(ulist.parentElement());