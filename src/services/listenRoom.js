import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebase";

export function listenRoom(roomId, callback) {
    return onSnapshot(doc(db, "rooms", roomId), (snapshot) => {
        if (snapshot.exists()) {
            callback(snapshot.data());
        }
    });
}