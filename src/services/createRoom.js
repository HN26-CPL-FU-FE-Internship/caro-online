import {
    doc,
    setDoc,
    serverTimestamp,
} from "firebase/firestore";

import { db } from "../firebase/firebase";

import { generateRoomId }
    from "../utils/generateRoomId";

export async function createRoom(uid) {
    const roomId = generateRoomId();

    await setDoc(
        doc(db, "rooms", roomId),
        {
            moves: {},

            currentPlayer: "X",

            winner: null,

            players: {
                X: uid,
                O: null,
            },

            createdAt: serverTimestamp(),
        }
    );

    return roomId;
}