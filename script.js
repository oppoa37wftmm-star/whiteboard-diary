const socket = io();

const diary = document.getElementById("diary");
const board = document.getElementById("board");

diary.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        e.preventDefault();

        const text = diary.value.trim();
        if (text === "") return;

        const x = Math.random() * 500;
        const y = Math.random() * 350;

        addNote(text, x, y);
        socket.emit("newNote", { text, x, y });

        diary.value = "";
    }
});

socket.on("newNote", (data) => {
    addNote(data.text, data.x, data.y);
});

function addNote(text, x, y) {
    const div = document.createElement("div");
    div.className = "note";
    div.textContent = text;
    div.style.left = x + "px";
    div.style.top = y + "px";
    board.appendChild(div);
}
