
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

    const span = document.createElement("span");
    span.textContent = task.text;

    if (task.completed) {
      span.classList.add("completed");
    }

    span.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      displayTasks();
    };

    const button = document.createElement("button");
    button.textContent = "Delete";

    button.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      displayTasks();
    };

    li.append(span, button);
    list.appendChild(li);
  });

  const completed = tasks.filter(
    task => task.completed
  ).length;

  document.getElementById("counter").textContent =
    `Tasks completed: ${completed}/${tasks.length}`;
}

displayTasks();
