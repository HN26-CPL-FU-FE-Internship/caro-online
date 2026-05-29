import { useEffect, useState } from "react";
import { useParams, useSearchParams } from "react-router-dom";

import Board from "../components/Board";

import { listenRoom } from "../services/listenRoom";
import { makeMove } from "../services/makeMove";

export default function Game() {
    const { roomId } = useParams();

    const [searchParams] = useSearchParams();

    const player = searchParams.get("player");

    const [board, setBoard] = useState([]);
    const [currentPlayer, setCurrentPlayer] = useState("X");
    const [winner, setWinner] = useState(null);

    useEffect(() => {
        const unsubscribe = listenRoom(roomId, (data) => {
            setBoard(data.board);
            setCurrentPlayer(data.currentPlayer);
            setWinner(data.winner);
        });

        return () => unsubscribe();
    }, [roomId]);

    async function handleClick(row, col) {
        if (winner) return;

        await makeMove(roomId, row, col, player);
    }

    if (board.length === 0) {
        return <div>Loading...</div>;
    }

    return (
        <div className="p-4">
            <h1 className="text-2xl mb-2">
                Room: {roomId}
            </h1>

            <h2 className="mb-2">
                Bạn là: {player}
            </h2>

            <h2 className="mb-2">
                Turn: {currentPlayer}
            </h2>

            {winner && (
                <h2 className="text-xl mb-4">
                    Winner: {winner}
                </h2>
            )}

            <Board
                board={board}
                onCellClick={handleClick}
            />
        </div>
    );
}