
let tasks = [];
let filter = "all";

const form = document.getElementById("form");
const input = document.getElementById("text");
const list = document.getElementById("list");
const count = document.getElementById("count");
const clearBtn = document.getElementById("clear");

// Load tasks from LocalStorage
function load() {
    try {
        const data = JSON.parse(localStorage.getItem("tasks"));
        if (Array.isArray(data)) {
            tasks = data.filter(task =>
                task &&
                typeof task.id === "number" &&
                typeof task.text === "string" &&
                typeof task.done === "boolean"
            );
        }
    } catch (error) {
        tasks = [];
    }
}

// Save tasks to LocalStorage
function save() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function render() {
    list.textContent = "";

    const filteredTasks = tasks.filter(task => {
        if (filter === "active") return !task.done;
        if (filter === "done") return task.done;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.dataset.id = task.id;

        if (task.done) {
            li.className = "done";
        }

        const span = document.createElement("span");
        span.textContent = task.text;

        const doneBtn = document.createElement("button");
        doneBtn.textContent = task.done ? "Undo" : "Done";
        doneBtn.dataset.action = "toggle";

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.dataset.action = "delete";

        li.append(span, doneBtn, deleteBtn);
        list.append(li);
    });

    const remaining = tasks.filter(task => !task.done).length;
    count.textContent = remaining + " tasks left";
}

// Add new task
form.addEventListener("submit", function(event) {
    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: text,
        done: false
    });

    input.value = "";

    save();
    render();
});

// Complete or delete task
list.addEventListener("click", function(event) {
    const action = event.target.dataset.action;

    if (!action) return;

    const li = event.target.closest("li");
    if (!li) return;

    const id = Number(li.dataset.id);

    if (action === "delete") {
        tasks = tasks.filter(task => task.id !== id);
    }

    if (action === "toggle") {
        tasks.forEach(task => {
            if (task.id === id) {
                task.done = !task.done;
            }
        });
    }

    save();
    render();
});

// Filter tasks
document.querySelector(".filters").addEventListener("click", function(event) {
    const selectedFilter = event.target.dataset.filter;

    if (selectedFilter) {
        filter = selectedFilter;
        render();
    }
});

// Clear completed tasks
clearBtn.addEventListener("click", function() {
    tasks = tasks.filter(task => !task.done);
    save();
    render();
});

// Start application
load();
render();
