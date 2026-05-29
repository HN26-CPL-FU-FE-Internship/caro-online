import { useSearchParams, useParams } from "react-router-dom";

import Board from "../components/Board";

import { useRoom } from "../hooks/useRoom";

import { makeMove } from "../services/makeMove";

export default function Game() {
    const { roomId } = useParams();

    const [searchParams] = useSearchParams();

    const player = searchParams.get("player");

    const room = useRoom(roomId);

    if (!room) {
        return (
            <div className="p-4">
                Loading...
            </div>
        );
    }

    const {
        moves,
        currentPlayer,
        winner,
        players,
    } = room;

    async function handleMove(
        row,
        col
    ) {
        if (winner) return;

        await makeMove({
            roomId,
            row,
            col,
            player,
        });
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

            <h2 className="mb-4">
                Player X:{" "}
                {players?.X
                    ? "Connected"
                    : "Waiting"}
            </h2>

            <h2 className="mb-4">
                Player O:{" "}
                {players?.O
                    ? "Connected"
                    : "Waiting"}
            </h2>

            {winner && (
                <h2 className="text-xl mb-4">
                    Winner: {winner}
                </h2>
            )}

            <Board
                moves={moves}
                onMove={handleMove}
            />
        </div>
    );
}