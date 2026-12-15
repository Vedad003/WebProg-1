
const aquarium = document.getElementById("aquarium");
const water = document.getElementById("water");
const sand = document.getElementById("sand");

const fishType = document.getElementById("fishType");
const decorType = document.getElementById("decorType");
const waterColor = document.getElementById("waterColor");

let selectedElement = null;

const STORAGE_KEY = "mojAkvarijum";

function saveAquarium() {

    const items = [];

    aquarium.querySelectorAll(".aquarium-item").forEach(item => {

        items.push({
            symbol: item.textContent,
            className: item.classList.contains("fish") ? "fish" : "decoration",
            left: item.style.left,
            top: item.style.top
        });

    });

    const aquariumData = {
        waterColor: waterColor.value,
        items: items
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(aquariumData));

}

function loadAquarium() {

    const savedData = localStorage.getItem(STORAGE_KEY);

    if (!savedData) return;

    try {

        const aquariumData = JSON.parse(savedData);

        // Vraćanje boje vode
        if (aquariumData.waterColor) {

            waterColor.value = aquariumData.waterColor;
            water.style.backgroundColor = aquariumData.waterColor;

        }

        if (Array.isArray(aquariumData.items)) {

            aquariumData.items.forEach(item => {

                addAquariumItem(
                    item.symbol,
                    item.className,
                    item.left,
                    item.top
                );

            });

        }

    } catch (error) {

        console.error("Greška prilikom učitavanja akvarijuma:", error);

    }

}

function addAquariumItem(symbol, className, left = null, top = null) {

    const item = document.createElement("div");

    item.className = `aquarium-item ${className}`;

    item.textContent = symbol;

    item.draggable = true;

    item.style.left = left || (5 + Math.random() * 80) + "%";
    item.style.top = top || (8 + Math.random() * 65) + "%";

    item.title = "Prevucite za premještanje; Delete za brisanje";

    item.addEventListener("click", event => {

        event.stopPropagation();

        if (selectedElement) {
            selectedElement.classList.remove("selected");
        }

        selectedElement = item;

        item.classList.add("selected");

    });

    item.addEventListener("dragstart", event => {

        selectedElement = item;

        item.classList.add("selected");

        event.dataTransfer.setData("text/plain", "aquarium-item");

        event.dataTransfer.effectAllowed = "move";

    });

    aquarium.appendChild(item);

}

document.getElementById("addFish").addEventListener("click", () => {

    addAquariumItem(fishType.value, "fish");

    saveAquarium();

});

document.getElementById("addDecor").addEventListener("click", () => {

    addAquariumItem(decorType.value, "decoration");

    saveAquarium();

});

aquarium.addEventListener("dragover", event => {

    event.preventDefault();

});

aquarium.addEventListener("drop", event => {

    event.preventDefault();

    if (!selectedElement) return;

    const rect = aquarium.getBoundingClientRect();

    const x = Math.max(
        0,
        Math.min(
            event.clientX - rect.left - selectedElement.offsetWidth / 2,
            rect.width - selectedElement.offsetWidth
        )
    );

    const y = Math.max(
        0,
        Math.min(
            event.clientY - rect.top - selectedElement.offsetHeight / 2,
            rect.height - selectedElement.offsetHeight - sand.offsetHeight
        )
    );

    selectedElement.style.left = x + "px";
    selectedElement.style.top = y + "px";

    saveAquarium();

});

document.addEventListener("keydown", event => {

    if (
        (event.key === "Delete" || event.key === "Backspace") &&
        selectedElement &&
        !["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)
    ) {

        selectedElement.remove();

        selectedElement = null;

        saveAquarium();

    }

});

aquarium.addEventListener("click", () => {

    if (selectedElement) {
        selectedElement.classList.remove("selected");
    }

    selectedElement = null;

});

waterColor.addEventListener("input", event => {

    water.style.backgroundColor = event.target.value;

    saveAquarium();

});

document.getElementById("clearAquarium").addEventListener("click", () => {

    aquarium.querySelectorAll(".aquarium-item").forEach(item => {
        item.remove();
    });

    selectedElement = null;

    saveAquarium();

});

document.getElementById("savePng").addEventListener("click", () => {

    html2canvas(aquarium, {
        scale: 2,
        backgroundColor: null
    }).then(canvas => {

        const link = document.createElement("a");

        link.download = "moj_akvarijum.png";

        link.href = canvas.toDataURL("image/png");

        link.click();

    });

});

document.getElementById("savePdf").addEventListener("click", () => {

    html2pdf().set({

        margin: 0.3,

        filename: "moj_akvarijum.pdf",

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

    }).from(aquarium).save();

});

loadAquarium();
