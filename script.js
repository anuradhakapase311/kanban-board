// 1. Tasks Array

let tasks = [
    { id: 1, title: "Complete HTML", priority: "high", status: "todo" },
    { id: 2, title: "Learn CSS", priority: "medium", status: "todo" },
    { id: 3, title: "Practice Coding", priority: "low", status: "todo" },
    { id: 4, title: "Build Portfolio", priority: "high", status: "doing" },
    { id: 5, title: "Learn JavaScript", priority: "medium", status: "doing" },
    { id: 6, title: "Create Project Folder", priority: "low", status: "done" }
];


// 2. Render Function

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

    tasks.forEach(function(task) {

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

        // Action buttons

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


// 3. Add Task Functionality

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

    render();

    taskInput.value = "";
});


// 4. Move and Delete Task Functionality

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

    // Move Left

    if (button.classList.contains("move-left")) {

        const currentIndex = statusOrder.indexOf(task.status);

        if (currentIndex > 0) {
            task.status = statusOrder[currentIndex - 1];
        }

    }

    // Move Right

    else if (button.classList.contains("move-right")) {

        const currentIndex = statusOrder.indexOf(task.status);

        if (currentIndex < statusOrder.length - 1) {
            task.status = statusOrder[currentIndex + 1];
        }

    }

    // Delete Task

    else if (button.classList.contains("delete-task")) {

        const confirmDelete = confirm(
            "Are you sure you want to delete this task?"
        );

        if (!confirmDelete) return;

        tasks = tasks.filter(function(item) {
            return item.id !== taskId;
        });

    }

    render();

});


// 5. Display Board

render();