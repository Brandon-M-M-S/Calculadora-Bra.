const display = document.querySelector("#display");
const buttons = document.querySelectorAll("button");

// Mapeo de símbolos
const symbols = {
  add: "+",
  subtract: "-",
  multiply: "*",
  divide: "/",
  dot: "."
};

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    if (btn.id === "equal") {
      try {
        display.value = eval(display.value) || "";
      } catch {
        display.value = "Error";
      }
    } else if (btn.id === "ac") {
      display.value = "";
    } else if (btn.id === "de") {
      display.value = display.value.slice(0, -1);
    } else {
      // Si es un operador especial, usa el símbolo
      display.value += symbols[btn.id] || btn.innerText;
    }
  });
});
