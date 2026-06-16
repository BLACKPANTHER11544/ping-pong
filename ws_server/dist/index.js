import WebSocket, { WebSocketServer } from "ws";
const wss = new WebSocketServer({ port: 8080 });
wss.on("connection", function (socket) {
    console.log("user connected");
    socket.on("message", function (e) {
        if (e.toString() === "radom") {
            setInterval(() => {
                socket.send(Math.random());
            }, 200);
        }
        else {
            socket.send("server response " + e.toString());
        }
    });
});
//# sourceMappingURL=index.js.map