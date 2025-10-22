import { io } from "socket.io-client";

const socket = io(process.env.NEXT_PUBLIC_API_URL || "https://pcb-avg3g4cvhwbha2aw.spaincentral-01.azurewebsites.net/", {
  transports: ["websocket"],
});

export default socket;
