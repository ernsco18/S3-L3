const myTask = document.getElementById("myTask");
const taskButton = document.getElementById("task-button");
const taskDiv = document.getElementById("task-container");
const newLi = document.createElement("li");
newLi.classList.add("list-item");
console.dir(myTask);
taskButton.addEventListener("click", generateTask);

function generateTask() {
  const newLi = document.createElement("li");
  newLi.classList.add("list-item");
  newLi.innnerText = myTask.value;
  const ul = document.createElement("ul");
  const confirmButton = document.createElement("button");
  confirmButton.innerText = "✔️";
  confirmButton.classList.add("Done-button");
  const deleteButton = document.createElement("button");
  deleteButton.innerText = "🤞";
  confirmButton.classList.add("Delete-button");
  newLi.appendChild(confirmButton);
  newLi.appendChild(deleteButton);
  confirmButton.addEventListener("click", checkTask);
  confirmButton.addEventListener("click", deleteTask);

  if (myTask.value != "") {
    if (taskDiv.querySelector("ul") === null) {
      ul.id = "task-list";
      ul.appendChild(newLi);
      taskDiv.appendChild(ul);
    } else {
      const taskList = document.getElementById("task-list");
      taskList.appendChild(newLi);
    }
    myTask.value = "";
  } else {
    window.alert("Inserisci qualcosa");
  }
}
