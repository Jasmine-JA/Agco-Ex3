import promp from "./promp.js";
import data from "./data.js";

/* Get one random word from data */
const word = data[Math.floor(Math.random() * data.length)];

// Hangman stages - each wrong guess adds a letter
const hangmanStages = ["H", "A", "N", "G", "M", "A", "N"];
const maxAttempts = hangmanStages.length;

async function runGame() {
    let attempts = 0;
    let hangmanProgress = "";
    
    console.log("Welcome to Hangman! Try to guess the word.");
    console.log(`You have ${maxAttempts} attempts.`);
    
    while (attempts < maxAttempts) {
        if (hangmanProgress) {
            console.log(`Wrong guesses so far: ${hangmanProgress}`);
        }
        
        if (attempts === maxAttempts - 1) {
            console.log(`HINT: ${word.hint}`);
        }
        
        const answer = await promp(`${word.question} `);
        
        if (answer.toLowerCase() === word.word) {
            console.log("Congratulations! You've guessed the word correctly.");
            return;
        } else {
            attempts++;
            hangmanProgress += hangmanStages[attempts - 1];
            
            if (attempts < maxAttempts) {
                console.log(`Wrong! Try again.`);
            }
        }
    }
    
    console.log(`Game Over! The correct word was: ${word.word.toUpperCase()}`);
    console.log(`Final hangman: ${hangmanProgress}`);
}

runGame();