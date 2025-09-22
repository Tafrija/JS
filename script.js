
const choices = ['rock', 'paper', 'scissors'];
let trials = 7;

const rockButton = document.getElementById('rock');
const paperButton = document.getElementById('paper');
const scissorsButton = document.getElementById('scissors');
const resultMessage = document.getElementById('result-message');
const trialsLeftSpan = document.getElementById('trials-left');
const resetButton = document.getElementById('reset-button');

rockButton.addEventListener('click', () => playGame('rock'));
paperButton.addEventListener('click', () => playGame('paper'));
scissorsButton.addEventListener('click', () => playGame('scissors'));
resetButton.addEventListener('click', resetGame);

function getComputerChoice() {
    const randomIndex = Math.floor(Math.random() * choices.length);
    return choices[randomIndex];
}

function determineWinner(playerChoice, computerChoice) {
    if (playerChoice === computerChoice) {
        return 'It\'s a tie!';
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        return 'You win!';
    } else {
        return 'You lose!';
    }
}

function playGame(playerChoice) {
    if (trials > 0) {
        const computerChoice = getComputerChoice();
        const winner = determineWinner(playerChoice, computerChoice);
        resultMessage.textContent = `You chose ${playerChoice}, computer chose ${computerChoice}. ${winner}`;
        trials--;
        trialsLeftSpan.textContent = trials;

        if (trials === 0) {
            endGame();
        }
    }
}

function endGame() {
    resultMessage.textContent += " Game Over!";
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
    resetButton.style.display = 'block';
}

function resetGame() {
    trials = 7;
    trialsLeftSpan.textContent = trials;
    resultMessage.textContent = '';
    rockButton.disabled = false;
    paperButton.disabled = false;
    scissorsButton.disabled = false;
    resetButton.style.display = 'none';
}

