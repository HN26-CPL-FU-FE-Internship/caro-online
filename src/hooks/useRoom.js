import {
    useEffect,
    useState,
} from "react";

import {
    subscribeRoom,
} from "../services/subscribeRoom";

export function useRoom(roomId) {
    const [room, setRoom] =
        useState(null);

    useEffect(() => {
        const unsub =
            subscribeRoom(
                roomId,
                setRoom
            );

        return () => unsub();
    }, [roomId]);

    return room;
}