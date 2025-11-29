// initialize variables
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
let isPouring = false;
//last mouse coordinates
let lastMouseX = null;
let lastMouseY = null;
//coordinates of last drawn milk
let lastMilkX = null;
let lastMilkY = null;
//milk size
let milkRadius = 5;
const radius = 5; 

canvas.width = canvas.clientWidth;
canvas.height = canvas.clientHeight;

// reset last positions
const resetLastPos = () => {
    lastMouseX = null;
    lastMouseY = null;
    lastMilkX = null;
    lastMilkY = null;
    milkRadius = radius;
};

// main milk drawing loop
const drawMilkLoop = () => {
    if (!isPouring || lastMouseX === null || lastMouseY === null) return;

    // draws line of milk
    if (lastMilkX !== null && lastMilkY !== null) {
        const dx = lastMouseX - lastMilkX;
        const dy = lastMouseY - lastMilkY;
        const distance = Math.hypot(dx, dy);
        const steps = Math.ceil(distance);

        for (let i = 0; i < steps; i++) {
            const px = lastMilkX + (dx * i) / steps;
            const py = lastMilkY + (dy * i) / steps;

            ctx.beginPath();
            ctx.arc(px, py, radius, 0, Math.PI * 2);
            ctx.fillStyle = "white";
            ctx.shadowColor = "white";
            ctx.shadowBlur = 10;
            ctx.fill();
        }
    }

    // draw stationary milk  growth
    const moved = lastMilkX !== lastMouseX || lastMilkY !== lastMouseY;

    if (!moved) {
        // mouse is still — grow the milk 
        milkRadius += 0.3; //speed of milk  growth
        ctx.beginPath();
        ctx.arc(lastMouseX, lastMouseY, milkRadius, 0, Math.PI * 2);
        ctx.fillStyle = "white";
        ctx.shadowColor = "white";
        ctx.shadowBlur = 10;
        ctx.fill();
    } else {
        // mouse moved — reset milk size
        milkRadius = radius;
    }
    lastMilkX = lastMouseX;
    lastMilkY = lastMouseY;

    requestAnimationFrame(drawMilkLoop);
};

// start pouring
canvas.addEventListener("mousedown", (event) => {
    isPouring = true;
    const rect = canvas.getBoundingClientRect();
    lastMouseX = event.clientX - rect.left;
    lastMouseY = event.clientY - rect.top;
    milkRadius = radius;
    drawMilkLoop();
});

// stop pouring
canvas.addEventListener("mouseup", () => {
    isPouring = false;
    resetLastPos();
});

// update mouse position
canvas.addEventListener("mousemove", (event) => {
    const rect = canvas.getBoundingClientRect();
    lastMouseX = event.clientX - rect.left;
    lastMouseY = event.clientY - rect.top;
});
