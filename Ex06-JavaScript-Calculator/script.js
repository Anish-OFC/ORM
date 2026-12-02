var display = document.getElementById("display");
var message = document.getElementById("message");

function addValue(value) {
    display.value = display.value + value;
    message.innerHTML = "";
}

function clearDisplay() {
    display.value = "";
    message.innerHTML = "";
}

function deleteNumber() {
    display.value = display.value.slice(0, -1);
    message.innerHTML = "";
}

function calculate() {
    var expression = display.value;

    if (expression == "") {
        message.innerHTML = "Enter a calculation first";
        return;
    }

    if (!/^[0-9+*/. -]+$/.test(expression)) {
        message.innerHTML = "Invalid calculation";
        return;
    }

    try {
        var answer = eval(expression);

        if (!isFinite(answer)) {
            message.innerHTML = "Cannot divide by zero";
            return;
        }

        display.value = answer;
        message.innerHTML = "";
    } catch (error) {
        message.innerHTML = "Invalid calculation";
    }
}