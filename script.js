function getComputerChoice() {
    const computerChoice = Math.floor(Math.random() * 3);
    switch (computerChoice) {
        case 0:
            return "rock";

        case 1:
            return "paper";

        case 2:
            return "scissors";
    }
}

function getHumanChoice() {
    const humanChoice = prompt("Choose rock, paper or scissors:").toLowerCase();
    switch (humanChoice) {
        case "rock":
            return "rock";

        case "paper":
            return "paper";

        case "scissors":
            return "scissors";

        default:
            return "Invalid choice!";
    }
}

let humanScore = 0;
let computerScore = 0;

