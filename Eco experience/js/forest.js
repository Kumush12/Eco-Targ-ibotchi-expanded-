(() => {
    const canvas = document.getElementById("forest-canvas");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const elements = {
        tree: "🌳",
        pine: "🌲",
        flower: "🌸",
        bush: "🌿",
        mushroom: "🍄",
        lake: "💧",
        rock: "🪨",
        house: "🏡",
        sun: "☀️",
        cloud: "☁️",
        bird: "🕊️"
    };

    let objects = [];
    let selected = null;
    let activeElement = null;
    let activeTool = "select";
    let currentColor = "#477b49";
    let brushSize = 12;
    let dragging = false;
    let drawing = false;
    let lastPoint = null;
    let undoStack = [];
    let redoStack = [];

    const emptyHint = document.getElementById("forest-empty-hint");
    const countLabel = document.getElementById("forest-object-count");
    const selectionInfo = document.getElementById("forest-selection-info");
    const sizeInput = document.getElementById("forest-size");
    const sizeLabel = document.getElementById("forest-size-value");
    const nameInput = document.getElementById("forest-name");

    function snapshot() {
        undoStack.push(JSON.stringify(objects));
        if (undoStack.length > 50) undoStack.shift();
        redoStack = [];
    }

    function drawBackground() {
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, "#dce9d4");
        gradient.addColorStop(0.55, "#c5d8b6");
        gradient.addColorStop(1, "#8eaa78");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = "rgba(255,255,255,0.16)";
        for (let i = 0; i < 18; i++) {
            ctx.beginPath();
            ctx.arc((i * 173) % canvas.width, (i * 97) % canvas.height, 2, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = "rgba(255,255,255,0.18)";
        ctx.beginPath();
        ctx.ellipse(250, 640, 430, 95, 0, 0, Math.PI * 2);
        ctx.ellipse(970, 680, 480, 120, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    function drawObjects() {
        objects.forEach((obj, index) => {
            if (obj.type === "brush") {
                if (obj.points.length < 2) return;

                ctx.beginPath();
                ctx.moveTo(obj.points[0].x, obj.points[0].y);

                obj.points.forEach(point => {
                    ctx.lineTo(point.x, point.y);
                });

                ctx.strokeStyle = obj.color;
                ctx.lineWidth = obj.size;
                ctx.lineCap = "round";
                ctx.lineJoin = "round";
                ctx.stroke();
                return;
            }

            ctx.save();
            ctx.translate(obj.x, obj.y);

            ctx.font = `${obj.size}px "DM Sans", sans-serif`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.shadowColor = "rgba(15,35,15,0.18)";
            ctx.shadowBlur = 8;
            ctx.fillText(elements[obj.type], 0, 0);

            ctx.restore();

            if (selected === index) {
                ctx.save();
                ctx.strokeStyle = "#f4f5d9";
                ctx.lineWidth = 3;
                ctx.setLineDash([8, 6]);
                ctx.strokeRect(
                    obj.x - obj.size * 0.65,
                    obj.y - obj.size * 0.65,
                    obj.size * 1.3,
                    obj.size * 1.3
                );
                ctx.restore();
            }
        });
    }

    function render() {
        drawBackground();
        drawObjects();

        if (emptyHint) {
            emptyHint.style.display = objects.length ? "none" : "flex";
        }

        if (countLabel) {
            countLabel.textContent = `${objects.length} ta element`;
        }
    }

    function getPoint(event) {
        const rect = canvas.getBoundingClientRect();

        return {
            x: (event.clientX - rect.left) * canvas.width / rect.width,
            y: (event.clientY - rect.top) * canvas.height / rect.height
        };
    }

    function findObject(point) {
        for (let i = objects.length - 1; i >= 0; i--) {
            const obj = objects[i];

            if (obj.type === "brush") continue;

            const distance = Math.hypot(point.x - obj.x, point.y - obj.y);

            if (distance < obj.size * 0.75) return i;
        }

        return null;
    }

    function updateSelection() {
        if (!selectionInfo) return;

        if (selected === null || !objects[selected]) {
            selectionInfo.innerHTML = "<span>✧</span><p>Element tanlanmagan.</p>";
            return;
        }

        const obj = objects[selected];

        selectionInfo.innerHTML = `
            <span>${elements[obj.type]}</span>
            <p>${obj.type} tanlandi.</p>
        `;
    }

    function setTool(tool) {
        activeTool = tool;
        activeElement = null;
        selected = null;

        document.querySelectorAll(".forest-element").forEach(button => {
            button.classList.toggle(
                "active",
                button.dataset.tool === tool
            );
        });

        canvas.style.cursor = tool === "erase" ? "cell" :
            tool === "brush" ? "crosshair" : "default";

        updateSelection();
        render();
    }

    document.querySelectorAll(".forest-element").forEach(button => {
        button.addEventListener("click", () => {
            if (button.dataset.element) {
                activeElement = button.dataset.element;
                activeTool = "place";
                selected = null;

                document.querySelectorAll(".forest-element").forEach(item => {
                    item.classList.toggle("active", item === button);
                });

                canvas.style.cursor = "copy";
            } else {
                setTool(button.dataset.tool);
            }
        });
    });

    canvas.addEventListener("pointerdown", event => {
        const point = getPoint(event);

        if (activeTool === "brush") {
            snapshot();
            drawing = true;
            lastPoint = point;

            objects.push({
                type: "brush",
                color: currentColor,
                size: brushSize,
                points: [point]
            });

            render();
            return;
        }

        if (activeTool === "erase") {
            const index = findObject(point);

            if (index !== null) {
                snapshot();
                objects.splice(index, 1);
                selected = null;
                render();
                updateSelection();
            }

            return;
        }

        if (activeElement) {
            snapshot();

            objects.push({
                type: activeElement,
                x: point.x,
                y: point.y,
                size: Number(sizeInput.value)
            });

            selected = objects.length - 1;
            activeElement = null;

            document.querySelectorAll(".forest-element").forEach(button => {
                button.classList.remove("active");
            });

            updateSelection();
            render();
            return;
        }

        const index = findObject(point);

        if (index !== null) {
            selected = index;
            dragging = true;
            snapshot();
            canvas.setPointerCapture(event.pointerId);
        } else {
            selected = null;
        }

        updateSelection();
        render();
    });

    canvas.addEventListener("pointermove", event => {
        const point = getPoint(event);

        if (drawing && objects.length) {
            const current = objects[objects.length - 1];
            current.points.push(point);
            lastPoint = point;
            render();
            return;
        }

        if (dragging && selected !== null && objects[selected]) {
            objects[selected].x = point.x;
            objects[selected].y = point.y;
            render();
        }
    });

    function stopAction() {
        drawing = false;
        dragging = false;
        lastPoint = null;
    }

    canvas.addEventListener("pointerup", stopAction);
    canvas.addEventListener("pointercancel", stopAction);
    canvas.addEventListener("lostpointercapture", stopAction);

    document.querySelectorAll(".forest-color").forEach(button => {
        button.addEventListener("click", () => {
            currentColor = button.dataset.color;

            document.querySelectorAll(".forest-color").forEach(item => {
                item.classList.toggle("active", item === button);
            });
        });
    });

    if (sizeInput) {
        sizeInput.addEventListener("input", () => {
            brushSize = Number(sizeInput.value);

            if (sizeLabel) {
                sizeLabel.textContent = `${sizeInput.value}%`;
            }

            if (selected !== null && objects[selected]) {
                objects[selected].size = Number(sizeInput.value);
                render();
            }
        });
    }

    document.getElementById("forest-undo")?.addEventListener("click", () => {
        if (!undoStack.length) return;

        redoStack.push(JSON.stringify(objects));
        objects = JSON.parse(undoStack.pop());
        selected = null;
        updateSelection();
        render();
    });

    document.getElementById("forest-redo")?.addEventListener("click", () => {
        if (!redoStack.length) return;

        undoStack.push(JSON.stringify(objects));
        objects = JSON.parse(redoStack.pop());
        selected = null;
        updateSelection();
        render();
    });

    document.getElementById("forest-clear")?.addEventListener("click", () => {
        if (!objects.length) return;

        snapshot();
        objects = [];
        selected = null;
        updateSelection();
        render();
    });

    function saveForest() {
        const data = {
            name: nameInput?.value.trim() || "Mening o‘rmonim",
            objects
        };

        try {
            localStorage.setItem("ecoForestStudio", JSON.stringify(data));

            if (window.EcoApp?.toast) {
                EcoApp.toast("O‘rmoningiz saqlandi!");
            }
        } catch {
            if (window.EcoApp?.toast) {
                EcoApp.toast("Saqlash amalga oshmadi. Xotira cheklangan bo‘lishi mumkin.");
            }
        }
    }

    document.getElementById("forest-save")?.addEventListener("click", saveForest);

    document.getElementById("forest-export")?.addEventListener("click", () => {
        const exportCanvas = document.createElement("canvas");
        exportCanvas.width = canvas.width;
        exportCanvas.height = canvas.height;

        const exportCtx = exportCanvas.getContext("2d");
        const previousCtx = ctx;

        const gradient = exportCtx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, "#dce9d4");
        gradient.addColorStop(0.55, "#c5d8b6");
        gradient.addColorStop(1, "#8eaa78");

        exportCtx.fillStyle = gradient;
        exportCtx.fillRect(0, 0, canvas.width, canvas.height);

        objects.forEach(obj => {
            if (obj.type === "brush") {
                if (obj.points.length < 2) return;

                exportCtx.beginPath();
                exportCtx.moveTo(obj.points[0].x, obj.points[0].y);

                obj.points.forEach(point => {
                    exportCtx.lineTo(point.x, point.y);
                });

                exportCtx.strokeStyle = obj.color;
                exportCtx.lineWidth = obj.size;
                exportCtx.lineCap = "round";
                exportCtx.lineJoin = "round";
                exportCtx.stroke();
            } else {
                exportCtx.font = `${obj.size}px "DM Sans", sans-serif`;
                exportCtx.textAlign = "center";
                exportCtx.textBaseline = "middle";
                exportCtx.fillText(elements[obj.type], obj.x, obj.y);
            }
        });

        const link = document.createElement("a");
        link.download = "eco-forest.png";
        link.href = exportCanvas.toDataURL("image/png");
        link.click();
    });

    function loadForest() {
        try {
            const saved = JSON.parse(localStorage.getItem("ecoForestStudio"));

            if (!saved || !Array.isArray(saved.objects)) return;

            objects = saved.objects;

            if (nameInput) {
                nameInput.value = saved.name || "";
            }
        } catch {
            objects = [];
        }
    }

    loadForest();
    render();
})();