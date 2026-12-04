let correctPin = "1234";
let enteredPin;

do {
  enteredPin = prompt("Welcome! Enter your 4-digit PIN (Hint: 1234):");

  if (enteredPin !== correctPin) {
    alert("❌ Wrong PIN! Please try again.");
  }
} while (enteredPin !== correctPin);

alert("✅ Access Granted! Let's play the Guessing Game.");


let secretNumber = 7;
let guess = Number(prompt("Guess a number between 1 and 10:"));
let attempts = 1;

while (guess !== secretNumber) {
  if (guess < secretNumber) {
    guess = Number(prompt("📉 Too low! Try a higher number (1-10):"));
  } else {
    guess = Number(prompt("📈 Too high! Try a lower number (1-10):"));
  }
  attempts++;
}

alert("🎉 Correct! You found the number " + secretNumber + " in " + attempts + " attempt(s)!");


for (let i = 3; i >= 1; i--) {
  alert("🏆 Reward unlocking in... " + i);
}

alert("🎆 Congratulations! You completed all 3 loops!");
