import {
    doc,
    getDoc,
    updateDoc,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

export async function joinRoom(
    roomId,
    uid
) {
    const roomRef = doc(
        db,
        "rooms",
        roomId
    );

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
        "players.O": uid,
    });
}