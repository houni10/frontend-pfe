import { io } from "socket.io-client";

const socket = io(process.env.NEXT_PUBLIC_API_URL || "https://backend-pfe-6xux.onrender.com", {
  transports: ["websocket"],
});

export default socket;
