import {
    doc,
    getDoc,
    updateDoc,
} from "firebase/firestore";

import { db, auth, authReady } from "../firebase/firebase";

export async function joinRoom(
    roomId,
    uid
) {
    await authReady;
    const roomRef = doc(
        db,
        "rooms",
        roomId
    );
    const userUid = uid ?? auth.currentUser?.uid;

    if (!userUid) {
        throw new Error("Không tìm thấy người dùng Firebase để join room.");
    }

    const snap = await getDoc(roomRef);

    if (!snap.exists()) {
        throw new Error(
            "Room không tồn tại"
        );
    }

    const data = snap.data();

    if (data.players.O) {
        throw new Error(
            "Room đã đầy"
        );
    }

    await updateDoc(roomRef, {
        "players.O": userUid,
    });
}