const express = require("express");
const fs = require("fs");
const app = express();
const http = require("http").createServer(app);
const io = require("socket.io")(http);

app.use(express.static("public"));

const FILE = "data.txt";
let sharedText = "";

// โหลดข้อความจากไฟล์ตอนเปิด server
if (fs.existsSync(FILE)) {
    sharedText = fs.readFileSync(FILE, "utf8");
}

io.on("connection", (socket) => {
    socket.emit("update", sharedText);

    socket.on("typing", (text) => {
        sharedText = text;
        fs.writeFileSync(FILE, text);   // บันทึกถาวร
        socket.broadcast.emit("update", text);
    });
});

http.listen(3000, () => {
    console.log("Server running");
});
