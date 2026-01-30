const express = require("express");
const http = require("http");
const socketIO = require("socket.io");
const si = require("systeminformation");

const app = express();
const server = http.createServer(app);
const io = socketIO(server);

// Carpeta pública
app.use(express.static("public"));

io.on("connection", (socket) => {
  console.log("Cliente conectado");

  setInterval(async () => {
    const cpu = await si.currentLoad();
    const mem = await si.mem();

    socket.emit("datos", {
      cpu: cpu.currentLoad.toFixed(2),
      ram: ((mem.used / mem.total) * 100).toFixed(2),
    });
  }, 1000);
});

server.listen(3000, () => {
  console.log("Servidor activo en http://localhost:3000");
});
