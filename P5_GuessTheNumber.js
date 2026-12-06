alert("Starting Guess the number game");

let max = Number(prompt("Enter Max Number of range: "));

let random = Math.floor(Math.random() * max) + 1;

let guess = prompt("Guess the Number: ");

while (true) {
    if (guess == "quit") {
        alert("Quitting the Game");
        break;
    }
    else if (Number(guess) === random) {
        alert(`Congrats! You guessed the correct number: ${random}`);
        break;
    }
    else if (Number(guess) < random) {
        guess = prompt("Correct number is GREATER. Guess again:");
    }
    else if (Number(guess) > random) {
        guess = prompt("Correct number is LESSER. Guess again:");
    }
    else {
        guess = prompt("Wrong Entry. Try Again:");
    }

};