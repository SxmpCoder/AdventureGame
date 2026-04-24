/*
Adventure Game
This game will be a text-based game where the player will be able
to make choices that affect the outcome of the game.
The player will be able to choose their own path and the story will change
based on their decisions.
*/

// Display the game title
console.log("Welcome to the Adventure Game");

// Add a welcome message
console.log("Prepare yourself for an epic journey!");

const readline = require("readline-sync");

let playerName = "";
// Get player name user readline-sync
while (playerName.trim() === "") {
  playerName = readline.question("What is your name, adventurer? ");
}

console.log(`Welcome, ${playerName}! Your adventure begins now.`);


let health = 100;
let gold = 20;
let startingLocation = "village";   
let gameRunning = true;
let inventory = [];
// Create variables for player stats
// Create a function to display player stats
function displayStats() {
  console.log(`Health: ${health}`);
  console.log(`Gold: ${gold}`);
  console.log(`Inventory: ${inventory.join(", ")}`);
}
// Create a function to display the current location
function displayLocation(location) {
  console.log(`You are currently in the ${location}.`);
}
// Create a function to handle player choices
function handleChoice(choice) {
  switch (choice) {
    case "1":
      console.log("You venture into the forest and encounter a wild beast!");
      health -= 20;
      break;
    case "2":
      console.log("You find a hidden treasure chest and gain 50 gold!");
      gold += 50;
      break;
    case "3":
      console.log("You rest at the inn and recover some health.");
      health += 30;
      break;
    default:
      console.log("Invalid choice. Please try again.");
  }
}   
// Main game loop
while (gameRunning) {
  displayStats();
  displayLocation(startingLocation);
  
  console.log("What would you like to do?");
  console.log("1. Explore the forest");
  console.log("2. Search for treasure");
  console.log("3. Rest at the inn");
  
  let playerChoice = readline.question("Enter your choice: ");
  handleChoice(playerChoice);
  
  if (health <= 0) {
    console.log("You have succumbed to your injuries. Game Over.");
    gameRunning = false;
  }
}


