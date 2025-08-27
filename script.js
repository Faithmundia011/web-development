// Part 1: Variable Declarations and Conditionals
let userName = "Joy";
const userAge = 20;

if (userAge >= 18) {
  document.getElementById("greeting").textContent = `${userName}, you are an adult.`;
} else {
  document.getElementById("greeting").textContent = `${userName}, you are a minor.`;
}

// Part 2: Custom Functions
function generateRandomNumber() {
  return Math.floor(Math.random() * 100) + 1;
}

function displayRandomNumber() {
  const number = generateRandomNumber();
  document.getElementById("numberOutput").textContent = `Random Number: ${number}`;
}

// Part 3: Loops
function displayNumbers() {
  let output = "Numbers from 1 to 5: ";
  for (let i = 1; i <= 5; i++) {
    output += i + " ";
  }
  alert(output);
}

// Part 4: DOM Interactions
document.getElementById("changeTextButton").addEventListener("click", function() {
  document.getElementById("greeting").textContent = "You clicked the button!";
});

document.getElementById("toggleColorButton").addEventListener("click", function() {
  document.body.style.backgroundColor = document.body.style.backgroundColor === "rgb(244, 244, 249)" ? "#333" : "#f4f4f9";
});

// Initialize
displayRandomNumber();
