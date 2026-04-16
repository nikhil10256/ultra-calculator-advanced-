let display = document.getElementById("display");
let historyDiv = document.getElementById("history");

function append(val) {
  display.value += val;
}

function clearDisplay() {
  display.value = "";
}

function del() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let result = eval(display.value);
    historyDiv.innerHTML += `<p>${display.value} = ${result}</p>`;
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

function sqrt() {
  display.value = Math.sqrt(eval(display.value));
}

function square() {
  display.value = Math.pow(eval(display.value), 2);
}

function sin() {
  display.value = Math.sin(eval(display.value));
}

function cos() {
  display.value = Math.cos(eval(display.value));
}

function tan() {
  display.value = Math.tan(eval(display.value));
}

function log() {
  display.value = Math.log10(eval(display.value));
}

// Theme toggle
function toggleTheme() {
  document.body.classList.toggle("light");
}

// Keyboard support
document.addEventListener("keydown", function(e) {
  if (!isNaN(e.key) || "+-*/.%".includes(e.key)) {
    append(e.key);
  } else if (e.key === "Enter") {
    calculate();
  } else if (e.key === "Backspace") {
    del();
  }
});