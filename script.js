
const cells = document.querySelectorAll(".cell");
const turnText = document.getElementById("turn");

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Cell click event
cells.forEach((cell, index) => {
    cell.addEventListener("click", () => {

        if (board[index] !== "" || !gameActive) {
            return;
        }

        board[index] = currentPlayer;
        cell.textContent = currentPlayer;

        if (checkWinner()) {
            turnText.textContent = currentPlayer + " Wins!";
            gameActive = false;
            return;
        }

        if (!board.includes("")) {
            turnText.textContent = "Draw!";
            gameActive = false;
            return;
        }

        currentPlayer = currentPlayer === "X" ? "O" : "X";
        turnText.textContent = "Turn: " + currentPlayer;
    });
});

// Check winner
function checkWinner() {
    return winningPatterns.some(pattern => {
        return pattern.every(index => board[index] === currentPlayer);
    });
}

// Restart game
function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(cell => {
        cell.textContent = "";
    });

    turnText.textContent = "Turn: X";
}
