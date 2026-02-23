// Select display
const display = document.getElementById("display");

// Append numbers/operators
function appendToDisplay(input) {
    display.value += input;
}

// Clear display
function clearDisplay() {
    display.value = "";
}

// Calculate result
function calculate() {
    try {
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}
