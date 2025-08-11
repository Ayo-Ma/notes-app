let listContainer = document.querySelector(".list");
let input = document.querySelector("#Notes-input");
let SaveNotesBtn = document.querySelector(".input-control-btn");
let Notes = [];

window.addEventListener("DOMContentLoaded", () => {
  let storedNotes = localStorage.getItem("Notes");
  if (storedNotes) {
    Notes = JSON.parse(storedNotes);
    showNotes();
  }
});

SaveNotesBtn.addEventListener("click", PerformNoteOperation);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") PerformNoteOperation();
});

function PerformNoteOperation() {
  if (input.value.trim() == "") {
    alert("Note cannot be empty, start by typing something");
    return;
  }

  saveInput(input.value);
  showNotes();
  input.value = "";
}

let saveInput = (noteText) => {
  let now = new Date();
  let timeString = now.toLocaleString(); // format: "MM/DD/YYYY, HH:MM:SS"

  Notes.push({
    text: noteText,
    time: timeString,
  });

  saveToLocalStorage();
};

let saveToLocalStorage = () => {
  localStorage.setItem("Notes", JSON.stringify(Notes));
};

let showNotes = () => {
  listContainer.innerHTML = "";

  Notes.forEach((noteObj, itemIndex) => {
    let li = document.createElement("li");

    // Note content + time
    let noteContent = document.createElement("div");
    noteContent.className = "note-content";
    noteContent.innerHTML = `<strong>${noteObj.text}</strong> <br> <small>${noteObj.time}</small>`;

    let div = document.createElement("div");
    div.className = "action-container";

    let editBtn = document.createElement("span");
    let deleteBtn = document.createElement("span");

    editBtn.className = "edit-btn";
    deleteBtn.className = "delete-btn";
    editBtn.innerHTML = "&#9998;";
    deleteBtn.innerHTML = "&#x1F5D1;";
    editBtn.style.backgroundColor = "#5fcaff";
    editBtn.style.color = "#fff";
    deleteBtn.style.backgroundColor = "#ff3535ff";
    deleteBtn.style.color = "#fff";

    div.append(editBtn, deleteBtn);

    deleteBtn.addEventListener("click", () => {
        
      Notes.splice(itemIndex, 1);
      saveToLocalStorage();
      showNotes();
    });

    editBtn.addEventListener("click", () => {
      let newNotes = prompt("Enter new Note", noteObj.text);
      if (!newNotes) return;
      Notes[itemIndex].text = newNotes;
      Notes[itemIndex].time = new Date().toLocaleString(); // update time on edit
      saveToLocalStorage();
      showNotes();
    });

    li.append(noteContent, div);
    listContainer.append(li);
  });
};
