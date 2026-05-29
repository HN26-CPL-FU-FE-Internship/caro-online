import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createRoom } from "../services/createRoom";
import { joinRoom } from "../services/joinRoom";

export default function Home() {
    const navigate = useNavigate();

    const [roomCode, setRoomCode] = useState("");

    async function handleCreate() {
        try {
            const roomId = await createRoom();

            navigate(`/game/${roomId}?player=X`);
        } catch (err) {
            console.error(err);
            alert(err.message || "Không thể tạo room. Vui lòng kiểm tra cấu hình Firebase.");
        }
    }

    async function handleJoin() {
        try {
            await joinRoom(roomCode);

            navigate(`/game/${roomCode}?player=O`);
        } catch (err) {
            alert(err.message);
        }
    }

    return (
        <div className="p-5">
            <h1 className="text-3xl mb-4">Caro Online</h1>

            <button
                onClick={handleCreate}
                className="border px-4 py-2 mr-4"
            >
                Create Room
            </button>

            <div className="mt-4">
                <input
                    value={roomCode}
                    onChange={(e) => setRoomCode(e.target.value)}
                    placeholder="Nhập mã phòng"
                    className="border px-2 py-1"
                />

                <button
                    onClick={handleJoin}
                    className="border px-4 py-1 ml-2"
                >
                    Join
                </button>
            </div>
        </div>
    );
}