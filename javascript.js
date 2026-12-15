
// Whiteboard

const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");

const colorPicker = document.getElementById("colorPicker");
const brushSize = document.getElementById("brushSize");

const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const eraserBtn = document.getElementById("eraserBtn");
const pdfBtn = document.getElementById("pdfBtn");

let drawing = false;

let currentColor = colorPicker.value;

let isErasing = false;

function loadWhiteboard() {

    const savedDrawing = localStorage.getItem("whiteboardDrawing");
    const savedColor = localStorage.getItem("whiteboardColor");
    const savedBrushSize = localStorage.getItem("whiteboardBrushSize");
    const savedEraser = localStorage.getItem("whiteboardEraser");

    if (savedDrawing) {

        const image = new Image();

        image.onload = function () {

            ctx.drawImage(image, 0, 0);

        };

        image.src = savedDrawing;

    }

    if (savedColor) {

        colorPicker.value = savedColor;

        currentColor = savedColor;

    }

    if (savedBrushSize) {

        brushSize.value = savedBrushSize;

    }

    if (savedEraser !== null) {

        isErasing = savedEraser === "true";

        eraserBtn.textContent = isErasing ? "Piši" : "Briši";

    }

}

function saveWhiteboard() {

    localStorage.setItem(
        "whiteboardDrawing",
        canvas.toDataURL("image/png")
    );

    localStorage.setItem("whiteboardColor", currentColor);

    localStorage.setItem("whiteboardBrushSize", brushSize.value);

    localStorage.setItem("whiteboardEraser", isErasing);

}

function getPosition(e) {

    const rect = canvas.getBoundingClientRect();

    const point = e.touches ? e.touches[0] : e;

    return {

        x: (point.clientX - rect.left) * (canvas.width / rect.width),

        y: (point.clientY - rect.top) * (canvas.height / rect.height)

    };

}

function startDraw(e) {

    drawing = true;

    const pos = getPosition(e);

    ctx.beginPath();

    ctx.moveTo(pos.x, pos.y);

}

function endDraw() {

    if (drawing) {

        drawing = false;

        ctx.beginPath();

        saveWhiteboard();

    }

}

function draw(e) {

    if (!drawing) return;

    if (e.cancelable) {

        e.preventDefault();

    }

    const pos = getPosition(e);

    ctx.lineWidth = Number(brushSize.value);

    ctx.lineCap = "round";

    ctx.lineJoin = "round";

    ctx.globalCompositeOperation = isErasing ? "destination-out" : "source-over";

    ctx.strokeStyle = currentColor;

    ctx.lineTo(pos.x, pos.y);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(pos.x, pos.y);

}

canvas.addEventListener("mousedown", startDraw);

canvas.addEventListener("mouseup", endDraw);

canvas.addEventListener("mouseleave", endDraw);

canvas.addEventListener("mousemove", draw);

canvas.addEventListener("touchstart", startDraw, { passive: false });

canvas.addEventListener("touchmove", draw, { passive: false });

canvas.addEventListener("touchend", endDraw);

canvas.addEventListener("touchcancel", endDraw);

colorPicker.addEventListener("input", () => {

    currentColor = colorPicker.value;

    isErasing = false;

    eraserBtn.textContent = "Briši";

    saveWhiteboard();

});

brushSize.addEventListener("input", () => {

    saveWhiteboard();

});

eraserBtn.addEventListener("click", () => {

    isErasing = !isErasing;

    eraserBtn.textContent = isErasing ? "Piši" : "Briši";

    saveWhiteboard();

});

clearBtn.addEventListener("click", () => {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    saveWhiteboard();

});

saveBtn.addEventListener("click", () => {

    const link = document.createElement("a");

    link.href = canvas.toDataURL("image/png");

    link.download = "moj_crtez.png";

    link.click();

});

pdfBtn.addEventListener("click", () => {

    html2pdf().set({

        margin: 0.3,

        filename: "whiteboard.pdf",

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

loadWhiteboard();
