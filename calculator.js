// Array to store all calculation history
let calculationHistory = [];

// Addition function
function add(num1, num2) {
    const result = num1 + num2;
    addToHistory(num1, num2, "+", result);
    return result;
}

// Subtraction function
function subtract(num1, num2) {
    const result = num1 - num2;
    addToHistory(num1, num2, "-", result);
    return result;
}

// Multiplication function
function multiply(num1, num2) {
    const result = num1 * num2;
    addToHistory(num1, num2, "*", result);
    return result;
}

// Division function with zero protection
function divide(num1, num2) {
    if (num2 === 0) {
        console.log("Error: Cannot divide by zero.");
        return null;
    }
    const result = num1 / num2;
    addToHistory(num1, num2, "/", result);
    return result;
}

// Save each calculation to the history array
function addToHistory(num1, num2, operator, result) {
    calculationHistory.push({
        operand1: num1,
        operand2: num2,
        operation: operator,
        result: result
    });
}

// Display calculation history
function showHistory() {
    if (calculationHistory.length === 0) {
        console.log("No calculations have been performed yet.");
        return;
    }

    console.log("===== Calculation History =====");
    calculationHistory.forEach((record, index) => {
        console.log(
            `${index + 1}. ${record.operand1} ${record.operation} ${record.operand2} = ${record.result}`
        );
    });
}

// Sample calculations
console.log("Addition: ", add(10, 5));
console.log("Subtraction: ", subtract(20, 3));
console.log("Multiplication: ", multiply(6, 7));
console.log("Division: ", divide(15, 3));
console.log("Division by zero: ", divide(10, 0));

// Show history at the end
showHistory();
