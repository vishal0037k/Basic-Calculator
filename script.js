const display = document.getElementById("display");
let memory = 0;

// Append values to the display
function appendValue(value) {
  display.value += value;
}

// Clear display
function clearDisplay() {
  display.value = "";
}

// Delete last character
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// Evaluate expression safely
function calculateResult() {
  try {
    // Replace % with /100 for percentage
    let expression = display.value.replace(/%/g, "/100");
    display.value = eval(expression);
  } catch (error) {
    display.value = "Error";
  }
}

// Calculate square root
function calculateSqrt() {
  try {
    display.value = Math.sqrt(eval(display.value));
  } catch {
    display.value = "Error";
  }
}

// ===== Memory Functions =====
function memoryAdd() {
  if (display.value) memory += parseFloat(display.value);
}

function memorySubtract() {
  if (display.value) memory -= parseFloat(display.value);
}

function memoryRecall() {
  display.value += memory;
}

function memoryClear() {
  memory = 0;
}

// ===== Keyboard Support =====
document.addEventListener("keydown", (e) => {
  if ((e.key >= 0 && e.key <= 9) || ['+', '-', '*', '/', '.'].includes(e.key)) {
    appendValue(e.key);
  } else if (e.key === 'Enter') {
    calculateResult();
  } else if (e.key === 'Backspace') {
    deleteLast();
  } else if (e.key === 'Escape') {
    clearDisplay();
  } else if (e.key === '%') {
    appendValue('%');
  }
});
