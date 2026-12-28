

let tasks = JSON.parse(
  localStorage.getItem("tasks") || "[]"
);

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  const input = document.getElementById("taskInput");
  const value = input.value.trim();

  if (value === "") {
    alert("Please enter a task!");
    return;
  }

  tasks.push({
    text: value,
    completed: false
  });

  input.value = "";
  saveTasks();
  displayTasks();
}

function displayTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    const li = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.onchange = () => {
      tasks[index].completed = checkbox.checked;
      saveTasks();
      displayTasks();
    };

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
      span.classList.add("completed");
    }

    // Edit button
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.style.marginRight = "5px";

    editButton.onclick = () => {
      const newText = prompt("Edit your task:", task.text);

      if (newText === null) return;

      if (newText.trim() === "") {
        alert("Task cannot be empty!");
        return;
      }

      tasks[index].text = newText.trim();
      saveTasks();
      displayTasks();
    };

    // Delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      displayTasks();
    };

    li.append(checkbox, span, editButton, deleteButton);
    list.appendChild(li);
  });

  const completed = tasks.filter(
    task => task.completed
  ).length;

  document.getElementById("counter").textContent =
    `Tasks completed: ${completed}/${tasks.length}`;
}

displayTasks();

