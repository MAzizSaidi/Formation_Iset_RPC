// Game state
const gameState = {
    wins: 0,
    draws: 0,
    losses: 0,
    round: 1,
    playerChoice: null,
    computerChoice: null,
    gameActive: false,
    autoPlayActive: false,
    autoPlayRounds: 0,
    history: [],
    choices: ['rock', 'paper', 'scissors']
};

// DOM Elements
const winsElement = document.getElementById('wins');
const drawsElement = document.getElementById('draws');
const lossesElement = document.getElementById('losses');
const roundNumberElement = document.getElementById('roundNumber');
const playerChoiceElement = document.getElementById('playerChoice');
const computerChoiceElement = document.getElementById('computerChoice');
const gameResultElement = document.getElementById('gameResult');
const historyListElement = document.getElementById('historyList');
const playAgainButton = document.getElementById('playAgain');
const resetScoresButton = document.getElementById('resetScores');
const autoPlayButton = document.getElementById('autoPlay');
const computerThinkingElement = document.getElementById('computerThinking');
const choiceButtons = document.querySelectorAll('.choice-btn');

// Choice icons mapping
const choiceIcons = {
    rock: '<i class="fas fa-hand-rock"></i>',
    paper: '<i class="fas fa-hand-paper"></i>',
    scissors: '<i class="fas fa-hand-scissors"></i>'
};

// Choice colors mapping
const choiceColors = {
    rock: '#667eea',
    paper: '#f093fb',
    scissors: '#4facfe'
};

// Initialize the game
function initGame() {
    updateDisplay();
    attachEventListeners();
}

// Update game display
function updateDisplay() {
    winsElement.textContent = gameState.wins;
    drawsElement.textContent = gameState.draws;
    lossesElement.textContent = gameState.losses;
    roundNumberElement.textContent = gameState.round;
    
    // Update player choice display
    if (gameState.playerChoice) {
        playerChoiceElement.innerHTML = `
            <div class="choice-icon" style="color: ${choiceColors[gameState.playerChoice]}">
                ${choiceIcons[gameState.playerChoice]}
            </div>
        `;
        playerChoiceElement.classList.add('selected');
    } else {
        playerChoiceElement.innerHTML = `
            <div class="choice-placeholder">
                <i class="fas fa-question"></i>
                <p>Make your choice</p>
            </div>
        `;
        playerChoiceElement.classList.remove('selected');
    }
    
    // Update computer choice display
    if (gameState.computerChoice) {
        computerChoiceElement.innerHTML = `
            <div class="choice-icon" style="color: ${choiceColors[gameState.computerChoice]}">
                ${choiceIcons[gameState.computerChoice]}
            </div>
        `;
        computerChoiceElement.classList.add('selected');
    } else {
        computerChoiceElement.innerHTML = `
            <div class="choice-placeholder">
                <i class="fas fa-question"></i>
                <p>Waiting...</p>
            </div>
        `;
        computerChoiceElement.classList.remove('selected');
    }
    
    // Update history display
    updateHistoryDisplay();
    
    // Update button states
    playAgainButton.disabled = !gameState.gameActive;
    
    // Update auto-play button text
    if (gameState.autoPlayActive) {
        autoPlayButton.innerHTML = `<i class="fas fa-stop-circle"></i> Stop Auto Play`;
        autoPlayButton.style.background = 'linear-gradient(90deg, #ff3b30, #ff9500)';
    } else {
        autoPlayButton.innerHTML = `<i class="fas fa-robot"></i> Auto Play (5 Rounds)`;
        autoPlayButton.style.background = 'linear-gradient(90deg, #9d50bb, #6e48aa)';
    }
}

