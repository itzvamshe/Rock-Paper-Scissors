console.log("app.js is connected");

const displaycomp = document.getElementById("computerDisplay");
const displayplayer = document.getElementById("playerDisplay");
const displayResult = document.getElementById("resultDisplay");

function playGame(playerchoice) {
  const computerChoice = generateComputerChoice();
  displaycomp.innerText = computerChoice;
  displayplayer.innerText = playerchoice;
  const result = compare(playerchoice, computerChoice);
  displayResult.innerText = result;
}

function generateComputerChoice() {
  const choices = ["rock", "paper", "scissor"];
  const randomIndex = Math.floor(Math.random() * 3);
  return choices[randomIndex];
}

function compare(playerchoice, computerChoice) {
  if (playerchoice === computerChoice) {
    return "Its a Draw";
  }

  if (
    (playerchoice === "rock" && computerChoice === "scissor") ||
    (playerchoice === "paper" && computerChoice === "rock") ||
    (playerchoice === "scissor" && computerChoice === "paper")
  ) {
    return "You win.";
  } else {
    return "computer win.";
  }
}
