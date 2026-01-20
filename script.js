function getComputerChoice (a) {
    if (a < 1) {
        return "rock";
    } else if (a < 2) {
        return "paper";
    } else {
        return "scissors";
    }
}

function getHumanChoice () {
    let userChoice = prompt("Please enter your choice:");
    return userChoice;
}

function playGame () {
    let humanScore = 0;
    let computerScore = 0;

    function playRound (humanChoice, computerChoice) {
    humanChoice = humanChoice.toLowerCase().trim();
    computerChoice = computerChoice.toLowerCase().trim();

    if (
        computerChoice == 'rock' && humanChoice == 'scissors' ||
        computerChoice == 'scissors' && humanChoice == 'paper' ||
        computerChoice == 'paper' && humanChoice == 'rock'
    ) {
        computerScore++;
        alert ('Better luck next time :(');
    } else if (
        humanChoice == 'rock' && computerChoice == 'scissors' ||
        humanChoice == 'scissors' && computerChoice == 'paper' ||
        humanChoice == 'paper' && computerChoice == 'rock'
    ){
        humanScore++;
        alert ('Hurray! You win!');
    } else {
        alert ('Draw!');
    }
}
for (let i = 0; i < 5; i++) {
    const humanChoice = getHumanChoice();
    const computerChoice = getComputerChoice(Math.random() * 3);
    playRound(humanChoice, computerChoice);
}

alert(`Final Score: Human ${humanScore} - Computer ${computerScore}`);
}

playGame();