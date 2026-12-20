const STORAGE_KEY = "rami-todo-tasks";
const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const remainingCount = document.getElementById("remaining-count");
const totalCount = document.getElementById("total-count");
const taskFeedback = document.getElementById("task-feedback");
const filterButtons = document.querySelectorAll(".filter-button");
const clearCompletedButton = document.getElementById("clear-completed");

let tasks = loadTasks();
let currentFilter = "all";

// Récupère les tâches sauvegardées. En cas de donnée incorrecte, on repart avec une liste vide.
function loadTasks() {
    try {
        const savedTasks = localStorage.getItem(STORAGE_KEY);
        const parsedTasks = savedTasks ? JSON.parse(savedTasks) : [];
        return Array.isArray(parsedTasks) ? parsedTasks : [];
    } catch (error) {
        return [];
    }
}

function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function updateCounters() {
    const remaining = tasks.filter(function (task) { return !task.completed; }).length;
    remainingCount.textContent = remaining + (remaining > 1 ? " tâches restantes" : " tâche restante");
    totalCount.textContent = tasks.length + (tasks.length > 1 ? " tâches au total" : " tâche au total");
}

function getVisibleTasks() {
    if (currentFilter === "active") {
        return tasks.filter(function (task) { return !task.completed; });
    }
    if (currentFilter === "done") {
        return tasks.filter(function (task) { return task.completed; });
    }
    return tasks;
}

function renderTasks() {
    taskList.textContent = "";
    const visibleTasks = getVisibleTasks();
    emptyState.classList.toggle("hidden", visibleTasks.length > 0);

    visibleTasks.forEach(function (task) {
        const item = document.createElement("li");
        item.className = "task-item";
        item.dataset.taskId = String(task.id);
        if (task.completed) item.classList.add("completed");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-check";
        checkbox.checked = task.completed;
        checkbox.setAttribute("aria-label", "Marquer comme terminée : " + task.text);
        checkbox.addEventListener("change", function () {
            task.completed = checkbox.checked;
            saveTasks();
            renderTasks();
        });

        const text = document.createElement("span");
        text.className = "task-text";
        text.textContent = task.text;

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "small-button";
        editButton.textContent = "Modifier";
        editButton.addEventListener("click", function () {
            startEditing(task.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "small-button delete-button";
        deleteButton.textContent = "Supprimer";
        deleteButton.addEventListener("click", function () {
            tasks = tasks.filter(function (itemToDelete) { return itemToDelete.id !== task.id; });
            saveTasks();
            renderTasks();
        });

        actions.append(editButton, deleteButton);
        item.append(checkbox, text, actions);
        taskList.appendChild(item);
    });

    updateCounters();
}

function startEditing(taskId) {
    const task = tasks.find(function (item) { return item.id === taskId; });
    if (!task) return;

    const item = taskList.querySelector('[data-task-id="' + taskId + '"]');
    if (!item) return;

    const textElement = item.querySelector(".task-text");
    const editInput = document.createElement("input");
    editInput.type = "text";
    editInput.className = "edit-input";
    editInput.maxLength = 120;
    editInput.value = task.text;
    editInput.setAttribute("aria-label", "Modifier la tâche");
    textElement.replaceWith(editInput);
    editInput.focus();
    editInput.select();

    const actions = item.querySelector(".task-actions");
    actions.textContent = "";

    const saveButton = document.createElement("button");
    saveButton.type = "button";
    saveButton.className = "small-button";
    saveButton.textContent = "Enregistrer";

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "small-button";
    cancelButton.textContent = "Annuler";

    function saveEdit() {
        const newText = editInput.value.trim();
        if (newText.length === 0) {
            taskFeedback.textContent = "Une tâche ne peut pas être vide.";
            editInput.focus();
            return;
        }
        task.text = newText;
        saveTasks();
        renderTasks();
    }

    saveButton.addEventListener("click", saveEdit);
    cancelButton.addEventListener("click", renderTasks);
    editInput.addEventListener("keydown", function (event) {
        if (event.key === "Enter") saveEdit();
        if (event.key === "Escape") renderTasks();
    });
    actions.append(saveButton, cancelButton);
}

taskForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const taskText = taskInput.value.trim();
    taskFeedback.textContent = "";

    if (taskText.length === 0) {
        taskFeedback.textContent = "Écris une tâche avant de l'ajouter.";
        taskInput.focus();
        return;
    }

    tasks.push({ id: Date.now() + Math.floor(Math.random() * 1000), text: taskText, completed: false });
    saveTasks();
    taskForm.reset();
    taskInput.focus();
    currentFilter = "all";
    updateFilterButtons();
    renderTasks();
});

function updateFilterButtons() {
    filterButtons.forEach(function (button) {
        const isActive = button.dataset.filter === currentFilter;
        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

filterButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;
        updateFilterButtons();
        renderTasks();
    });
});

clearCompletedButton.addEventListener("click", function () {
    tasks = tasks.filter(function (task) { return !task.completed; });
    saveTasks();
    renderTasks();
});

renderTasks();
