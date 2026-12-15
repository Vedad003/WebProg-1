// Vision Board

const board = document.getElementById("board");

const addNoteBtn = document.getElementById("addNoteBtn");
const addImageBtn = document.getElementById("addImageBtn");
const addQuoteBtn = document.getElementById("addQuoteBtn");

const saveBtn = document.getElementById("saveBtn");
const clearBtn = document.getElementById("clearBtn");
const pdfBtn = document.getElementById("pdfBtn");


const colors = [
    "color1",
    "color2",
    "color3",
    "color4",
    "color5",
    "color6"
];

const sampleImages = [
    "slike/slika1.png",
    "slike/slika2.png",
    "slike/slika3.png",
    "slike/slika4.png"
];


const sampleQuotes = [

    "“Svaka dovoljno napredna tehnologija jednaka je magiji.” – Arthur C. Clarke",

    "“Tehnologija je riječ koja opisuje nešto što još ne funkcionira.” – Douglas Adams",

    "“Ne osnivate zajednice. Zajednice već postoje. Pitanje je kako im možete pomoći da budu bolje.” – Mark Zuckerberg"

];


function makeDraggable(el) {

    let offsetX;
    let offsetY;

    const delBtn = document.createElement("button");

    delBtn.textContent = "📌";

    delBtn.className = "delete-btn";

    delBtn.contentEditable = "false";

    el.appendChild(delBtn);


    delBtn.addEventListener("click", (e) => {

        e.stopPropagation();

        el.remove();


    });


    el.addEventListener("mousedown", dragStart);


    function dragStart(e) {

        if (e.target === delBtn || e.target.isContentEditable) {
            return;
        }

        offsetX = e.clientX - el.offsetLeft;

        offsetY = e.clientY - el.offsetTop;

        document.addEventListener("mousemove", drag);

        document.addEventListener("mouseup", dragEnd);

    }


    function drag(e) {

        e.preventDefault();

        const bounds = board.getBoundingClientRect();

        const left = Math.max(
            0,
            Math.min(
                e.clientX - bounds.left - offsetX + el.offsetLeft,
                board.clientWidth - el.offsetWidth
            )
        );

        const top = Math.max(
            0,
            Math.min(
                e.clientY - bounds.top - offsetY + el.offsetTop,
                board.clientHeight - el.offsetHeight
            )
        );

        el.style.left = left + "px";

        el.style.top = top + "px";

    }


    function dragEnd() {

        document.removeEventListener("mousemove", drag);

        document.removeEventListener("mouseup", dragEnd);

    }

}


function addItem(element) {

    makeDraggable(element);

    board.appendChild(element);


}


addNoteBtn.addEventListener("click", () => {

    const note = document.createElement("div");

    note.className = "note " + colors[Math.floor(Math.random() * colors.length)];

    note.contentEditable = "true";

    note.style.left = Math.random() * Math.max(1, board.clientWidth - 180) + "px";

    note.style.top = Math.random() * Math.max(1, board.clientHeight - 130) + "px";

    note.textContent = "Napiši nešto...";

    addItem(note);

});


addImageBtn.addEventListener("click", () => {

    const div = document.createElement("div");

    div.className = "pinned-img";

    div.style.left = Math.random() * Math.max(1, board.clientWidth - 180) + "px";

    div.style.top = Math.random() * Math.max(1, board.clientHeight - 150) + "px";


    const img = document.createElement("img");

    img.src = sampleImages[Math.floor(Math.random() * sampleImages.length)];

    img.alt = "Slika za Vision Board";

    div.appendChild(img);

    addItem(div);

});


addQuoteBtn.addEventListener("click", () => {

    const quote = document.createElement("div");

    quote.className = "quote";

    quote.textContent = sampleQuotes[Math.floor(Math.random() * sampleQuotes.length)];

    quote.style.left = Math.random() * Math.max(1, board.clientWidth - 200) + "px";

    quote.style.top = Math.random() * Math.max(1, board.clientHeight - 130) + "px";

    quote.contentEditable = "true";

    addItem(quote);

});


function saveBoard() {

    const items = [];

    board.querySelectorAll(":scope > div").forEach(el => {

        const clone = el.cloneNode(true);

        const deleteButton = clone.querySelector(".delete-btn");

        if (deleteButton) {
            deleteButton.remove();
        }

        const data = {

            type: el.classList.contains("note")
                ? "note"
                : el.classList.contains("quote")
                    ? "quote"
                    : "image",

            className: el.className,

            html: clone.innerHTML,

            left: el.style.left,

            top: el.style.top

        };

        items.push(data);

    });

    localStorage.setItem("visionBoardItems", JSON.stringify(items));

}


function loadBoard() {

    const data = localStorage.getItem("visionBoardItems");

    if (!data) return;

    try {

        const items = JSON.parse(data);

        items.forEach(item => {

            const div = document.createElement("div");

            div.className = item.className;

            div.style.left = item.left;

            div.style.top = item.top;

            div.innerHTML = item.html;

            if (item.type !== "image") {
                div.contentEditable = "true";
            }

            makeDraggable(div);

            board.appendChild(div);

        });

    } catch {

        localStorage.removeItem("visionBoardItems");

    }

}


saveBtn.addEventListener("click", () => {

    saveBoard();

    alert("Vision Board je sačuvan u ovom pregledniku.");

});


pdfBtn.addEventListener("click", () => {

    html2pdf().set({

        margin: 0.3,

        filename: "vision_board.pdf",

        image: {
            type: "jpeg",
            quality: 0.98
        },

        html2canvas: {
            scale: 2,
            useCORS: true
        },

        jsPDF: {
            unit: "in",
            format: "a4",
            orientation: "landscape"
        }

    }).from(board).save();

});


clearBtn.addEventListener("click", () => {

    if (confirm("Želite li očistiti cijelu ploču?")) {

        board.innerHTML = "";

        localStorage.removeItem("visionBoardItems");

    }

});


loadBoard();