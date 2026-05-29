import {
    doc,
    runTransaction,
} from "firebase/firestore";

import { db, authReady } from "../firebase/firebase";

import {
    createBoard,
    applyMoves,
} from "../utils/board";

import { checkWinner }
    from "../utils/checkWinner";

export async function makeMove({
    roomId,
    row,
    col,
    player,
}) {
    await authReady;
    const roomRef = doc(
        db,
        "rooms",
        roomId
    );

    await runTransaction(
        db,
        async (transaction) => {
            const snap =
                await transaction.get(
                    roomRef
                );

            if (!snap.exists()) {
                throw new Error(
                    "Room not found"
                );
            }

            const data = snap.data();

            if (data.winner) {
                return;
            }

            if (
                data.currentPlayer !==
                player
            ) {
                return;
            }

            const key = `${row}_${col}`;

            if (data.moves[key]) {
                return;
            }

            const newMoves = {
                ...data.moves,
                [key]: player,
            };

            const board =
                applyMoves(
                    createBoard(),
                    newMoves
                );

            const winner =
                checkWinner(
                    board,
                    row,
                    col,
                    player
                )
                    ? player
                    : null;

            transaction.update(
                roomRef,
                {
                    moves: newMoves,

                    currentPlayer:
                        player === "X"
                            ? "O"
                            : "X",

                    winner,
                }
            );
        }
    );
}