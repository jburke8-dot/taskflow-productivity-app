const form = document.querySelector("#task-form");
const titleInput = document.querySelector("#task-title");
const priorityInput = document.querySelector("#task-priority");
const dateInput = document.querySelector("#task-date");
const taskList = document.querySelector("#task-list");
const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function getFilteredTasks() {
  if (currentFilter === "active") {
    return tasks.filter((task) => !task.completed);
  }

  if (currentFilter === "completed") {
    return tasks.filter((task) => task.completed);
  }

  return tasks;
}

function renderTasks() {
  taskList.innerHTML = "";

  const visibleTasks = getFilteredTasks();

  if (visibleTasks.length === 0) {
    taskList.innerHTML = "<li>No tasks to show.</li>";
    return;
  }

  visibleTasks.forEach((task) => {
    const item = document.createElement("li");
    item.className = "task-item";

    item.innerHTML = `
      <input type="checkbox" ${task.completed ? "checked" : ""} data-action="toggle" data-id="${task.id}" />
      <span class="task-title ${task.completed ? "completed" : ""}">${task.title}</span>
      <span class="badge">${task.priority}${task.dueDate ? " • " + task.dueDate : ""}</span>
      <button class="delete-btn" data-action="delete" data-id="${task.id}">Delete</button>
    `;

    taskList.appendChild(item);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const task = {
    id: crypto.randomUUID(),
    title: titleInput.value.trim(),
    priority: priorityInput.value,
    dueDate: dateInput.value,
    completed: false,
  };

  tasks.push(task);
  saveTasks();
  renderTasks();

  form.reset();
  priorityInput.value = "Medium";
});

taskList.addEventListener("click", (event) => {
  const action = event.target.dataset.action;
  const id = event.target.dataset.id;

  if (!action || !id) {
    return;
  }

  if (action === "toggle") {
    tasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: !task.completed } : task
    );
  }

  if (action === "delete") {
    tasks = tasks.filter((task) => task.id !== id);
  }

  saveTasks();
  renderTasks();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

renderTasks();