// Update history display
function updateHistoryDisplay() {
    if (gameState.history.length === 0) {
        historyListElement.innerHTML = '<div class="history-empty">No games played yet</div>';
        return;
    }
    
    historyListElement.innerHTML = '';
    
    // Show only last 10 games (most recent first)
    const recentHistory = [...gameState.history].reverse().slice(0, 10);
    
    recentHistory.forEach(game => {
        const historyItem = document.createElement('div');
        historyItem.className = `history-item ${game.result}`;
        
        const historyDate = new Date(game.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
        
        historyItem.innerHTML = `
            <div class="history-choice">
                <span style="color: ${choiceColors[game.player]}">${choiceIcons[game.player]}</span>
                <span>vs</span>
                <span style="color: ${choiceColors[game.computer]}">${choiceIcons[game.computer]}</span>
            </div>
            <div class="history-result">${game.result.toUpperCase()}</div>
            <div class="history-round">Round ${game.round}</div>
        `;
        
        historyListElement.appendChild(historyItem);
    });
}

// Player makes a choice
function playerChoose(choice) {
    if (gameState.gameActive || gameState.autoPlayActive) return;
    
    gameState.playerChoice = choice;
    updateDisplay();
    
    // Show computer thinking
    computerThinkingElement.classList.add('active');
    
    // Disable choice buttons
    choiceButtons.forEach(btn => {
        btn.disabled = true;
    });
    
    // Computer makes choice after a delay (for suspense)
    setTimeout(() => {
        computerChoose();
    }, 1000);
}

// Computer makes a random choice
function computerChoose() {
    const randomIndex = Math.floor(Math.random() * gameState.choices.length);
    gameState.computerChoice = gameState.choices[randomIndex];
    
    // Hide thinking animation
    computerThinkingElement.classList.remove('active');
    
    // Determine winner
    determineWinner();
}

// Determine the winner
function determineWinner() {
    const player = gameState.playerChoice;
    const computer = gameState.computerChoice;
    
    let result;
    let resultText;
    let resultColor;
    
    if (player === computer) {
        result = 'draw';
        resultText = "It's a Draw!";
        resultColor = '#5ac8fa';
        gameState.draws++;
    } else if (
        (player === 'rock' && computer === 'scissors') ||
        (player === 'paper' && computer === 'rock') ||
        (player === 'scissors' && computer === 'paper')
    ) {
        result = 'win';
        resultText = "You Win!";
        resultColor = '#4cd964';
        gameState.wins++;
        
        // Celebration animation for win
        animateWin();
    } else {
        result = 'lose';
        resultText = "Computer Wins!";
        resultColor = '#ff3b30';
        gameState.losses++;
    }
    
    // Add to history
    gameState.history.push({
        player: player,
        computer: computer,
        result: result,
        round: gameState.round,
        timestamp: new Date()
    });
    
    // Update game state
    gameState.gameActive = true;
    gameState.round++;
    
    // Update result display
    gameResultElement.textContent = resultText;
    gameResultElement.style.color = resultColor;
    
    // Enable play again button
    playAgainButton.disabled = false;
    
    updateDisplay();
    
    // If auto-play is active, continue to next round
    if (gameState.autoPlayActive && gameState.autoPlayRounds > 0) {
        gameState.autoPlayRounds--;
        
        if (gameState.autoPlayRounds > 0) {
            setTimeout(() => {
                resetChoices();
                autoPlayNextRound();
            }, 1500);
        } else {
            // Auto-play finished
            setTimeout(() => {
                gameState.autoPlayActive = false;
                updateDisplay();
            }, 1500);
        }
    }
}

// Animate win celebration
function animateWin() {
    const confettiCount = 80;
    const confettiColors = ['#4cd964', '#5ac8fa', '#ff8a00', '#9d50bb', '#ff3b30'];
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = `${Math.random() * 10 + 5}px`;
        confetti.style.height = `${Math.random() * 10 + 5}px`;
        confetti.style.backgroundColor = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.top = '-20px';
        confetti.style.zIndex = '9999';
        confetti.style.pointerEvents = 'none';
        
        document.body.appendChild(confetti);
        
        // Animate confetti
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
            { transform: `translateY(${window.innerHeight + 20}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.215, 0.610, 0.355, 1)'
        });
        
        // Remove confetti after animation
        animation.onfinish = () => {
            confetti.remove();
        };
    }
}

// Reset choices for next round
function resetChoices() {
    gameState.playerChoice = null;
    gameState.computerChoice = null;
    gameState.gameActive = false;
    
    // Reset result text
    gameResultElement.textContent = 'Choose to begin!';
    gameResultElement.style.color = '';
    
    // Enable choice buttons
    choiceButtons.forEach(btn => {
        btn.disabled = false;
    });
    
    updateDisplay();
}

// Play again
function playAgain() {
    resetChoices();
}

// Reset all scores
function resetScores() {
    gameState.wins = 0;
    gameState.draws = 0;
    gameState.losses = 0;
    gameState.round = 1;
    gameState.history = [];
    
    resetChoices();
}

// Auto-play function
function autoPlay() {
    if (gameState.autoPlayActive) {
        // Stop auto-play
        gameState.autoPlayActive = false;
        gameState.autoPlayRounds = 0;
        resetChoices();
    } else {
        // Start auto-play
        gameState.autoPlayActive = true;
        gameState.autoPlayRounds = 5;
        autoPlayNextRound();
    }
    
    updateDisplay();
}

// Auto-play next round
function autoPlayNextRound() {
    if (!gameState.autoPlayActive || gameState.autoPlayRounds <= 0) return;
    
    // Random player choice
    const randomIndex = Math.floor(Math.random() * gameState.choices.length);
    gameState.playerChoice = gameState.choices[randomIndex];
    
    updateDisplay();
    
    // Show computer thinking
    computerThinkingElement.classList.add('active');
    
    // Disable choice buttons
    choiceButtons.forEach(btn => {
        btn.disabled = true;
    });
    
    // Computer makes choice after a delay
    setTimeout(() => {
        computerChoose();
    }, 1000);
}

// Attach event listeners
function attachEventListeners() {
    // Choice buttons
    choiceButtons.forEach(button => {
        button.addEventListener('click', () => {
            const choice = button.getAttribute('data-choice');
            playerChoose(choice);
        });
    });
    
    // Control buttons
    playAgainButton.addEventListener('click', playAgain);
    resetScoresButton.addEventListener('click', resetScores);
    autoPlayButton.addEventListener('click', autoPlay);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', (event) => {
        if (event.key === 'r' || event.key === 'R') {
            if (!gameState.gameActive && !gameState.autoPlayActive) {
                playerChoose('rock');
            }
        } else if (event.key === 'p' || event.key === 'P') {
            if (!gameState.gameActive && !gameState.autoPlayActive) {
                playerChoose('paper');
            }
        } else if (event.key === 's' || event.key === 'S') {
            if (!gameState.gameActive && !gameState.autoPlayActive) {
                playerChoose('scissors');
            }
        } else if (event.key === ' ') {
            // Spacebar to play again
            if (gameState.gameActive) {
                playAgain();
            }
        } else if (event.key === 'a' || event.key === 'A') {
            // A for auto-play
            autoPlay();
        } else if (event.key === 'Escape') {
            // Escape to reset scores
            resetScores();
        }
    });
}

// Initialize the game when the DOM is loaded
document.addEventListener('DOMContentLoaded', initGame);