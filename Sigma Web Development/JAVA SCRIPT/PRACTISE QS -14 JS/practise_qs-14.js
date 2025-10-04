const favMovie = "baahubali";
let guess = prompt("Guess my favourite movie");
while((guess!=favMovie)&&(guess!="quit")){
    guess = prompt("Wrong guess.Please try again");
}
if(guess==favMovie){
    console.log("Congrats!!");
} else {
    console.log("You quit!");
}
/*
const favMovie = "baahubali";
let guess = prompt("Guess my favourite movie");
while(guess!=favMovie){
    if(guess == "quit"){
    console.log("You quit!");
    break;
    }
    guess = prompt("Wrong guess.Please try again");
}
if(guess==favMovie){
    console.log("Congrats!!");
}
*/