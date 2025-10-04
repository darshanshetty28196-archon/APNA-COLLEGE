// Q. Create a function that prints a poem 
function printPoem() {
    console.log("Twinkle Twinkle , litte star");
    console.log("How I wonder , what you are ?");
    console.log("Up above the world so high");
    console.log("Like a diamond in the sky.")
}

printPoem();

// Q. Create a function to roll a dice and always display the value of dice (1 to 6)
function rollDice() {
    let rand = Math.floor(Math.random() * 6) + 1;
    console.log(rand);
}

rollDice();
rollDice();
rollDice();
rollDice();