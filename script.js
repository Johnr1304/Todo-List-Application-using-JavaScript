let todos = [];
let currentFilter = "all";

function addTask() {
    const taskInput = document.getElementById("taskInput");
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Task cannot be empty!");
        return;
    }

    todos.push({
        id: Date.now(),
        task: taskText,
        completed: false
    });

    taskInput.value = "";
    displayTasks();
}

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    } else if (currentFilter === "pending") {
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");

        li.innerHTML = `
            <span class="${todo.completed ? 'completed' : ''}">
                ${todo.task}
            </span>

            <div class="actions">
                <button onclick="toggleTask(${todo.id})">
                    ${todo.completed ? "Mark Pending" : "Mark Complete"}
                </button>

                <button onclick="editTask(${todo.id})">
                    Edit
                </button>

                <button onclick="deleteTask(${todo.id})">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

function toggleTask(id) {
    todos = todos.map(todo => {
        if (todo.id === id) {
            return {
                ...todo,
                completed: !todo.completed
            };
        }
        return todo;
    });

    displayTasks();
}

function editTask(id) {
    const todo = todos.find(task => task.id === id);

    const updatedTask = prompt("Edit Task:", todo.task);

    if (updatedTask === null) return;

    if (updatedTask.trim() === "") {
        alert("Task cannot be empty!");
        return;
    }

    todo.task = updatedTask.trim();
    displayTasks();
}

function deleteTask(id) {
    todos = todos.filter(todo => todo.id !== id);
    displayTasks();
}

function filterTasks(status) {
    currentFilter = status;
    displayTasks();
}