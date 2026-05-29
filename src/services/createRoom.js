import {
    doc,
    setDoc,
    serverTimestamp,
} from "firebase/firestore";

import { db, authReady } from "../firebase/firebase";

import { generateRoomId }
    from "../utils/generateRoomId";

export async function createRoom() {
    await authReady;
    const roomId = generateRoomId();
    console.log("createRoom generated roomId:", roomId);
    console.log("createRoom db instance:", db);

    const roomRef = doc(db, "rooms", roomId);
    console.log("createRoom roomRef:", roomRef);
    console.log("createRoom about to call setDoc", {
        roomId,
        roomRef,
        payload: {
            moves: {},
            currentPlayer: "X",
            winner: null,
            players: {
                X: true,
                O: false,
            },
            createdAt: serverTimestamp(),
        },
    });

    try {
        await Promise.race([
            setDoc(roomRef, {
                moves: {},
                currentPlayer: "X",
                winner: null,

                players: {
                    X: true,
                    O: false,
                },

                createdAt: serverTimestamp(),
            }),
            new Promise((_, reject) =>
                setTimeout(
                    () => reject(new Error("createRoom setDoc timed out after 10s")),
                    10000
                )
            ),
        ]);
        console.log("createRoom setDoc success for", roomId);
    } catch (err) {
        console.error("createRoom failed:", err);
        throw err;
    }

    return roomId;
}