let currentPlayer = "X";
let arr = Array(9).fill(null);

function checkWinner() {
    // Checking row, column and diagonal matching combinations mapped from the board indices
    if (
        (arr[0] !== null && arr[0] === arr[1] && arr[1] === arr[2]) ||
        (arr[3] !== null && arr[3] === arr[4] && arr[4] === arr[5]) ||
        (arr[6] !== null && arr[6] === arr[7] && arr[7] === arr[8]) ||
        (arr[0] !== null && arr[0] === arr[3] && arr[3] === arr[6]) ||
        (arr[1] !== null && arr[1] === arr[4] && arr[4] === arr[7]) ||
        (arr[2] !== null && arr[2] === arr[5] && arr[5] === arr[8]) ||
        (arr[0] !== null && arr[0] === arr[4] && arr[4] === arr[8]) ||
        (arr[2] !== null && arr[2] === arr[4] && arr[4] === arr[6])
    ) {
        document.write(`<h1>Winner is ${currentPlayer} 🎉</h1>`);
        return true;
    }

    // Check if the board is completely full and it's a draw
    if (!arr.some((e) => e === null)) {
        document.write("<h1>It's a Draw! 🤝</h1>");
        return true;
    }
    
    return false;
}

function handleClick(element) {
    const id = Number(element.id);
    
    // Prevent overriding an already filled cell
    if (arr[id] !== null) return;

    arr[id] = currentPlayer;
    element.innerText = currentPlayer;

    // Check winner first, before changing player turns
    if (checkWinner()) return;

    // Toggle player turn shorthand
    currentPlayer = currentPlayer === "X" ? "O" : "X";
}