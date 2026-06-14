const choiceSection = document.querySelector('.choices');
const userDashboard = document.querySelector('#human-score');
const compDashboard = document.querySelector('#computer-score');
const result = document.querySelector('#output');
const finalResult = document.querySelector('#final-result');
const restartGame = document.querySelector('.restart-btn');

let playerScore = 0;
let computerScore = 0;
let round = 0;
const MAX_ROUNDS = 5;

/*
  Handle user clicks on the choice buttons (rock / paper / scissors).
  - Only advance rounds when a valid .choice-btn was clicked.
  - Compute a random computer choice each round.
  - Update scores and UI text.
  - When MAX_ROUNDS reached, show final result and a restart button.
*/
choiceSection.addEventListener('click', (e) => {
    // find the nearest choice button (handles clicks on emoji/text inside button)
    const button = e.target.closest('.choice-btn');
    if (!button) return;                // ignore clicks outside choice buttons

    if (round === MAX_ROUNDS) return;   // game already finished, ignore further clicks

    // advance round now that we have a valid click
    round++;

    // read player choice from data attribute
    const playerChoice = button.dataset.choice;

    // choose computer move at random
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    // determine round outcome and update immediate result text and scores
    if (playerChoice === computerChoice) {
        result.textContent = `Both chose ${playerChoice} - it's a draw!`;
    } else if (
        playerChoice === 'rock' && computerChoice === 'scissors' ||
        playerChoice === 'scissors' && computerChoice === 'paper' ||
        playerChoice === 'paper' && computerChoice === 'rock'
    ) {
        playerScore++;
        result.textContent = `${playerChoice} beats ${computerChoice} - you win!`;
    } else {
        computerScore++;
        result.textContent = `${computerChoice} beats ${playerChoice} - computer wins!`;
    }

    // compute current overall winner (used when game ends)
    const winner = playerScore > computerScore
        ? 'You win! 🎉'
        : computerScore > playerScore
            ? 'Computer wins!😭'
            : 'Draw!🤝';

    // when reached max rounds, hide choices/result, show final result and a restart button
    if (round === MAX_ROUNDS) {
        // hide interactive area
        choiceSection.style.display = 'none';
        result.style.display = 'none';

        // show final result text (ensure visible)
        finalResult.textContent = `Final Result: ${winner}`;
        finalResult.style.display = 'block';

        // avoid creating duplicate restart buttons
        const existingBtn = restartGame.querySelector('button');
        if (existingBtn) existingBtn.remove();

        // create restart button and append to restart container
        const restartBtn = document.createElement('button');
        restartBtn.textContent = 'Play Again!';
        restartGame.appendChild(restartBtn);

        // restart handler: reset scores, round and UI to initial state
        restartBtn.addEventListener('click', () => {
            // reset game state
            playerScore = 0;
            computerScore = 0;
            round = 0;

            // reset score displays
            userDashboard.textContent = 0;
            compDashboard.textContent = 0;

            // restore interactive UI
            choiceSection.style.display = 'flex';
            result.style.display = 'block';
            // restore original result text if set via data-original attribute
            result.textContent = result.dataset.original || 'Make your choice!';

            // remove restart button and hide final result
            restartBtn.remove();
            finalResult.style.display = 'none';
            finalResult.textContent = '';
        });
    }

    // update dashboards after each round
    userDashboard.textContent = playerScore;
    compDashboard.textContent = computerScore;
});



