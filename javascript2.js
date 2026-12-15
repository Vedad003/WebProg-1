// Kanban ploča

const modal = document.getElementById("taskModal");

const taskInput = document.getElementById("taskInput");

const clearModal = document.getElementById("clearModal");


document.getElementById("addTaskBtn").addEventListener("click", () => {

    modal.style.display = "block";

    taskInput.value = "";

    taskInput.focus();

});


document.getElementById("modalAdd").addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") return;

    const task = createTask(text);

    document.querySelector('[data-status="todo"] .taskList').appendChild(task);

    saveTasks();

    modal.style.display = "none";

});


taskInput.addEventListener("keydown", event => {

    if (event.key === "Enter") {

        document.getElementById("modalAdd").click();

    }

});


document.getElementById("modalCancel").addEventListener("click", () => {

    modal.style.display = "none";

});


function createTask(text) {

    const task = document.createElement("div");

    task.classList.add("task");

    task.textContent = text;

    task.draggable = true;


    task.addEventListener("dragstart", () => {

        task.classList.add("dragging");

    });


    task.addEventListener("dragend", () => {

        task.classList.remove("dragging");
        saveTasks();

    });


    return task;

}


document.querySelectorAll(".taskList").forEach(list => {

    list.addEventListener("dragover", event => {

        event.preventDefault();

        const dragging = document.querySelector(".dragging");

        if (dragging) {

            list.appendChild(dragging);

        }

    });

});


document.getElementById("clearBoardBtn").addEventListener("click", () => {

    clearModal.style.display = "block";

});


document.getElementById("clearYes").addEventListener("click", () => {

    document.querySelectorAll(".taskList").forEach(list => {

        list.innerHTML = "";

    });

    localStorage.removeItem("kanbanTasks");
    clearModal.style.display = "none";

});


document.getElementById("clearNo").addEventListener("click", () => {

    clearModal.style.display = "none";

});


window.addEventListener("click", event => {

    if (event.target === clearModal || event.target === modal) {

        event.target.style.display = "none";

    }

});


document.getElementById("saveBoardBtn").addEventListener("click", () => {

    html2canvas(document.getElementById("exportArea"), {
        scale: 2
    }).then(canvas => {

        const link = document.createElement("a");

        link.download = "kanban_board.png";

        link.href = canvas.toDataURL("image/png");

        link.click();

    });

});


document.getElementById("pdfBtn").addEventListener("click", () => {

    html2pdf().set({

        margin: 0.3,

        filename: "kanban_board.pdf",

        image: {
            type: "jpeg",
            quality: 0.98
        },

        html2canvas: {
            scale: 2
        },

        jsPDF: {
            unit: "in",
            format: "a4",
            orientation: "landscape"
        }

    }).from(document.getElementById("exportArea")).save();

});

function saveTasks() {

    const tasks = [];

    document.querySelectorAll(".column").forEach(column => {

        const status = column.dataset.status;

        column.querySelectorAll(".task").forEach(task => {

            tasks.push({
                text: task.textContent,
                status: status
            });

        });

    });

    localStorage.setItem("kanbanTasks", JSON.stringify(tasks));

}

function loadTasks() {

    const tasks = JSON.parse(localStorage.getItem("kanbanTasks")) || [];

    tasks.forEach(item => {

        const task = createTask(item.text);

        const column = document.querySelector(
            `[data-status="${item.status}"] .taskList`
        );

        if (column) {
            column.appendChild(task);
        }

    });

}

loadTasks();