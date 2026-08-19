# 🎮 Simon Says Game

A simple and interactive **Simon Says memory game** built using HTML, CSS, and JavaScript.

The game tests the player's memory by generating a sequence of colored buttons. The player must remember and repeat the sequence correctly to reach higher levels.

## 🚀 Live Demo

[Play Simon Says Game](https://YOUR_USERNAME.github.io/Simon-Says-Game/)

> Replace `YOUR_USERNAME` with your GitHub username.

## 📸 Features

- 🎮 Interactive Simon Says gameplay
- 🔴 Red, 🟢 Green, 🔵 Blue, and 🟣 Purple buttons
- 📈 Level tracking
- 🏆 Highest level tracking
- 💾 Highest level is saved using Local Storage
- 🔄 Restart button
- ❌ Game-over detection
- ✨ Button flashing animations
- 📱 Responsive basic layout
- 🎨 Modern user interface

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Local Storage

## 📂 Project Structure

```text
Simon-Says-Game/
│
├── index.html      # Main HTML structure
├── styl.css        # Styling and animations
├── app.js          # Game logic
└── README.md       # Project documentation



🧠 How the Game Works

The game maintains two arrays:
let gameSequence = [];
let userSequence = [];

Game Sequence

gameSequence stores the randomly generated button sequence.

Example:
red → blue → green


User Sequence

userSequence stores the buttons clicked by the player.

The player's input is compared with the generated sequence.

If the input is correct, the player moves to the next level.

If the input is incorrect, the game ends.

🏆 Highest Level

The highest level is stored in the browser using: localStorage

This allows the highest score to remain available even after refreshing the page.
The game uses: localStorage.getItem("simonHighestLevel")  and    localStorage.setItem("simonHighestLevel", highestLevel)



🎨 Game Buttons

The game contains four buttons: 
| Button | Color  |
| ------ | ------ |
| 1      | Red    |
| 2      | Green  |
| 3      | Blue   |
| 4      | Purple |



📚 What I Learned

This project helped me practice:

DOM manipulation
JavaScript event listeners
Arrays
Functions
Conditional statements
Random number generation
setTimeout()
localStorage
CSS animations
HTML structure
Git and GitHub
🔮 Future Improvements

Possible improvements include:

Add sound effects
Add difficulty levels
Add a timer
Add mobile optimization
Add animations
Add a pause button
Add player names
Add a global leaderboard
Add background music
👨‍💻 Author

Gautam Singh

Information Science Engineering Student

⭐ Support

If you like this project, consider giving the repository a ⭐ on GitHub.



