const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filter = document.getElementById("filter");
const taskCount = document.getElementById("taskCount");
const progressFill = document.getElementById("progressFill");
const progressText = document.getElementById("progressText");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        return;
    }

    const task = {
        text: taskText,
        completed: false,
        date: new Date().toLocaleDateString()
    };

    tasks.push(task);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    taskInput.value = "";

    displayTasks();
}

addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

function displayTasks() {
    taskList.innerHTML = "";

    const selectedFilter = filter.value;

    let filteredTasks = tasks;

    if (selectedFilter === "completed") {
        filteredTasks = tasks.filter(function(task) {
            return task.completed === true;
        });
    }

    if (selectedFilter === "pending") {
        filteredTasks = tasks.filter(function(task) {
            return task.completed === false;
        });
    }

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `
            <li class="empty-message">
                No tasks to show.
            </li>
        `;
    }

    filteredTasks.forEach(function(task) {

        const realIndex = tasks.indexOf(task);

        const li = document.createElement("li");

        li.innerHTML = `
            <div class="task-info">
                <span>${task.text}</span>
                <small>Added: ${task.date || "Today"}</small>
            </div>

            <div class="task-actions">

                <button onclick="completeTask(${realIndex})">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button onclick="editTask(${realIndex})">
                    <i class="bx bx-edit"></i>
                </button>

                <button onclick="deleteTask(${realIndex})">
                    <i class="bx bx-trash"></i>
                </button>

            </div>
        `;

        if (task.completed) {
            li.classList.add("completed");
        }

        taskList.appendChild(li);
    });

    const totalTasks = tasks.length;

    const completedTasks = tasks.filter(function(task) {
        return task.completed === true;
    }).length;

    const pendingTasks = tasks.filter(function(task) {
        return task.completed === false;
    }).length;
    
    let progress = 0;

if (totalTasks > 0) {
    progress = Math.round((completedTasks / totalTasks) * 100);
}

progressFill.style.width = progress + "%";
progressText.textContent = progress + "%";

    taskCount.textContent =
        `${totalTasks} tasks | ${completedTasks} completed | ${pendingTasks} pending`;
}

function completeTask(index) {

    tasks[index].completed = !tasks[index].completed;

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

function deleteTask(index) {

    tasks.splice(index, 1);

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

// Edit a task
function editTask(index) {

    const newTask = prompt(
        "Edit your task:",
        tasks[index].text
    );

    if (newTask === null || newTask.trim() === "") {
        return;
    }

    tasks[index].text = newTask.trim();

    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();
}

// Change filter
filter.addEventListener("change", function() {
    displayTasks();
});

displayTasks();