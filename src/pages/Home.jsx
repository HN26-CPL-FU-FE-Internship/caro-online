import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createRoom } from "../services/createRoom";
import { joinRoom } from "../services/joinRoom";

export default function Home() {
    const navigate = useNavigate();

    const [roomCode, setRoomCode] = useState("");

    async function handleCreate() {
        console.log("Home.handleCreate called");

        try {
            const roomId = await createRoom();
            console.log("Home.handleCreate got roomId:", roomId);

            if (!roomId) {
                console.error("Home.handleCreate no roomId returned");
                throw new Error("Không nhận được roomId từ Firebase.");
            }

            const target = `/game/${roomId}?player=X`;
            console.log("Home.handleCreate navigating to", target);
            navigate(target);
        } catch (err) {
            console.error("Home.handleCreate error:", err);
            alert(err.message || "Không thể tạo room. Vui lòng kiểm tra cấu hình Firebase.");
        }
    }

    async function handleJoin() {
        console.log("Home.handleJoin called with roomCode:", roomCode);

        try {
            await joinRoom(roomCode);
            console.log("Home.handleJoin joinRoom succeeded for", roomCode);

            const target = `/game/${roomCode}?player=O`;
            console.log("Home.handleJoin navigating to", target);
            navigate(target);
        } catch (err) {
            console.error("Home.handleJoin error:", err);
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