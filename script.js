const obj = {
    humanScore: 0,
    computerScore: 0,
    choices: ['rock', 'paper', 'scissors'],
    ui: {
        choice: document.querySelector('.choices'),
        hScore: document.querySelector('.display-hs'),
        cScore: document.querySelector('.display-cs'),
        finalScore: document.querySelector('.final-score'),
        eachRound: document.querySelector('.each-round'),
        restartBtn: document.querySelector('.restart'),
    },
};

const ui = obj.ui;

function resetGame() {
    obj.humanScore = 0;
    obj.computerScore = 0;
    ui.hScore.textContent = '0';
    ui.cScore.textContent = '0';
    ui.finalScore.textContent = '';
    ui.eachRound.textContent = '';
    ui.restartBtn.style.display = 'none';
}

ui.restartBtn.addEventListener('click', resetGame);

ui.choice.addEventListener('click', (e) => {
    if (!e.target.closest('button')) return;
    if (obj.humanScore === 5 || obj.computerScore === 5) return;

    const computerChoice = obj.choices[Math.floor(Math.random() * obj.choices.length)];
    const humanChoice = e.target.textContent.trim().toLowerCase();

    if (obj.choices.includes(humanChoice)) {
        playRound(humanChoice, computerChoice);
    }
});

function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
        ui.eachRound.textContent = "It's a draw!🤝";
    } else if (
        (humanChoice === 'rock' && computerChoice === 'scissors') ||
        (humanChoice === 'scissors' && computerChoice === 'paper') ||
        (humanChoice === 'paper' && computerChoice === 'rock')
    ) {
        obj.humanScore++;
        ui.hScore.textContent = `${obj.humanScore}`;
        ui.eachRound.textContent = `${humanChoice} beats ${computerChoice}: You won this round!🥰`;
    } else {
        obj.computerScore++;
        ui.cScore.textContent = `${obj.computerScore}`;
        ui.eachRound.textContent = `${computerChoice} beats ${humanChoice}: Computer won this round!😭`;
    }

    if (obj.humanScore === 5 || obj.computerScore === 5) {
        ui.eachRound.textContent = '';
        const result = obj.humanScore > obj.computerScore
            ? `You WON the Game!🎉 Final Score - You: ${obj.humanScore} | Bot: ${obj.computerScore}`
            : `Computer WON the Game!😭 Final Score - You: ${obj.humanScore} | Bot: ${obj.computerScore}`;
        ui.finalScore.textContent = result;
        ui.restartBtn.style.display = 'inline-block';
    }
}