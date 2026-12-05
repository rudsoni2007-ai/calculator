let user_input = document.getElementById("num-input")
console.log("script.js loaded!");

function addNum(val) {
    user_input.value += val
}

function erase() {
    user_input.value = ''
}

function addOperator(val) {
    user_input.value += val
}

function del() {
    user_input.value = user_input.value.slice(0, -1)
}

function evaluateExpression() {
    try {
        user_input.value = eval(user_input.value)
    } catch {
        user_input.value = "Error occured!"
        setTimeout(() => {
            erase()
        }, 800);
    }
}

document.addEventListener("keydown", function(event) {
    const key = event.key;

    // Numbers
    if (!isNaN(key)) {
        addNum(key);
    }

    // Operators
    else if (["+", "-", "*", "/", "%", "."].includes(key)) {
        addOperator(key);
    }

    // Enter = evaluate
    else if (key === "Enter") {
        event.preventDefault();
        evaluateExpression();
    }

    // Backspace = delete last character
    else if (key === "Backspace") {
        del();
    }

    // Escape = clear all
    else if (key === "Escape") {
        erase();
    }
});