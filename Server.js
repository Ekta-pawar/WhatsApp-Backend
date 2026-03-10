import { createServer } from "node:http";
import { Server } from "socket.io";
import express from "express";

const app = express();
const server = createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const ROOM = "group-chat";

app.get("/", (req, res) => {
  res.send("<h1>Hello world</h1>");
});

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("joinRoom", (userName) => {
    console.log(`${userName} is joining the group.`);

    socket.join(ROOM);

    console.log(`User ${socket.id} joined the group`);

    // notify others
    socket.to(ROOM).emit("roomNotice", userName);
  });

  socket.on("chatMessage", (msg) => {
    io.to(ROOM).emit("chatMessage", msg);
  });

});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});