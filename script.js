// 1. Load Tasks from localStorage

let tasks = [];

try {
    const savedTasks = localStorage.getItem("kanbanTasks");

    tasks = savedTasks ? JSON.parse(savedTasks) : [];

    if (!Array.isArray(tasks)) {
        tasks = [];
    }

} catch (error) {
    tasks = [];
}


// 2. Save Tasks Function

function saveTasks() {
    localStorage.setItem("kanbanTasks", JSON.stringify(tasks));
}


// 3. Render Function

function render() {

    const todoList = document.querySelector("#todo .task-list");
    const doingList = document.querySelector("#doing .task-list");
    const doneList = document.querySelector("#done .task-list");

    todoList.innerHTML = "";
    doingList.innerHTML = "";
    doneList.innerHTML = "";

    let todoCount = 0;
    let doingCount = 0;
    let doneCount = 0;

    const searchText = document
        .getElementById("searchInput")
        .value.toLowerCase().trim();

    tasks.forEach(function(task) {

        // Search Filter
        if (!task.title.toLowerCase().includes(searchText)) {
            return;
        }

        const card = document.createElement("div");
        card.className = "task-card";

        const title = document.createElement("h3");
        title.className = "task-title";
        title.textContent = task.title;

        const priority = document.createElement("span");
        priority.className = "priority-" + task.priority;
        priority.textContent = task.priority;

        card.appendChild(title);
        card.appendChild(priority);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const leftButton = document.createElement("button");
        leftButton.textContent = "←";
        leftButton.className = "move-left";
        leftButton.dataset.id = task.id;
        leftButton.title = "Move Left";

        const rightButton = document.createElement("button");
        rightButton.textContent = "→";
        rightButton.className = "move-right";
        rightButton.dataset.id = task.id;
        rightButton.title = "Move Right";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "×";
        deleteButton.className = "delete-task";
        deleteButton.dataset.id = task.id;
        deleteButton.title = "Delete Task";

        actions.appendChild(leftButton);
        actions.appendChild(rightButton);
        actions.appendChild(deleteButton);

        card.appendChild(actions);

        if (task.status === "todo") {
            todoList.appendChild(card);
            todoCount++;
        }

        else if (task.status === "doing") {
            doingList.appendChild(card);
            doingCount++;
        }

        else if (task.status === "done") {
            doneList.appendChild(card);
            doneCount++;
        }

    });

    document.getElementById("todoCount").textContent = todoCount;
    document.getElementById("doingCount").textContent = doingCount;
    document.getElementById("doneCount").textContent = doneCount;
}


// 4. Add Task Functionality

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        alert("Please enter a task name!");
        return;
    }

    const newTask = {
        id: Date.now(),
        title: title,
        priority: priorityInput.value,
        status: "todo"
    };

    tasks.push(newTask);

    saveTasks();
    render();

    taskInput.value = "";
});


// 5. Move and Delete Functionality

const board = document.getElementById("board");

const statusOrder = ["todo", "doing", "done"];

board.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button || !board.contains(button)) {
        return;
    }

    const taskId = Number(button.dataset.id);

    const task = tasks.find(function(item) {
        return item.id === taskId;
    });

    if (!task) return;

    if (button.classList.contains("move-left")) {

        const currentIndex = statusOrder.indexOf(task.status);

        if (currentIndex > 0) {
            task.status = statusOrder[currentIndex - 1];
        }

    }

    else if (button.classList.contains("move-right")) {

        const currentIndex = statusOrder.indexOf(task.status);

        if (currentIndex < statusOrder.length - 1) {
            task.status = statusOrder[currentIndex + 1];
        }

    }

    else if (button.classList.contains("delete-task")) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        tasks = tasks.filter(function(item) {
            return item.id !== taskId;
        });

    }

    saveTasks();
    render();

});


// 6. Import Sample Tasks from API

const importButton = document.getElementById("importButton");
const message = document.getElementById("message");

importButton.addEventListener("click", async function() {

    importButton.disabled = true;
    importButton.textContent = "Importing...";
    message.textContent = "";

    try {

       const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos?_limit=5",
       {
        signal: AbortSignal.timeout(10000)
       }
      );

        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        const data = await response.json();

        const importedTasks = data.map(function(item) {

            return {
                id: Date.now() + item.id,
                title: item.title,
                priority: "medium",
                status: item.completed ? "done" : "todo"
            };

        });

        tasks.push(...importedTasks);

        saveTasks();
        render();

        message.textContent = "5 sample tasks imported successfully!";

    }

    catch (error) {

        message.textContent =
            "Unable to import tasks. Please check your internet connection.";

    }

    finally {

        importButton.disabled = false;
        importButton.textContent = "Import Sample Tasks";

    }

});


// 7. Search Functionality

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function() {
    render();
});


// 8. Display Board

render();