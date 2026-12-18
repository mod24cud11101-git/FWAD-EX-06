
let currentInput = "0";
let firstNumber = null;
let operator = null;
let shouldReset = false;

const screen = document.getElementById("screen");
const previous = document.getElementById("previous");

function updateDisplay() {
    screen.value = currentInput;
}

function appendNumber(number) {
    if (currentInput === "Error" || shouldReset) {
        currentInput = number;
        shouldReset = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else {
        currentInput += number;
    }
    updateDisplay();
}

function appendDecimal() {
    if (currentInput === "Error" || shouldReset) {
        currentInput = "0.";
        shouldReset = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }
    updateDisplay();
}

function chooseOperator(selectedOperator) {
    if (currentInput === "Error") return;

    if (operator !== null && !shouldReset) {
        calculate();
        if (currentInput === "Error") return;
    }

    firstNumber = parseFloat(currentInput);
    operator = selectedOperator;
    previous.textContent = `${firstNumber} ${operator}`;
    shouldReset = true;
}

function calculate() {
    if (operator === null || firstNumber === null || currentInput === "Error") {
        return;
    }

    const secondNumber = parseFloat(currentInput);
    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;
        case "-":
            result = firstNumber - secondNumber;
            break;
        case "*":
            result = firstNumber * secondNumber;
            break;
        case "/":
            if (secondNumber === 0) {
                currentInput = "Error";
                previous.textContent = "Cannot divide by zero";
                firstNumber = null;
                operator = null;
                shouldReset = true;
                updateDisplay();
                return;
            }
            result = firstNumber / secondNumber;
            break;
    }

    previous.textContent = `${firstNumber} ${operator} ${secondNumber} =`;

    currentInput = String(Number(result.toPrecision(10)));
    firstNumber = null;
    operator = null;
    shouldReset = true;

    updateDisplay();
}

function clearDisplay() {
    currentInput = "0";
    firstNumber = null;
    operator = null;
    shouldReset = false;
    previous.textContent = "";
    updateDisplay();
}

function deleteLast() {
    if (currentInput === "Error" || shouldReset) {
        currentInput = "0";
        shouldReset = false;
    } else {
        currentInput = currentInput.slice(0, -1);
        if (currentInput === "" || currentInput === "-") {
            currentInput = "0";
        }
    }
    updateDisplay();
}

updateDisplay();
