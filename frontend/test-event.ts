import { io } from "socket.io-client";

const socket = io("http://127.0.0.1:8080");

socket.on("connect", () => {
  console.log("Connected:", socket.id);

  socket.emit("fire-visual", {
    sku: "coffee",
    amount: 250,
    displayName: "MochiLover",
    message: "A warm drink for the cafe! ☕",
  });

  setTimeout(() => {
    socket.emit("fire-visual", {
      sku: "yarn",
      amount: 100,
      displayName: "CatFanatic",
      message: "Playtime with some yarn! 🧶",
    });
  }, 4500);

  setTimeout(() => {
    socket.disconnect();
    process.exit(0);
  }, 5500);
});