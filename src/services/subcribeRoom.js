import {
    doc,
    onSnapshot,
} from "firebase/firestore";

import { db, authReady } from "../firebase/firebase";

export async function subscribeRoom(
    roomId,
    callback
) {
    await authReady;

    return onSnapshot(
        doc(db, "rooms", roomId),
        (snapshot) => {
            if (snapshot.exists()) {
                callback(snapshot.data());
            }
        }
    );
}