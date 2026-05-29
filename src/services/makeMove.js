import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { checkWinner } from "../utils/checkWinner";

export async function makeMove(roomId, row, col, player) {
    const roomRef = doc(db, "rooms", roomId);

    const snap = await getDoc(roomRef);

    if (!snap.exists()) return;

    const data = snap.data();

    if (data.winner) return;

    if (data.currentPlayer !== player) return;

    if (data.board[row][col] !== "") return;

    const newBoard = data.board.map((r) => [...r]);

    newBoard[row][col] = player;

    const winner = checkWinner(newBoard, row, col, player)
        ? player
        : null;

    await updateDoc(roomRef, {
        board: newBoard,
        currentPlayer: player === "X" ? "O" : "X",
        winner,
    });
}