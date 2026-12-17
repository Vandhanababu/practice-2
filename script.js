
// TASK MANAGEMENT
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function displayTasks() {
    const taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        const span = document.createElement("span");
        span.textContent = task.text;
        span.style.textDecoration =
            task.completed ? "line-through" : "none";

        const completeBtn = document.createElement("button");
        completeBtn.textContent = task.completed ? "Undo" : "Done";

        completeBtn.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
        };

        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";

        deleteBtn.onclick = () => {
            tasks.splice(index, 1);
            saveTasks();
        };

        li.append(span, completeBtn, deleteBtn);
        taskList.appendChild(li);
    });

    updateProgress();
}

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: task,
        completed: false
    });

    input.value = "";
    saveTasks();
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
    displayTasks();
}

function updateProgress() {
    const completed = tasks.filter(task => task.completed).length;
    const percentage = tasks.length === 0
        ? 0
        : Math.round((completed / tasks.length) * 100);

    document.getElementById("progress").textContent =
        percentage + "%";
}

// FOCUS TIMER
let timeLeft = 25 * 60;
let timerInterval = null;

function updateTimer() {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    document.getElementById("timer").textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0");
}

function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(() => {
        if (timeLeft > 0) {
            timeLeft--;
            updateTimer();
        } else {
            clearInterval(timerInterval);
            timerInterval = null;
            alert("Great job! Focus session completed 🎉");
        }
    }, 1000);
}

function resetTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
    timeLeft = 25 * 60;
    updateTimer();
}

// NOTES
const notesInput = document.getElementById("notes");

notesInput.value = localStorage.getItem("studyNotes") || "";

function saveNotes() {
    localStorage.setItem("studyNotes", notesInput.value);
    alert("Your notes have been saved! 📝");
}

// DARK MODE
const themeBtn = document.getElementById("themeBtn");

if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.onclick = () => {
    document.body.classList.toggle("dark");

    const isDark = document.body.classList.contains("dark");

    localStorage.setItem("darkMode", isDark);
    themeBtn.textContent = isDark ? "☀️" : "🌙";
};

// INITIAL DISPLAY
displayTasks();
updateTimer();
