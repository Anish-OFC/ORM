const canvas = document.getElementById("drawingCanvas");
const ctx = canvas.getContext("2d");
const shapeSelect = document.getElementById("shape");
const colorInput = document.getElementById("color");
const widthInput = document.getElementById("lineWidth");
const widthValue = document.getElementById("widthValue");
const clearBtn = document.getElementById("clearBtn");

let drawing = false;
let startX = 0;
let startY = 0;
let savedCanvas;

ctx.lineCap = "round";
ctx.lineJoin = "round";
ctx.fillStyle = "#ffffff";
ctx.fillRect(0, 0, canvas.width, canvas.height);

function getPosition(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (canvas.width / rect.width),
    y: (event.clientY - rect.top) * (canvas.height / rect.height)
  };
}

function setDrawingStyle() {
  ctx.lineWidth = Number(widthInput.value);
  ctx.strokeStyle = colorInput.value;
  ctx.fillStyle = colorInput.value;

  if (shapeSelect.value === "eraser") {
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Number(widthInput.value) * 3;
  }
}

function drawShape(x, y) {
  const tool = shapeSelect.value;
  setDrawingStyle();

  if (tool === "line") {
    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(x, y);
    ctx.stroke();
  } else if (tool === "rectangle") {
    ctx.strokeRect(startX, startY, x - startX, y - startY);
  } else if (tool === "circle") {
    const radiusX = (x - startX) / 2;
    const radiusY = (y - startY) / 2;
    const centerX = startX + radiusX;
    const centerY = startY + radiusY;
    ctx.beginPath();
    ctx.ellipse(centerX, centerY, Math.abs(radiusX), Math.abs(radiusY), 0, 0, Math.PI * 2);
    ctx.stroke();
  }
}

canvas.addEventListener("pointerdown", function(event) {
  drawing = true;
  canvas.setPointerCapture(event.pointerId);
  const position = getPosition(event);
  startX = position.x;
  startY = position.y;
  savedCanvas = ctx.getImageData(0, 0, canvas.width, canvas.height);

  if (shapeSelect.value === "freehand" || shapeSelect.value === "eraser") {
    setDrawingStyle();
    ctx.beginPath();
    ctx.moveTo(startX, startY);
  }
});

canvas.addEventListener("pointermove", function(event) {
  if (!drawing) return;

  const position = getPosition(event);
  const tool = shapeSelect.value;

  if (tool === "freehand" || tool === "eraser") {
    setDrawingStyle();
    ctx.lineTo(position.x, position.y);
    ctx.stroke();
  } else {
    ctx.putImageData(savedCanvas, 0, 0);
    drawShape(position.x, position.y);
  }
});

function stopDrawing() {
  if (!drawing) return;
  drawing = false;
  ctx.beginPath();
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("pointerleave", function(event) {
  if (drawing && event.buttons === 0) stopDrawing();
});

widthInput.addEventListener("input", function() {
  widthValue.textContent = widthInput.value + " px";
});

clearBtn.addEventListener("click", function() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
});

colorInput.addEventListener("input", function() {
  if (shapeSelect.value === "eraser") {
    shapeSelect.value = "freehand";
  }
});