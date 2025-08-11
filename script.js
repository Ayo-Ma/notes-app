// let listContainer = document.querySelector(".list");
// let input = document.querySelector("#Notes-input");
// let SaveNotesBtn = document.querySelector(".input-control-btn");
// let Notes = [];

// window.addEventListener("DOMContentLoaded", () => {
//   let storedNotes = localStorage.getItem("Notes");
//   if (storedNotes) {
//     Notes = JSON.parse(storedNotes);
//     showNotes();
//   }
// });
// SaveNotesBtn.addEventListener("click", PerformNoteOperation);
// input.addEventListener("keydown", (e) => {
//   if (e.key === "Enter") PerformNoteOperation();
// });

// function PerformNoteOperation() {
//   if (input.value.trim() == "") {
//     alert("Note Cannot be empty, start by typing something");
//     return;
//   }
  
   

//   saveInput(input.value);

//   showNotes();

//   input.value = "";
// }

// let saveInput = (note) => {
//   Notes.push(note);
//   saveToLocalStorage();
// };

// let saveToLocalStorage = () => {
//   localStorage.setItem("Notes", JSON.stringify(Notes));
// };

// let showNotes = () => {
//   listContainer.innerHTML = "";

//   Notes.forEach((item, itemIndex) => {
//     let li = document.createElement("li");
//     let div = document.createElement("div");
//     div.className = "action-container";
  

//     let editBtn = document.createElement("span");
//     let deleteBtn = document.createElement("span");

//     editBtn.className = "edit-btn";
//     deleteBtn.className = "delete-btn";
//     editBtn.innerHTML = "&#9998;";
//     deleteBtn.innerHTML = "&#x1F5D1;";
//     editBtn.style.backgroundColor = "#5fcaff";
//     editBtn.style.color = "#fff";
//     deleteBtn.style.backgroundColor = "#ff5f5fff";
//     deleteBtn.style.color = "#fff";

//     div.append(editBtn, deleteBtn);
//     li.textContent = item;

//     deleteBtn.addEventListener("click", () => {
//       Notes.splice(itemIndex, 1);
//       saveToLocalStorage();
//       showNotes();
//     });
//     editBtn.addEventListener("click", () => {
//       let newNotes = prompt("Enter new Notes", Notes[itemIndex]);
//       if (!newNotes) return;
//       Notes[itemIndex] = newNotes;
//       saveToLocalStorage();
//       showNotes();
//     });
//     li.append(div);
//     listContainer.append(li);
//   });
// };
