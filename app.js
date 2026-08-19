let gameSequence = [];
let userSequence = [];

let level = 0;
let highestLevel = Number(localStorage.getItem("simonHighestLevel")) || 0;
let started = false;

let buttons = ["red", "green", "blue", "purple"];

let message = document.querySelector("#message");
let levelDisplay = document.querySelector("#level");
let highestLevelDisplay = document.querySelector("#highest-level");

let startButton = document.querySelector("#start");
let restartButton = document.querySelector("#restart");

let allButtons = document.querySelectorAll(".btn");

highestLevelDisplay.innerText = "Highest Level: " + highestLevel;


startButton.addEventListener("click", function () {

    if (!started) {
        startGame();
    }

});


// Start game function
function startGame() {

    started = true;

    gameSequence = [];
    userSequence = [];

    level = 0;

    message.innerText = "Watch carefully!";

    levelUp();
}


// Generate next level
function levelUp() {

    userSequence = [];

    level++;

    levelDisplay.innerText = "Level: " + level;

    if (level > highestLevel) {
        highestLevel = level;
        localStorage.setItem("simonHighestLevel", highestLevel);
        highestLevelDisplay.innerText = "Highest Level: " + highestLevel;
    }


    // Generate random button
    let randomIndex = Math.floor(Math.random() * buttons.length);

    let randomColor = buttons[randomIndex];

    gameSequence.push(randomColor);


    // Flash the button
    let randomButton = document.querySelector("." + randomColor);

    flashButton(randomButton);

}


// Flash button
function flashButton(button) {

    button.classList.add("flash");

    setTimeout(function () {

        button.classList.remove("flash");

    }, 250);

}


// When user clicks a button
allButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Ignore tile clicks until the game starts
        if (!started) {
            return;
        }


        // Get clicked button color
        let clickedColor = button.classList[1];

        userSequence.push(clickedColor);


        // Flash clicked button
        flashButton(button);


        // Check answer
        checkAnswer(userSequence.length - 1);

    });

});


// Check user's answer
function checkAnswer(index) {

    // Wrong answer
    if (userSequence[index] !== gameSequence[index]) {

        gameOver();

        return;
    }


    // Correct complete sequence
    if (userSequence.length === gameSequence.length) {

        message.innerText = "Correct!";

        setTimeout(function () {

            levelUp();

        }, 800);

    }

}


// Game over
function gameOver() {

    started = false;

    message.innerText = "Game Over! Click a button to restart";

    document.body.classList.add("game-over");

    setTimeout(function () {

        document.body.classList.remove("game-over");

    }, 500);


    gameSequence = [];

    userSequence = [];

    level = 0;

    levelDisplay.innerText = "Level: 0";

}


// Restart button
restartButton.addEventListener("click", function () {

    gameSequence = [];

    userSequence = [];

    level = 0;

    started = false;

    levelDisplay.innerText = "Level: 0";

    message.innerText = "Press Start Button to Start";

});