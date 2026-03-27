
let history = [];

// Function to save calculations
function addToHistory(num1, num2, operator, result) {
    history.push({
        num1: num1,
        num2: num2,
        operator: operator,
        result: result
    });
}


// Calculator Functions


// Addition
function add(a, b) {
    let result = a + b;
    addToHistory(a, b, "+", result);
    console.log(`${a} + ${b} = ${result}`);
    return result;
}

// Subtraction
function subtract(a, b) {
    let result = a - b;
    addToHistory(a, b, "-", result);
    console.log(`${a} - ${b} = ${result}`);
    return result;
}

// Multiplication
function multiply(a, b) {
    let result = a * b;
    addToHistory(a, b, "*", result);
    console.log(`${a} * ${b} = ${result}`);
    return result;
}

// Division
function divide(a, b) {
    if (b === 0) {
        console.log("❌ Error: Cannot divide by zero");
        return null;
    }
    let result = a / b;
    addToHistory(a, b, "/", result);
    console.log(`${a} / ${b} = ${result}`);
    return result;
}

// -------------------------------
// Display History Function
// -------------------------------
function displayHistory() {
    console.log("\n===== CALCULATION HISTORY =====");

    if (history.length === 0) {
        console.log("No calculations found.");
        return;
    }

    for (let i = 0; i < history.length; i++) {
        let calc = history[i];
        console.log(
            `${i + 1}. ${calc.num1} ${calc.operator} ${calc.num2} = ${calc.result}`
        );
    }
}


add(10, 5);
subtract(20, 8);
multiply(6, 7);
divide(15, 3);
divide(10, 0);

// Show all calculations
displayHistory();