document.addEventListener("DOMContentLoaded", () => {

    const input = document.getElementById("textInput");
    const board = document.getElementById("board");

    let readyText = null;

    input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
            e.preventDefault();
            if (!input.value) return;

            readyText = input.value;
            input.value = "";
        }
    });

    board.addEventListener("click", (e) => {
        if (!readyText) return;

        const note = document.createElement("div");
        note.className = "note";
        note.textContent = readyText;

        board.appendChild(note);

        const noteRect = note.getBoundingClientRect();

        let x = e.offsetX;
        let y = e.offsetY;

        if (x + noteRect.width > board.clientWidth)
            x = board.clientWidth - noteRect.width;
        if (y + noteRect.height > board.clientHeight)
            y = board.clientHeight - noteRect.height;
        if (x < 0) x = 0;
        if (y < 0) y = 0;

        note.style.left = x + "px";
        note.style.top = y + "px";

        readyText = null;
    });

});
