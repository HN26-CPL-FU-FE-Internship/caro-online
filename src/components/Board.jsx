import Cell from "./Cell";

export default function Board({
    board,
    onCellClick,
}) {
    return (
        <div
            className="board"
            style={{
                gridTemplateColumns: `repeat(${board.length}, 30px)`,
            }}
        >
            {board.map((row, rowIndex) =>
                row.map((cell, colIndex) => (
                    <Cell
                        key={`${rowIndex}-${colIndex}`}
                        value={cell}
                        onClick={() =>
                            onCellClick(rowIndex, colIndex)
                        }
                    />
                ))
            )}
        </div>
    );
}