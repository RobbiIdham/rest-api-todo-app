//conection to server
const API_URL = "http://localhost:3000/api/todo";

const todoList = document.getElementById("todolist");
const newTodoInput = document.getElementById("newTodoInput");
const addTodoBtn = document.getElementById("addTodoNew");

// fungsi ntuk menampilkan todos
async function fetchTodos() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`error status ${response.status}`);
    }
    const todos = await response.json();
    renderTodos(todos);
  } catch (error) {
    console.error("error fatching todos", error);
    todoList.innerHTML =
      '<li class="list-group-item text-denger>Error Loading Data</li>';
  }
}

function renderTodos(todos) {
  todoList.innerHTML = "";
  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = `list-group-item d-flex justify-content-between align-items-center ${
      todo.completed ? "list-group-item-success" : ""
    }`;
    li.dataset.id = todo.id;

    const todoText = document.createElement("span");
    todoText.className = "flex-grow-1 me-2";
    if (todo.completed) {
      todoText.style.textDecoration = "line-through";
      todoText.style.color = "#6c757d";
    }

    todoText.textContent = todo.deskripsi;
    todoText.addEventListener("click", () => toggleTodoStatus(todo.id));

    const actionDiv = document.createElement("div");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "btn btn-danger btn-sm";
    deleteButton.addEventListener("click", () => deleteTodo(todo.id));

    actionDiv.appendChild(deleteButton);
    li.appendChild(todoText);
    li.appendChild(actionDiv);
    todoList.appendChild(li);
  });
}

async function toggleTodoStatus(id) {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
    });
    if (!response.ok) {
      throw new Error(`eror status ${response.status}`);
    }
    const todoUpdate = await response.json();
    console.log("toggle todo : ", todoUpdate);
    fetchTodos();
  } catch (error) {
    console.log("errr toggling todo status", error);
  }
}
async function addTodo() {
  const deskripsi = newTodoInput.value.trim();
  if (!deskripsi) {
    alert("todo tidak boleh kosong!");
    return;
  }
  let data = { deskripsi: deskripsi };
  try {
    console.log(JSON.stringify({ data }));
    const response = await fetch(`${API_URL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      throw new Error(`eror status ${response.status}`);
    }
    const newTodo = await response.json();
    console.log("todo baru telah ditambahkan :", newTodo);
    newTodo.value = "";
    fetchTodos();
  } catch (error) {
    console.error("error adding todo status", error);
  }
}

async function deleteTodo(id) {
  if (!confirm("apakah anda yakin ingin menghapus todo?")) {
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    if (!response.oke) {
      if (response.status == 204) {
        console.log(`todo id ${id} berhasil dihapus`);
      } else {
        throw new Error("gagal menghapus");
      }
    }
    fetchTodos();
  } catch (error) {
    console.error("error delete todo", error);
  }
}

addTodoBtn.addEventListener("click", addTodo);
document.addEventListener("DOMContentLoaded", fetchTodos);
