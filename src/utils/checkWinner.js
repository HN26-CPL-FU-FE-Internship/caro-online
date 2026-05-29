export function checkWinner(
    board,
    row,
    col,
    player
) {
    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1],
    ];

    for (const [dx, dy] of directions) {
        let count = 1;

        for (let i = 1; i < 5; i++) {
            const nx = row + dx * i;
            const ny = col + dy * i;

            if (
                board[nx]?.[ny] === player
            ) {
                count++;
            } else {
                break;
            }
        }

        for (let i = 1; i < 5; i++) {
            const nx = row - dx * i;
            const ny = col - dy * i;

            if (
                board[nx]?.[ny] === player
            ) {
                count++;
            } else {
                break;
            }
        }

        if (count >= 5) {
            return true;
        }
    }

    return false;
}