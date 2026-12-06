// Object Literal //

// Q. Create an object literal for the properties of thread/ twitter post which includes -

const post = {
    username : "princejain",
    content : "travel",
    likes: 100,
    repost: 50,
    tags: ["@friends", "@group"]

}

///////// To GET VALUES from Object Literal //////////

console.log(post.username);

console.log(post["username"]);       // Js treats it as a key

// Printing particular index 
console.log(post.tags[1]);

console.log(post["tags"][1]);

///////// Example to Understand treating of Object Key as String in JS

let obj = {
    1 : 'a',                  // Never make double quotes in Object Key
    2 : "b",
    null: "c",
    undefined: "d",
    const: "e"

}

console.log(obj[1]);
console.log(obj[null]);
console.log(obj.const);