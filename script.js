// Get the HTML elements that JavaScript needs to update.
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartButton = document.getElementById("restart-button");

// Each array position represents one square on the board.
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

// All possible winning combinations.
const winningCombinations = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Handle player moves.
function handleCellClick(event) {
    const clickedCell = event.target;
    const index = Number(clickedCell.dataset.index);

    // Prevent selecting an occupied cell or playing after game ends.
    if (!gameActive || board[index] !== "") {
        return;
    }

    board[index] = currentPlayer;
    clickedCell.textContent = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());
    clickedCell.disabled = true;

    if (checkWinner()) {
        statusText.textContent = `Player ${currentPlayer} wins!`;
        gameActive = false;
        return;
    }

    if (checkDraw()) {
        statusText.textContent = "It's a draw!";
        gameActive = false;
        return;
    }

    switchPlayer();
}

// Check whether a player has won.
function checkWinner() {
    for (let i = 0; i < winningCombinations.length; i++) {
        const combination = winningCombinations[i];

        const a = combination[0];
        const b = combination[1];
        const c = combination[2];

        if (
            board[a] !== "" &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");

            return true;
        }
    }

    return false;
}

// Check whether the game is a draw.
function checkDraw() {
    return board.every(function (cell) {
        return cell !== "";
    });
}

// Switch between X and O.
function switchPlayer() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";

    statusText.textContent = `Player ${currentPlayer}'s turn`;
}

// Restart the game.
function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    statusText.textContent = "Player X's turn";

    cells.forEach(function (cell) {
        cell.textContent = "";
        cell.disabled = false;
        cell.classList.remove("x", "o", "winner");
    });
}

// Add click events to all game cells.
cells.forEach(function (cell) {
    cell.addEventListener("click", handleCellClick);
});

// Restart button event.
restartButton.addEventListener("click", restartGame);