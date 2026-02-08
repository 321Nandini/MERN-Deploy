import { io } from "socket.io-client";

// Prefer explicit `VITE_API_URL` from env, fallback to localhost for dev
// <<<<<<< HEAD
const API_BASE ="http://localhost:5000";
// =======
// const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:5000";
// >>>>>>> 204564aefd5513572796bd475087e23cab345406

// Auto-connect enabled so components can immediately use `socket.on`/`emit`.
export const socket = io(API_BASE, {
  transports: ["websocket"],
});

// Debug connection lifecycle
socket.on("connect", () => {
  console.log("[socket] connected", socket.id, "to", API_BASE);
});

socket.on("disconnect", (reason) => {
  console.log("[socket] disconnected", reason);
});

socket.on("connect_error", (err) => {
  console.error("[socket] connect_error", err.message);
});
