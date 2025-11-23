// Array to store calculation history
let calculationHistory = [];

// Basic operations
function add(num1, num2) {
    const result = num1 + num2;
    addToHistory(num1, num2, "+", result);
    return result;
}

function subtract(num1, num2) {
    const result = num1 - num2;
    addToHistory(num1, num2, "-", result);
    return result;
}

function multiply(num1, num2) {
    const result = num1 * num2;
    addToHistory(num1, num2, "*", result);
    return result;
}

function divide(num1, num2) {
    if (num2 === 0) {
        alert("Error: Cannot divide by zero");
        addToHistory(num1, num2, "/", "Error");
        return "Error";
    }
    const result = num1 / num2;
    addToHistory(num1, num2, "/", result);
    return result;
}

// Save calculation history
function addToHistory(num1, num2, operator, result) {
    calculationHistory.push({
        operand1: num1,
        operand2: num2,
        operation: operator,
        result: result
    });
    updateHistory();
}

// Update visible history
function updateHistory() {
    const historyList = document.getElementById("history");
    historyList.innerHTML = "";
    calculationHistory.forEach(record => {
        let li = document.createElement("li");
        li.textContent = `${record.operand1} ${record.operation} ${record.operand2} = ${record.result}`;
        historyList.appendChild(li);
    });
}

// Called when a button is clicked
function calculate(operation) {
    const num1 = parseFloat(document.getElementById("num1").value);
    const num2 = parseFloat(document.getElementById("num2").value);

    let result;
    if (operation === "add") result = add(num1, num2);
    if (operation === "subtract") result = subtract(num1, num2);
    if (operation === "multiply") result = multiply(num1, num2);
    if (operation === "divide") result = divide(num1, num2);

    document.getElementById("result").textContent = result;
}
