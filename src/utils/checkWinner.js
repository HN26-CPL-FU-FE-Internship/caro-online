// const WIN_COUNT = 5;

// function countDirection(
//     board,
//     row,
//     col,
//     dx,
//     dy,
//     player
// ) {
//     let count = 0;

//     let r = row + dx;
//     let c = col + dy;

//     while (
//         r >= 0 &&
//         r < board.length &&
//         c >= 0 &&
//         c < board.length &&
//         board[r][c] === player
//     ) {
//         count++;
//         r += dx;
//         c += dy;
//     }

//     return count;
// }

// export default function checkWinner(
//     board,
//     row,
//     col,
//     player
// ) {
//     const directions = [
//         [0, 1], // ngang
//         [1, 0], // dọc
//         [1, 1], // chéo \
//         [1, -1], // chéo /
//     ];

//     for (let [dx, dy] of directions) {
//         const total =
//             1 +
//             countDirection(
//                 board,
//                 row,
//                 col,
//                 dx,
//                 dy,
//                 player
//             ) +
//             countDirection(
//                 board,
//                 row,
//                 col,
//                 -dx,
//                 -dy,
//                 player
//             );

//         if (total >= WIN_COUNT) {
//             return true;
//         }
//     }

//     return false;
// }
export function checkWinner(board, row, col, player) {
    const directions = [
        [0, 1],
        [1, 0],
        [1, 1],
        [1, -1],
    ];

    for (let [dx, dy] of directions) {
        let count = 1;

        for (let i = 1; i < 5; i++) {
            const nx = row + dx * i;
            const ny = col + dy * i;

            if (board[nx]?.[ny] === player) {
                count++;
            } else {
                break;
            }
        }

        for (let i = 1; i < 5; i++) {
            const nx = row - dx * i;
            const ny = col - dy * i;

            if (board[nx]?.[ny] === player) {
                count++;
            } else {
                break;
            }
        }

        if (count >= 5) return true;
    }

    return false;
}