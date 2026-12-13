const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const emptyState = document.getElementById("empty-state");
let tasks = [];

function renderTasks() {
  todoList.innerHTML = "";
  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.className = `todo-item${task.done ? " done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.text} as ${task.done ? "not completed" : "completed"}`);
    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      renderTasks();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.className = "delete-task";
    remove.type = "button";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Delete ${task.text}`);
    remove.addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    item.append(checkbox, text, remove);
    todoList.appendChild(item);
  });

  const total = tasks.length;
  const done = tasks.filter(task => task.done).length;
  document.getElementById("total-count").textContent = total;
  document.getElementById("done-count").textContent = done;
  document.getElementById("left-count").textContent = total - done;
  document.getElementById("meter-fill").style.width = total ? `${done / total * 100}%` : "0%";
  document.getElementById("task-summary").textContent = total
    ? `${done} of ${total} tasks completed`
    : "A fresh start begins here.";
  emptyState.hidden = total > 0;
}

todoForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = todoInput.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  todoInput.value = "";
  renderTasks();
  todoInput.focus();
});

document.getElementById("contact-form").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const message = form.elements.message.value.trim();
  const feedback = document.getElementById("form-feedback");
  const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !email || !message) {
    feedback.textContent = "Please fill in all fields.";
    feedback.style.color = "#ffc2c8";
    return;
  }
  if (!validEmail) {
    feedback.textContent = "Please enter a valid email address.";
    feedback.style.color = "#ffc2c8";
    form.elements.email.focus();
    return;
  }
  feedback.textContent = "Thanks! Your message has been validated.";
  feedback.style.color = "#b7f1d0";
  form.reset();
});

renderTasks();
