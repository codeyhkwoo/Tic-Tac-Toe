let board = ["", "", "", "", "", "", "", "", ""];
let human = "X";
let bot = "O";
let isGameActive = true;

const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');

// Winning combinations
const winConditions = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // Cols
    [0, 4, 8], [2, 4, 6]             // Diagonals
];

cells.forEach(cell => cell.addEventListener('click', handleCellClick));

function handleCellClick(e) {
    const index = e.target.getAttribute('data-index');

    if (board[index] !== "" || !isGameActive) return;

    makeMove(index, human);
    
    if (isGameActive) {
        statusText.innerText = "Bot soch raha hai...";
        setTimeout(botMove, 500); // Bot 0.5 sec baad move karega
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].innerText = player;
    checkResult();
}

function botMove() {
    if (!isGameActive) return;

    // Simple Logic: Khali jagah dhoondo
    let emptyCells = board.map((val, idx) => val === "" ? idx : null).filter(val => val !== null);
    
    if (emptyCells.length > 0) {
        let randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        makeMove(randomIndex, bot);
        if (isGameActive) statusText.innerText = "Apki bari (X)";
    }
}

function checkResult() {
    let roundWon = false;
    for (let condition of winConditions) {
        let [a, b, c] = condition;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWon = true;
            break;
        }
    }
    if (roundWon) {
        statusText.innerText = `Game Over! Jeet gaya: ${board.includes(human) ? 'Human' : 'Bot'}`;
        isGameActive = false;
        return;
    }
    if (!board.includes("")) {
        statusText.innerText = "Draw ho gaya!";
        isGameActive = false;
    }
}
function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    isGameActive = true;
    cells.forEach(cell => cell.innerText = "");
    statusText.innerText = "Human ki bari (X)";
}