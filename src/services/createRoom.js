import { doc, setDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import { generateRoomId } from "../utils/generateRoomId";

export async function createRoom() {
    const roomId = generateRoomId();

    const board = Array(30)
        .fill(null)
        .map(() => Array(30).fill(""));

    await setDoc(doc(db, "rooms", roomId), {
        board,
        currentPlayer: "X",
        winner: null,
        playerX: true,
        playerO: false,
        createdAt: Date.now(),
    });

    return roomId;
}