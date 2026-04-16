    function append(value) {
        document.getElementById("display").value += value;
    }

    function clearDisplay() {
        document.getElementById("display").value = "";
    }

    function calculate() {
        try {
            document.getElementById("display").value =
                eval(document.getElementById("display").value);
        } catch {
            document.getElementById("display").value = "Error";
        }
    }

    document.addEventListener("keydown", function (e) {
        const key = e.key;
        const display = document.getElementById("display");

        if (!isNaN(key)) {
            display.value += key;
        }

        else if (key === "+" || key === "-" || key === "*" || key === "/") {
            display.value += key;
        }

        else if (key === ".") {
            display.value += key;
        }

        else if (key === "Enter") {
            e.preventDefault();
            calculate();
        }

        else if (key === "Backspace") {
            display.value = display.value.slice(0, -1);
        }

        else if (key === "c") {
            clearDisplay();
        }
    });