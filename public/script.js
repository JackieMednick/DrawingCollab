const socket = io();

const introView = document.getElementById("introView");
const writeView = document.getElementById("writeView");
const postPublishView = document.getElementById("postPublishView");
const boardView = document.getElementById("boardView");

const startBtn = document.getElementById("startBtn");
const continueBtn = document.getElementById("continueBtn");

const fullNote = document.getElementById("fullNote");
const noteText = document.getElementById("noteText");
const publishBtn = document.getElementById("publishNote");
const board = document.getElementById("board");

let selectedColor = "green.png";


startBtn.addEventListener("click", () => {
  introView.classList.add("hidden");
  writeView.classList.remove("hidden");
  fullNote.style.backgroundImage = `url(images/${selectedColor})`;
});

continueBtn.addEventListener("click", () => {
  postPublishView.classList.add("hidden");
  boardView.classList.remove("hidden");
});

publishBtn.addEventListener("click", () => {
  if (!noteText.value.trim()) return;

  const note = {
    id: Date.now().toString(),
    text: noteText.value,
    color: selectedColor,
    x: Math.random() * 400 + 50,
    y: Math.random() * 200 + 50
  };

  socket.emit("add-note", note);
  addNoteToBoard(note);

  noteText.value = "";

  writeView.classList.add("hidden");
  postPublishView.classList.remove("hidden");
});


function addNoteToBoard(note) {
  const div = document.createElement("div");
  div.className = "board-note";
  div.style.left = note.x + "px";
  div.style.top = note.y + "px";
  div.style.backgroundImage = `url(images/${note.color})`;

  const p = document.createElement("p");
  p.textContent = note.text;

  div.appendChild(p);
  board.appendChild(div);
}


socket.on("add-note", addNoteToBoard);
