import {
    useEffect,
    useState,
} from "react";

import {
    subscribeRoom,
} from "../services/subcribeRoom";

export function useRoom(roomId) {
    const [room, setRoom] =
        useState(null);

    useEffect(() => {
        let unsub;
        let mounted = true;

        subscribeRoom(
            roomId,
            (data) => {
                if (mounted) {
                    setRoom(data);
                }
            }
        ).then((unsubscribe) => {
            unsub = unsubscribe;
        });

        return () => {
            mounted = false;
            if (typeof unsub === "function") {
                unsub();
            }
        };
    }, [roomId]);

    return room;
}