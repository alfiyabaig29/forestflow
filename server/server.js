import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://localhost:5173",
    methods: ["GET", "POST"]
  }
});

let users = [];
let editorContent = "";

io.on("connection", (socket) => {
  socket.on("join_room", ({ name }) => {
    users.push({ id: socket.id, name });
    io.emit("users_update", users);
    socket.emit("content_sync", editorContent);
  });

  socket.on("editor_change", (value) => {
    editorContent = value;
    socket.broadcast.emit("editor_update", value);
  });

  socket.on("theme_change", (themeKey) => {
    socket.broadcast.emit("theme_update", themeKey);
  });

  socket.on("disconnect", () => {
    users = users.filter((u) => u.id !== socket.id);
    io.emit("users_update", users);
  });
});

server.listen(3001, () => {
  console.log("Server running on port 3001");
});