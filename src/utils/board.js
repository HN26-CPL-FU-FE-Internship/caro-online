export function createBoard(size = 30) {
    return Array(size)
        .fill(null)
        .map(() =>
            Array(size).fill("")
        );
}

export function applyMoves(board, moves) {
    if (!moves) return board;

    Object.entries(moves).forEach(
        ([key, value]) => {
            const [row, col] = key
                .split("_")
                .map(Number);

            board[row][col] = value;
        }
    );

    return board;
}