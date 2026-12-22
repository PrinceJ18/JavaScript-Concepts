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

// let ulist = document.querySelector("ul");

// console.log(ulist.parentElement());
// console.log(ulist.children());


//// Example of adding element

let newp = document.createElement("p");

newp.innerHTML = "<This text is added using createElement";

console.dir(newp);

/// Practice Que : 
// Add the following elements to the container using only JavaScript and the DOM methods.

// i) a <p> with red text that says "Hey I'm red!"

// ii) an <h3> with blue text that says "I'm a blue h3!"

// iii) a <div> with a black border and pink background color with the following elements inside of it:

// . another <h1> that says "I'm in a div"

// . a <p> that says "ME TOO!"

