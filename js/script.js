function add() {
    let num1 = Number(document.getElementById("num1-el").value);
    let num2 = Number(document.getElementById("num2-el").value);
    document.getElementById("output-el").innerText = `Result: ${num1 + num2}`;
}

function subtract() {
    let num1 = Number(document.getElementById("num1-el").value);
    let num2 = Number(document.getElementById("num2-el").value);
    document.getElementById("output-el").innerText = `Result: ${num1 - num2}`;
}

function multiply() {
    let num1 = Number(document.getElementById("num1-el").value);
    let num2 = Number(document.getElementById("num2-el").value);
    document.getElementById("output-el").innerText = `Result: ${num1 * num2}`;
}


function divide() {
    let num1 = Number(document.getElementById("num1-el").value);
    let num2 = Number(document.getElementById("num2-el").value);
    if (num2 === 0) {
        document.getElementById("output-el").innerText = "Error: Division by zero";
    } else {
        document.getElementById("output-el").innerText = `Result: ${num1 / num2}`;
    }
};
