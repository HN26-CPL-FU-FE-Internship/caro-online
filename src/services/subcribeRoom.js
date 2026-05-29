import {
    doc,
    onSnapshot,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

export function subscribeRoom(
    roomId,
    callback
) {
    return onSnapshot(
        doc(db, "rooms", roomId),
        (snapshot) => {
            if (snapshot.exists()) {
                callback(snapshot.data());
            }
        }
    );
}