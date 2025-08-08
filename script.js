const input = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");
const alertMsg = document.querySelector("#alertMsg");

let editingItem = null; // track the item being edited

function createTodoItem(value) {
  const item = document.createElement("div");
  item.className = "todo-item";

  const text = document.createElement("p");
  text.textContent = value;

  const actions = document.createElement("div");
  actions.className = "todo-actions";

  const editIcon = document.createElement("i");
  editIcon.className = "fas fa-edit";

  const trashIcon = document.createElement("i");
  trashIcon.className = "fas fa-trash";

  actions.appendChild(editIcon);
  actions.appendChild(trashIcon);
  item.appendChild(text);
  item.appendChild(actions);
  todoList.appendChild(item);

  // Strike-through toggle
  text.addEventListener("click", () => {
    text.classList.toggle("checked");
    showAlert("Task marked as done");
  });

  // Delete
  trashIcon.addEventListener("click", () => {
    item.remove();
    showAlert("Task deleted");
  });

  // Edit
  editIcon.addEventListener("click", () => {
    input.value = text.textContent;
    addBtn.textContent = "Save";
    editingItem = text;
  });
}

addBtn.addEventListener("click", () => {
  const value = input.value.trim();
  if (!value) return;

  if (editingItem) {
    editingItem.textContent = value;
    showAlert("Task edited");
    editingItem = null;
    addBtn.textContent = "Add";
  } else {
    createTodoItem(value);
    showAlert("Task added successfully!");
  }

  input.value = "";
});

function showAlert(message) {
  alertMsg.textContent = message;
  alertMsg.classList.add("fade-msg");
  setTimeout(() => {
    alertMsg.textContent = "";
    alertMsg.classList.remove("fade-msg");
  }, 3000);
}
