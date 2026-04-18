import { useEffect, useMemo } from "react";
import { io } from "socket.io-client";

export function useSocket() {
  const socket = useMemo(
    () => io("http://localhost:3001", { transports: ["websocket"] }),
    []
  );

  useEffect(() => {
    return () => socket.disconnect();
  }, [socket]);

  return socket;
}