let FavouriteMovie = "Interstellar";

let guess = prompt("Guess The Favourite Movie: ");

while((guess != FavouriteMovie) && (guess = "quit")){
    console.log("Not correct!, Try one more time");
}

if (guess == FavouriteMovie){
    console.log("Congrats! You Got it Right");
}else{
    console.log("You Quit");
}