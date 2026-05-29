import { doc, getDoc, updateDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

export async function joinRoom(roomId) {
    const roomRef = doc(db, "rooms", roomId);

    const snap = await getDoc(roomRef);

    if (!snap.exists()) {
        throw new Error("Room không tồn tại");
    }

    const data = snap.data();

    if (data.playerO) {
        throw new Error("Room đã đủ người");
    }

    await updateDoc(roomRef, {
        playerO: true,
    });
}