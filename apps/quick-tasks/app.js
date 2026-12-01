const STORAGE_KEY = "quick_tasks_v1";

const statusEl = document.querySelector("#net-status");
const counterEl = document.querySelector("#task-counter");
const formEl = document.querySelector("#task-form");
const inputEl = document.querySelector("#task-input");
const listEl = document.querySelector("#task-list");
const emptyEl = document.querySelector("#empty-state");

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTasks(tasks) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error("Failed to save tasks:", err);
  }
}

let tasks = loadTasks();

function updateNetStatus() {
  statusEl.textContent = navigator.onLine ? "Online" : "Offline";
}

function render() {
  listEl.innerHTML = "";
  emptyEl.style.display = tasks.length === 0 ? "block" : "none";

  const activeCount = tasks.filter((t) => !t.done).length;
  counterEl.textContent = `Активных: ${activeCount} из ${tasks.length}`;

  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = `task-item${task.done ? " task-item--done" : ""}`;

    const label = document.createElement("label");
    label.className = "task-item__label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(task.done);
    checkbox.addEventListener("change", () => {
      tasks = tasks.map((t) => (t.id === task.id ? { ...t, done: checkbox.checked } : t));
      saveTasks(tasks);
      render();
    });

    const span = document.createElement("span");
    span.className = "task-item__text";
    span.textContent = task.text;

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "task-item__del";
    delBtn.setAttribute("aria-label", "Удалить задачу");
    delBtn.textContent = "✕";
    delBtn.addEventListener("click", () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      saveTasks(tasks);
      render();
    });

    label.append(checkbox, span);
    li.append(label, delBtn);
    listEl.append(li);
  }
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  const text = inputEl.value.trim();
  if (!text) return;

  tasks.unshift({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    text,
    done: false,
    createdAt: new Date().toISOString()
  });

  saveTasks(tasks);
  inputEl.value = "";
  render();
});

window.addEventListener("online", updateNetStatus);
window.addEventListener("offline", updateNetStatus);
updateNetStatus();
render();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((err) => {
      console.error("SW registration failed:", err);
    });
  });
}
