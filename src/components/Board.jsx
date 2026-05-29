import Cell from "./Cell";

import {
    createBoard,
    applyMoves,
} from "../utils/board";

export default function Board({
    moves,
    onMove,
}) {
    const board = applyMoves(
        createBoard(),
        moves
    );

    return (
        <div>
            {board.map(
                (row, rowIndex) => (
                    <div
                        key={rowIndex}
                        className="flex"
                    >
                        {row.map(
                            (
                                cell,
                                colIndex
                            ) => (
                                <Cell
                                    key={colIndex}
                                    value={cell}
                                    onClick={() =>
                                        onMove(
                                            rowIndex,
                                            colIndex
                                        )
                                    }
                                />
                            )
                        )}
                    </div>
                )
            )}
        </div>
    );
}