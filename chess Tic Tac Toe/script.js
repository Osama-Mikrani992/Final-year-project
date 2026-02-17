const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["", "", "", "", "", "", "", "", ""];
let gameActive = true;

const HUMAN = "👑";
const AI = "♞";

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", playerMove);
});

function playerMove() {
    const index = this.getAttribute("data-index");

    if (board[index] !== "" || !gameActive) return;

    makeMove(index, HUMAN);

    if (gameActive) {
        setTimeout(aiMove, 500);
    }
}

function makeMove(index, player) {
    board[index] = player;
    cells[index].textContent = player;

    if (checkWinner(board, player)) {
        statusText.textContent = player === HUMAN ? "You Win! 🎉" : "Machine Wins! 🤖";
        highlightWinner(player);
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
    }
}

function aiMove() {
    let bestScore = -Infinity;
    let move;

    for (let i = 0; i < 9; i++) {
        if (board[i] === "") {
            board[i] = AI;
            let score = minimax(board, 0, false);
            board[i] = "";
            if (score > bestScore) {
                bestScore = score;
                move = i;
            }
        }
    }

    makeMove(move, AI);
}

function minimax(board, depth, isMaximizing) {
    if (checkWinner(board, AI)) return 10 - depth;
    if (checkWinner(board, HUMAN)) return depth - 10;
    if (!board.includes("")) return 0;

    if (isMaximizing) {
        let bestScore = -Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                board[i] = AI;
                let score = minimax(board, depth + 1, false);
                board[i] = "";
                bestScore = Math.max(score, bestScore);
            }
        }
        return bestScore;
    } else {
        let bestScore = Infinity;
        for (let i = 0; i < 9; i++) {
            if (board[i] === "") {
                board[i] = HUMAN;
                let score = minimax(board, depth + 1, true);
                board[i] = "";
                bestScore = Math.min(score, bestScore);
            }
        }
        return bestScore;
    }
}

function checkWinner(board, player) {
    return winPatterns.some(pattern => {
        return pattern.every(index => board[index] === player);
    });
}

function highlightWinner(player) {
    winPatterns.forEach(pattern => {
        if (pattern.every(index => board[index] === player)) {
            pattern.forEach(index => {
                cells[index].classList.add("winning");
            });
        }
    });
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;
    statusText.textContent = "Your Turn 👑";

    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("winning");
    });
}
